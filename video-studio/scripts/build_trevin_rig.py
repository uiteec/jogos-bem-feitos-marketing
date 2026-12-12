import os
from PIL import Image, ImageDraw, ImageFilter

PUB = r"E:\git\jogos\jogos-bem-feitos-marketing\video-studio\public"
SCRATCH = r"C:\Users\usertqi\.gemini\antigravity\brain\7af0eda2-055b-4470-923e-f664b6edbedd\scratch"
SRC = os.path.join(PUB, "trevin-blank-visor.png")

def make_poly_mask(size, pts, blur=1.2):
    m = Image.new("L", size, 0)
    ImageDraw.Draw(m).polygon(pts, fill=255)
    if blur > 0:
        m = m.filter(ImageFilter.GaussianBlur(radius=blur))
    return m

def apply_mask(im, mask):
    out = im.copy()
    r, g, b, a = out.split()
    # Multiply existing alpha by mask
    new_a = Image.new("L", im.size, 0)
    ap = a.load()
    mp = mask.load()
    np = new_a.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            np[x, y] = (ap[x, y] * mp[x, y]) // 255
    out.putalpha(new_a)
    return out

def keep_largest_component(im):
    w, h = im.size
    px = im.load()
    vis = bytearray(w * h)
    best = []
    for y in range(h):
        for x in range(w):
            idx = y * w + x
            if not vis[idx] and px[x, y][3] > 20:
                comp = []
                q = [(x, y)]
                vis[idx] = 1
                while q:
                    cx, cy = q.pop()
                    comp.append((cx, cy))
                    for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
                        if 0 <= nx < w and 0 <= ny < h:
                            nidx = ny * w + nx
                            if not vis[nidx] and px[nx, ny][3] > 20:
                                vis[nidx] = 1
                                q.append((nx, ny))
                if len(comp) > len(best):
                    best = comp
    keep = set(best)
    out = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    opx = out.load()
    for x, y in keep:
        opx[x, y] = px[x, y]
    return out

def main():
    im = Image.open(SRC).convert("RGBA")
    w, h = im.size  # 386 x 561

    # 1. HEAD + CLOVER CROWN (z-index: 3, on top of torso & arms)
    # Follows the exact bottom edge of the bottom-left blue petal, visor bezel, and bottom-right green petal
    head_poly = [
        (0, 0),
        (w, 0),
        (w, 326),
        (332, 326),
        (308, 304),
        (292, 297),
        (248, 304),
        (195, 319),
        (166, 325),
        (140, 344),
        (120, 369),
        (80, 369),
        (0, 340),
    ]
    head_mask = make_poly_mask((w, h), head_poly, blur=1.0)
    head_im = apply_mask(im, head_mask)
    head_im.save(os.path.join(PUB, "trevin-rig-head.png"))

    # 2. LEFT ARM (viewer's left, cyan-lit; z-index: 1, behind torso & head)
    # Tightly follows armpit crease so ZERO torso/hip edge leaks into arm
    arm_l_poly = [
        (60, 368),
        (120, 368),
        (144, 342),
        (164, 328),
        (164, 368),
        (150, 392),
        (134, 414),
        (146, 442),
        (146, 472),
        (60, 472),
    ]
    arm_l_mask = make_poly_mask((w, h), arm_l_poly, blur=0.8)
    arm_l_im = keep_largest_component(apply_mask(im, arm_l_mask))
    # Paint a soft dark cyan-graphite shoulder joint cap tucked behind torso overlap
    joint_l = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(joint_l).ellipse([146, 326, 190, 376], fill=(13, 38, 46, 255))
    joint_l = joint_l.filter(ImageFilter.GaussianBlur(radius=1.5))
    arm_l_final = Image.alpha_composite(joint_l, arm_l_im)
    arm_l_final.save(os.path.join(PUB, "trevin-rig-arm-left.png"))

    # 3. RIGHT ARM (viewer's right, green-lit; z-index: 1, behind torso & head)
    # Tightly excludes the right hip highlight sliver (x <= 318 below y=370)
    arm_r_poly = [
        (294, 316),
        (314, 320),
        (338, 330),
        (386, 345),
        (386, 458),
        (322, 458),
        (320, 396),
        (316, 372),
        (298, 352),
    ]
    arm_r_mask = make_poly_mask((w, h), arm_r_poly, blur=0.8)
    arm_r_im = keep_largest_component(apply_mask(im, arm_r_mask))
    joint_r = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(joint_r).ellipse([282, 314, 324, 366], fill=(30, 50, 16, 255))
    joint_r = joint_r.filter(ImageFilter.GaussianBlur(radius=1.5))
    arm_r_final = Image.alpha_composite(joint_r, arm_r_im)
    arm_r_final.save(os.path.join(PUB, "trevin-rig-arm-right.png"))

    # 4. TORSO + LEGS (z-index: 2, between arms and head)
    body_poly = [
        (168, 322),
        (200, 314),
        (250, 298),
        (294, 298),
        (306, 336),
        (316, 378),
        (318, 434),
        (348, 470),
        (356, 561),
        (120, 561),
        (126, 492),
        (156, 464),
        (165, 424),
        (168, 386),
        (168, 348),
    ]
    body_mask = make_poly_mask((w, h), body_poly, blur=0.8)
    body_im = keep_largest_component(apply_mask(im, body_mask))
    # Add dark neck plug right behind visor bottom so nodding head up/down never leaves a crack
    neck = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(neck).ellipse([172, 286, 296, 338], fill=(16, 24, 20, 255))
    neck = neck.filter(ImageFilter.GaussianBlur(radius=1.5))
    body_final = Image.alpha_composite(neck, body_im)
    body_final.save(os.path.join(PUB, "trevin-rig-body.png"))

    # Visual verification test: compose a dynamic talking pose (head tilted +7 deg, left arm +24 deg, right arm -30 deg)
    def rot_part(part, angle_deg, pivot):
        # PIL rotates counter-clockwise for positive angles; CSS rotates clockwise for positive angles
        return part.rotate(-angle_deg, resample=Image.BICUBIC, center=pivot)

    canvas = Image.new("RGBA", (w, h), (10, 14, 12, 255))
    al = rot_part(arm_l_final, 24, (166, 348))
    ar = rot_part(arm_r_final, -28, (298, 338))
    hd = rot_part(head_im, 7, (232, 305))
    canvas = Image.alpha_composite(canvas, al)
    canvas = Image.alpha_composite(canvas, ar)
    canvas = Image.alpha_composite(canvas, body_final)
    canvas = Image.alpha_composite(canvas, hd)
    test_path = os.path.join(SCRATCH, "trevin_rig_pose_test.png")
    canvas.save(test_path)
    print("RIG BUILT & TEST POSE SAVED:", test_path)

if __name__ == "__main__":
    main()
