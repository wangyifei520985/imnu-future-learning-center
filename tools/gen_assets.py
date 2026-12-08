# -*- coding: utf-8 -*-
"""生成内蒙古师范大学未来学习中心原型的示意配图。
纯程序绘制的示意图，拿到正式素材后可直接替换 assets 下的同名文件。"""

import os
import math
import random
from PIL import Image, ImageDraw, ImageFont, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(os.path.join(HERE, "..", "assets"))
SS = 2

FB = "C:/Windows/Fonts/msyhbd.ttc"
FR = "C:/Windows/Fonts/msyh.ttc"
FM = "C:/Windows/Fonts/simhei.ttf"

INK = (22, 48, 77)
INDIGO = (47, 90, 160)
JADE = (27, 127, 123)
GOLD = (138, 106, 58)


def ft(path, size):
    return ImageFont.truetype(path, size)


def vgrad(size, top, bottom):
    w, h = size
    base = Image.new("RGB", (1, h))
    d = ImageDraw.Draw(base)
    for y in range(h):
        t = y / max(1, h - 1)
        d.point((0, y), tuple(int(top[i] + (bottom[i] - top[i]) * t) for i in range(3)))
    return base.resize((w, h), Image.BICUBIC)


def blob(canvas, cx, cy, r, color, alpha=110, blur=60):
    layer = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    ImageDraw.Draw(layer).ellipse([cx - r, cy - r, cx + r, cy + r], fill=color + (alpha,))
    canvas.alpha_composite(layer.filter(ImageFilter.GaussianBlur(blur)))


def hill(draw, w, h, base_y, amp, color, seed, step=40):
    rnd = random.Random(seed)
    pts = [(x, base_y + math.sin(x / 260.0 + seed) * amp + rnd.uniform(-4, 4)) for x in range(-step, w + step, step)]
    pts += [(w + step, h), (-step, h)]
    draw.polygon(pts, fill=color)


def cloud_motif(draw, x, y, s, color, width):
    draw.arc([x, y, x + s, y + s], 180, 360, fill=color, width=width)
    draw.arc([x + s * 0.75, y + s * 0.25, x + s * 1.75, y + s * 1.25], 180, 360, fill=color, width=width)
    draw.arc([x + s * 1.5, y, x + s * 2.5, y + s], 180, 360, fill=color, width=width)


def gen_hero():
    w, h = 2400, 800
    canvas = vgrad((w * SS // 2, h * SS // 2), (26, 60, 104), (168, 205, 232)).convert("RGBA")
    w2, h2 = canvas.size
    blob(canvas, int(w2 * 0.72), int(h2 * 0.2), int(h2 * 0.5), (255, 244, 214), 120, 150)

    cl = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    cd = ImageDraw.Draw(cl)
    for cx, cy, rx, ry, a in [(0.18, 0.16, 0.11, 0.045, 150), (0.42, 0.10, 0.08, 0.032, 120),
                              (0.62, 0.20, 0.13, 0.05, 110), (0.88, 0.13, 0.09, 0.036, 130)]:
        cd.ellipse([w2 * (cx - rx), h2 * (cy - ry), w2 * (cx + rx), h2 * (cy + ry)], fill=(255, 255, 255, a))
    canvas.alpha_composite(cl.filter(ImageFilter.GaussianBlur(26)))

    d = ImageDraw.Draw(canvas)
    hill(d, w2, h2, h2 * 0.60, 26, (150, 176, 198), 3.1)
    hill(d, w2, h2, h2 * 0.66, 22, (128, 158, 183), 5.7)

    bx, by = int(w2 * 0.60), int(h2 * 0.63)
    for dx, bw, bh in [(-150, 120, 92), (-20, 150, 128), (140, 108, 96), (258, 132, 78)]:
        d.rectangle([bx + dx, by - bh, bx + dx + bw, by + 8], fill=(38, 74, 112))
    d.polygon([(bx - 20, by - 128), (bx + 55, by - 176), (bx + 130, by - 128)], fill=(38, 74, 112))
    d.rectangle([bx + 46, by - 214, bx + 64, by - 176], fill=(38, 74, 112))

    hill(d, w2, h2, h2 * 0.74, 22, (109, 148, 116), 1.4)
    hill(d, w2, h2, h2 * 0.82, 18, (86, 130, 98), 8.2)
    d.rectangle([0, int(h2 * 0.90), w2, h2], fill=(70, 112, 84))

    ml = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    md = ImageDraw.Draw(ml)
    for i in range(9):
        cloud_motif(md, int(w2 * 0.04 + i * w2 * 0.108), int(h2 * 0.86), int(h2 * 0.045), (255, 255, 255, 46), max(2, SS))
    canvas.alpha_composite(ml)

    canvas.convert("RGB").resize((w, h), Image.LANCZOS).save(os.path.join(OUT, "hero.jpg"), quality=88)


def role_panel(name, accent, wash, glyph):
    w, h = 1120, 800
    canvas = vgrad((w * SS // 2, h * SS // 2), wash, (255, 255, 255)).convert("RGBA")
    w2, h2 = canvas.size
    dot = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    dd = ImageDraw.Draw(dot)
    r = 2 * SS
    for y in range(0, h2, 26 * SS):
        for x in range(0, w2, 26 * SS):
            dd.ellipse([x - r, y - r, x + r, y + r], fill=accent + (26,))
    canvas.alpha_composite(dot)
    blob(canvas, int(w2 * 0.68), int(h2 * 0.5), int(h2 * 0.62), accent, 40, 90)

    g = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    gd = ImageDraw.Draw(g)
    cx, cy, s = int(w2 * 0.56), int(h2 * 0.5), int(h2 * 0.33)
    lw = 6 * SS
    col = accent + (235,)
    if glyph == "book":
        gd.polygon([(cx - s, cy - s * 0.28), (cx, cy - s * 0.5), (cx, cy + s * 0.62), (cx - s, cy + s * 0.7)], outline=col, width=lw)
        gd.polygon([(cx + s, cy - s * 0.28), (cx, cy - s * 0.5), (cx, cy + s * 0.62), (cx + s, cy + s * 0.7)], outline=col, width=lw)
        gd.line([(cx, cy - s * 0.5), (cx, cy + s * 0.62)], fill=col, width=lw)
        gd.polygon([(cx, cy - s * 0.66), (cx - s * 0.62, cy - s * 0.84), (cx + s * 0.62, cy - s * 0.84)], outline=col, width=lw)
        gd.line([(cx + s * 0.62, cy - s * 0.84), (cx + s * 0.62, cy - s * 0.62)], fill=col, width=lw)
    elif glyph == "board":
        gd.rounded_rectangle([cx - s, cy - s * 0.72, cx + s, cy + s * 0.42], radius=14 * SS, outline=col, width=lw)
        for i, t in enumerate([0.6, 0.42, 0.52]):
            y = cy - s * 0.36 + i * s * 0.26
            gd.line([(cx - s * 0.76, y), (cx - s * 0.76 + s * 1.5 * t, y)], fill=accent + (170,), width=lw - SS)
        gd.line([(cx - s * 0.4, cy + s * 0.42), (cx - s * 0.62, cy + s * 0.64)], fill=col, width=lw)
        gd.line([(cx + s * 0.4, cy + s * 0.42), (cx + s * 0.62, cy + s * 0.64)], fill=col, width=lw)
    else:
        gd.rounded_rectangle([cx - s * 0.86, cy - s * 0.62, cx + s * 0.86, cy + s * 0.62], radius=18 * SS, outline=col, width=lw)
        for i, t in enumerate([0.4, 0.62, 0.5, 0.78]):
            x = cx - s * 0.6 + i * s * 0.4
            gd.line([(x, cy + s * 0.42), (x, cy + s * 0.42 - s * 0.9 * t)], fill=accent + (215,), width=lw + 4 * SS)
    canvas.alpha_composite(g)

    fade = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    fd = ImageDraw.Draw(fade)
    for x in range(w2):
        a = int(255 * max(0.0, min(1.0, (0.60 - x / w2) / 0.48)))
        fd.line([(x, 0), (x, h2)], fill=(255, 255, 255, a))
    canvas.alpha_composite(fade)
    canvas.convert("RGB").resize((w, h), Image.LANCZOS).save(os.path.join(OUT, name), quality=88)


def gen_ai_cover():
    W, H = 1173, 540
    canvas = vgrad((W * SS, H * SS), (10, 40, 84), (18, 66, 128)).convert("RGBA")
    w2, h2 = canvas.size
    d = ImageDraw.Draw(canvas)

    def P(n):
        return int(n * SS)

    rnd = random.Random(7)
    for _ in range(180):
        x, y = rnd.randint(0, w2), rnd.randint(0, h2)
        r = rnd.choice([1, 1, 2]) * SS
        d.ellipse([x - r, y - r, x + r, y + r], fill=(160, 205, 255, rnd.randint(30, 110)))
    for i in range(3):
        rr = P(int(H * (0.7 + i * 0.3)))
        d.arc([P(int(W * 0.42)) - rr, P(int(H * 0.5)) - rr, P(int(W * 0.42)) + rr, P(int(H * 0.5)) + rr], 300, 60, fill=(90, 150, 220, 60), width=2 * SS)
    blob(canvas, P(int(W * 0.42)), P(int(H * 0.1)), P(int(H * 0.55)), (60, 130, 220), 90, 120)

    f_brand = ft(FB, P(18))
    f_nav = ft(FR, P(11))
    f_title = ft(FB, P(30))
    f_sub = ft(FM, P(11))
    f_desc = ft(FR, P(12))
    f_box = ft(FR, P(13))
    f_card = ft(FB, P(13))
    f_cardd = ft(FR, P(10))
    f_sm = ft(FM, P(7))
    f_tag = ft(FR, P(9))

    d.ellipse([P(30), P(22), P(62), P(54)], outline=(150, 195, 245, 220), width=2 * SS)
    d.text((P(72), P(24)), "内蒙古师范大学", font=f_brand, fill=(233, 242, 255, 245))
    d.text((P(72), P(48)), "INNER MONGOLIA NORMAL UNIVERSITY", font=f_sm, fill=(150, 190, 235, 200))
    nx = P(548)
    for it in ["学科体系", "教师教育数据", "模型能力", "教育应用", "校地协同"]:
        d.text((nx, P(34)), it, font=f_nav, fill=(196, 218, 245, 210))
        nx += d.textlength(it, font=f_nav) + P(15)

    title = "慧师师范教育大模型"
    d.text(((w2 - d.textlength(title, font=f_title)) / 2, P(94)), title, font=f_title, fill=(238, 246, 255, 250))
    sub = "HUISHI TEACHER EDUCATION LARGE MODEL"
    d.text(((w2 - d.textlength(sub, font=f_sub)) / 2, P(144)), sub, font=f_sub, fill=(150, 190, 240, 210))
    desc = "师范教育统一智能底座 · 贯通师德养成、教学能力训练、教研科研与校地协同"
    d.text(((w2 - d.textlength(desc, font=f_desc)) / 2, P(168)), desc, font=f_desc, fill=(198, 220, 246, 220))

    bx0, by0, bx1, by1 = P(250), P(206), P(923), P(254)
    d.rounded_rectangle([bx0, by0, bx1, by1], radius=P(14), fill=(250, 252, 255, 240))
    d.text((bx0 + P(18), by0 + P(13)), "请输入你想查找的教学资源或问题…", font=f_box, fill=(140, 158, 178, 255))
    d.rounded_rectangle([bx0 + P(14), by1 - P(22), bx0 + P(112), by1 - P(6)], radius=P(8), fill=(233, 240, 250, 255))
    d.text((bx0 + P(22), by1 - P(19)), "教师教育", font=f_tag, fill=(70, 100, 140, 255))

    cards = [("师德养成", "职业理念、教育法规与职业道德"),
             ("教学能力", "教学设计、试讲演练与课堂诊断"),
             ("教研科研", "课题选题、文献速读与成果转化"),
             ("校地协同", "服务盟市教研与旗县教学点")]
    cw = P(198)
    gap = P(14)
    x0 = int((w2 - (cw * 4 + gap * 3)) / 2)
    cy0 = P(294)
    for i, (t, dd_) in enumerate(cards):
        x = x0 + i * (cw + gap)
        d.rounded_rectangle([x, cy0, x + cw, cy0 + P(78)], radius=P(11), fill=(240, 246, 254, 236), outline=(130, 175, 230, 120), width=SS)
        d.text((x + P(14), cy0 + P(12)), t, font=f_card, fill=(26, 58, 100, 255))
        d.text((x + P(14), cy0 + P(42)), dd_, font=f_cardd, fill=(92, 122, 158, 255))

    img = canvas.convert("RGB").resize((W, H), Image.LANCZOS)
    fit_ratio(img).save(os.path.join(OUT, "ai-clinical.jpg"), quality=90)


def gen_course_cover():
    w, h = 800, 600
    canvas = vgrad((w * SS // 2, h * SS // 2), (232, 240, 251), (206, 222, 242)).convert("RGBA")
    w2, h2 = canvas.size
    dot = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    dd = ImageDraw.Draw(dot)
    for y in range(0, h2, 22 * SS):
        for x in range(0, w2, 22 * SS):
            dd.ellipse([x, y, x + 2 * SS, y + 2 * SS], fill=INDIGO + (28,))
    canvas.alpha_composite(dot)
    blob(canvas, int(w2 * 0.3), int(h2 * 0.3), int(h2 * 0.5), (47, 90, 160), 46, 80)
    g = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    gd = ImageDraw.Draw(g)
    cx, cy, s = int(w2 * 0.5), int(h2 * 0.56), int(h2 * 0.3)
    col = (47, 90, 160, 225)
    lw = 5 * SS
    gd.polygon([(cx - s, cy - s * 0.2), (cx, cy - s * 0.42), (cx, cy + s * 0.66), (cx - s, cy + s * 0.74)], outline=col, width=lw)
    gd.polygon([(cx + s, cy - s * 0.2), (cx, cy - s * 0.42), (cx, cy + s * 0.66), (cx + s, cy + s * 0.74)], outline=col, width=lw)
    gd.line([(cx, cy - s * 0.42), (cx, cy + s * 0.66)], fill=col, width=lw)
    gd.polygon([(cx, cy - s * 0.62), (cx - s * 0.66, cy - s * 0.84), (cx + s * 0.66, cy - s * 0.84)], outline=col, width=lw)
    gd.line([(cx + s * 0.66, cy - s * 0.84), (cx + s * 0.66, cy - s * 0.62)], fill=col, width=lw)
    canvas.alpha_composite(g)
    canvas.convert("RGB").resize((w, h), Image.LANCZOS).save(os.path.join(OUT, "course-cover.jpg"), quality=90)


def gen_gateway():
    w, h = 1400, 360
    canvas = vgrad((w * SS // 2, h * SS // 2), (14, 44, 84), (26, 74, 128)).convert("RGBA")
    w2, h2 = canvas.size
    d = ImageDraw.Draw(canvas)
    rnd = random.Random(5)
    for _ in range(120):
        x, y = rnd.randint(0, w2), rnd.randint(0, h2)
        r = rnd.choice([1, 2]) * SS
        d.ellipse([x - r, y - r, x + r, y + r], fill=(150, 200, 255, rnd.randint(20, 70)))
    # 连接线
    pts = [(0.18, 0.42), (0.36, 0.66), (0.52, 0.34), (0.70, 0.62), (0.86, 0.40)]
    for i in range(len(pts) - 1):
        a = (int(w2 * pts[i][0]), int(h2 * pts[i][1]))
        b = (int(w2 * pts[i + 1][0]), int(h2 * pts[i + 1][1]))
        d.line([a, b], fill=(120, 180, 240, 90), width=2 * SS)
    for (px, py) in pts:
        x, y = int(w2 * px), int(h2 * py)
        d.ellipse([x - 7 * SS, y - 7 * SS, x + 7 * SS, y + 7 * SS], outline=(160, 210, 255, 200), width=2 * SS)
        d.ellipse([x - 3 * SS, y - 3 * SS, x + 3 * SS, y + 3 * SS], fill=(190, 225, 255, 235))
    canvas.convert("RGB").resize((w, h), Image.LANCZOS).save(os.path.join(OUT, "gateway.jpg"), quality=88)


def fit_ratio(img, W=1173, H=641):
    """把 2.17:1 的封面补成 1.83:1，避免 object-fit:cover 时裁掉标题。"""
    base = vgrad((W, H), (10, 40, 84), (18, 66, 128)).convert("RGB")
    top = (H - img.height) // 2
    mask = Image.new("L", (W, img.height), 255)
    md = ImageDraw.Draw(mask)
    for y in range(34):
        a = int(255 * y / 34)
        md.line([(0, y), (W, y)], fill=a)
        md.line([(0, img.height - 1 - y), (W, img.height - 1 - y)], fill=a)
    base.paste(img, (0, top), mask)
    return base


def gen_math_cover():
    W, H = 1173, 540
    canvas = vgrad((W * SS, H * SS), (8, 34, 74), (16, 62, 122)).convert("RGBA")
    w2, h2 = canvas.size
    d = ImageDraw.Draw(canvas)

    def P(n):
        return int(n * SS)

    rnd = random.Random(21)
    for _ in range(160):
        x, y = rnd.randint(0, w2), rnd.randint(0, h2)
        r = rnd.choice([1, 1, 2]) * SS
        d.ellipse([x - r, y - r, x + r, y + r], fill=(170, 210, 255, rnd.randint(26, 100)))
    # 坐标网格与函数曲线
    gx0, gy0, gx1, gy1 = P(70), P(120), P(430), P(470)
    for i in range(9):
        x = gx0 + (gx1 - gx0) * i / 8
        d.line([(x, gy0), (x, gy1)], fill=(120, 170, 230, 26), width=SS)
    for i in range(7):
        y = gy0 + (gy1 - gy0) * i / 6
        d.line([(gx0, y), (gx1, y)], fill=(120, 170, 230, 26), width=SS)
    d.line([(gx0, gy1), (gx1, gy1)], fill=(150, 200, 250, 90), width=2 * SS)
    d.line([(gx0, gy0), (gx0, gy1)], fill=(150, 200, 250, 90), width=2 * SS)
    pts = []
    for i in range(121):
        t = i / 120.0
        x = gx0 + (gx1 - gx0) * t
        y = gy1 - (gy1 - gy0) * (0.12 + 0.8 * t * t)
        pts.append((x, y))
    d.line(pts, fill=(120, 205, 255, 220), width=3 * SS)
    blob(canvas, P(int(W * 0.45)), P(int(H * 0.1)), P(int(H * 0.5)), (60, 130, 220), 80, 120)

    f_brand = ft(FB, P(18))
    f_nav = ft(FR, P(11))
    f_title = ft(FB, P(30))
    f_sub = ft(FM, P(11))
    f_desc = ft(FR, P(12))
    f_box = ft(FR, P(13))
    f_card = ft(FB, P(13))
    f_cardd = ft(FR, P(10))
    f_sm = ft(FM, P(7))

    d.ellipse([P(30), P(22), P(62), P(54)], outline=(150, 195, 245, 220), width=2 * SS)
    d.text((P(72), P(24)), "内蒙古师范大学 · 数学科学学院", font=f_brand, fill=(233, 242, 255, 245))
    d.text((P(72), P(48)), "SCHOOL OF MATHEMATICAL SCIENCES", font=f_sm, fill=(150, 190, 235, 200))
    nx = P(600)
    for it in ["数学分析", "高等代数", "常微分方程", "概率统计", "数学教学"]:
        d.text((nx, P(34)), it, font=f_nav, fill=(196, 218, 245, 210))
        nx += d.textlength(it, font=f_nav) + P(13)

    title = "数学与应用数学学科大模型"
    d.text(((w2 - d.textlength(title, font=f_title)) / 2, P(94)), title, font=f_title, fill=(238, 246, 255, 250))
    sub = "Mathematics and Applied Mathematics Large Model"
    d.text(((w2 - d.textlength(sub, font=f_sub)) / 2, P(146)), sub, font=f_sub, fill=(150, 190, 240, 210))
    desc = "贯通分析、代数、几何与方程的核心知识体系 · 支撑专业学习、解题训练与数学教学能力培养"
    d.text(((w2 - d.textlength(desc, font=f_desc)) / 2, P(170)), desc, font=f_desc, fill=(198, 220, 246, 220))

    bx0, by0, bx1, by1 = P(250), P(206), P(923), P(254)
    d.rounded_rectangle([bx0, by0, bx1, by1], radius=P(14), fill=(250, 252, 255, 240))
    d.text((bx0 + P(18), by0 + P(13)), "请输入数学问题或教学需求…", font=f_box, fill=(140, 158, 178, 255))

    cards = [("核心知识体系", "分析、代数、几何与方程贯通"),
             ("解题与命题", "分步解题、变式训练与试题命制"),
             ("数学教学能力", "说课、解题教学与教学设计"),
             ("专业发展", "面向数学教师岗位的素养支持")]
    cw = P(198)
    gap = P(14)
    x0 = int((w2 - (cw * 4 + gap * 3)) / 2)
    cy0 = P(294)
    for i, (t, dd_) in enumerate(cards):
        x = x0 + i * (cw + gap)
        d.rounded_rectangle([x, cy0, x + cw, cy0 + P(78)], radius=P(11), fill=(240, 246, 254, 236), outline=(130, 175, 230, 120), width=SS)
        d.text((x + P(14), cy0 + P(12)), t, font=f_card, fill=(26, 58, 100, 255))
        d.text((x + P(14), cy0 + P(42)), dd_, font=f_cardd, fill=(92, 122, 158, 255))

    img = canvas.convert("RGB").resize((W, H), Image.LANCZOS)
    fit_ratio(img).save(os.path.join(OUT, "ai-math.jpg"), quality=90)


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    random.seed(11)
    gen_hero()
    role_panel("role-student.jpg", INDIGO, (233, 241, 253), "book")
    role_panel("role-teacher.jpg", JADE, (230, 244, 241), "board")
    role_panel("role-admin.jpg", GOLD, (246, 240, 228), "chart")
    gen_ai_cover()
    gen_math_cover()
    gen_course_cover()
    gen_gateway()
    print("assets written to", OUT)
