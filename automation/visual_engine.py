"""Hybrid 2D Explainer Visual & Animation Engine ($0 Cloud, Quota-Proof).

Combines:
1. Programmatic 2D Hero Renderer matching the exact locked What-If Studio style
   (round pure white circle head, thick black ink outlines, cobalt blue zip-up
   hoodie with white drawstrings, white mitten hands, dark navy pants, 8 poses).
2. 12 Storybook-Pastel Flat 2D Explainer Templates (zero subtitles, diegetic UI).
3. Optional Free-Tier AI Background Fallback (Cloudflare Workers AI / Hugging Face /
   Pollinations) with local disk cache & automatic fallback to procedural scenes.
4. Eased Ken Burns zooms, focus pans, voiceover-synced camera shake, snappy
   flash/slide transitions, and 2.03:1 Univisium letterbox framing.
"""

from __future__ import annotations

import hashlib
import io
import math
import os
import subprocess
from typing import Any, Dict, List, Optional, Tuple

import requests
from PIL import Image, ImageDraw, ImageEnhance, ImageFont

W, H = 1280, 720
FPS = 30
BAR_H = 44  # 2.03:1 Univisium letterbox inside 1280x720

INK = (24, 28, 36)
HOODIE = (34, 90, 214)
HOODIE_DARK = (24, 68, 170)
PANTS = (27, 36, 59)
WHITE = (252, 252, 252)
CYAN_SWEAT = (125, 211, 252)


def _load_font(size: int, bold: bool = True) -> ImageFont.FreeTypeFont:
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
        "/usr/share/fonts/truetype/freefont/FreeSansBold.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def _hex_to_rgb(hex_color: str, default: Tuple[int, int, int] = (59, 130, 246)) -> Tuple[int, int, int]:
    try:
        h = hex_color.lstrip("#")
        if len(h) == 6:
            return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))
    except Exception:
        pass
    return default


def _fetch_free_ai_bg(prompt: str, cache_dir: str) -> Optional[Image.Image]:
    """Tries free-tier image APIs (CF Workers AI -> HF -> Pollinations) with cache & strict fallback."""
    if not prompt or os.environ.get("DISABLE_AI_BG", "").lower() == "true":
        return None
    os.makedirs(cache_dir, exist_ok=True)
    key = hashlib.sha256(prompt.encode("utf-8")).hexdigest()[:16]
    cache_path = os.path.join(cache_dir, f"bg_{key}.jpg")
    if os.path.exists(cache_path):
        try:
            return Image.open(cache_path).convert("RGB").resize((W, H), Image.Resampling.LANCZOS)
        except Exception:
            pass

    img_bytes: Optional[bytes] = None

    # 1. Cloudflare Workers AI (Free 10k neurons/day)
    cf_acc = os.environ.get("CF_ACCOUNT_ID", "").strip()
    cf_tok = os.environ.get("CF_API_TOKEN", "").strip()
    if cf_acc and cf_tok and img_bytes is None:
        try:
            url = f"https://api.cloudflare.com/client/v4/accounts/{cf_acc}/ai/run/@cf/black-forest-labs/flux-1-schnell"
            r = requests.post(
                url,
                headers={"Authorization": f"Bearer {cf_tok}"},
                json={"prompt": prompt, "num_steps": 4},
                timeout=35,
            )
            if r.status_code == 200:
                if "application/json" in r.headers.get("Content-Type", ""):
                    import base64
                    b64 = r.json().get("result", {}).get("image")
                    if b64:
                        img_bytes = base64.b64decode(b64)
                else:
                    img_bytes = r.content
        except Exception:
            pass

    # 2. Hugging Face Inference API (Free tier)
    hf_tok = os.environ.get("HF_TOKEN", "").strip()
    if hf_tok and img_bytes is None:
        try:
            url = "https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-schnell"
            r = requests.post(
                url,
                headers={"Authorization": f"Bearer {hf_tok}"},
                json={"inputs": prompt},
                timeout=35,
            )
            if r.status_code == 200 and r.headers.get("Content-Type", "").startswith("image/"):
                img_bytes = r.content
        except Exception:
            pass

    # 3. Pollinations (No-key free fallback)
    if img_bytes is None:
        try:
            from urllib.parse import quote
            url = f"https://image.pollinations.ai/prompt/{quote(prompt)}?width={W}&height={H}&nologo=true"
            r = requests.get(url, timeout=20)
            if r.status_code == 200 and r.headers.get("Content-Type", "").startswith("image/"):
                img_bytes = r.content
        except Exception:
            pass

    if img_bytes:
        try:
            im = Image.open(io.BytesIO(img_bytes)).convert("RGB").resize((W, H), Image.Resampling.LANCZOS)
            # Soften brightness slightly to stay in studio storybook YAVG range
            im = ImageEnhance.Brightness(im).enhance(0.92)
            im.save(cache_path, quality=90)
            return im
        except Exception:
            pass
    return None


def draw_hero(canvas: Image.Image, cx: int, cy: int, scale: float = 1.0, pose: str = "calm_phone") -> None:
    """Draws the locked 2D What-If hero (white circle head + cobalt blue zip-up hoodie) supersampled 2x."""
    box_w = int(340 * scale)
    box_h = int(460 * scale)
    ss = 2
    layer = Image.new("RGBA", (box_w * ss, box_h * ss), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)

    mx = (box_w * ss) // 2
    s = scale * ss
    lw = max(3, int(5.5 * s))

    # Ground shadow
    d.ellipse((mx - int(72 * s), int(418 * s), mx + int(72 * s), int(442 * s)), fill=(20, 24, 34, 48))

    # Legs (dark navy pants)
    d.rounded_rectangle((mx - int(48 * s), int(300 * s), mx - int(10 * s), int(420 * s)), radius=int(12 * s), fill=PANTS, outline=INK, width=lw)
    d.rounded_rectangle((mx + int(10 * s), int(300 * s), mx + int(48 * s), int(420 * s)), radius=int(12 * s), fill=PANTS, outline=INK, width=lw)
    # Shoes
    d.ellipse((mx - int(58 * s), int(404 * s), mx - int(6 * s), int(432 * s)), fill=PANTS, outline=INK, width=lw)
    d.ellipse((mx + int(6 * s), int(404 * s), mx + int(58 * s), int(432 * s)), fill=PANTS, outline=INK, width=lw)

    # Torso (cobalt blue zip-up hoodie)
    d.rounded_rectangle(
        (mx - int(68 * s), int(174 * s), mx + int(68 * s), int(318 * s)),
        radius=int(34 * s), fill=HOODIE, outline=INK, width=lw,
    )
    # Bottom hem band
    d.rounded_rectangle(
        (mx - int(66 * s), int(296 * s), mx + int(66 * s), int(318 * s)),
        radius=int(10 * s), fill=HOODIE_DARK, outline=INK, width=lw,
    )
    # White collar V + zipper + drawstrings
    d.polygon(
        [(mx - int(22 * s), int(176 * s)), (mx + int(22 * s), int(176 * s)), (mx, int(206 * s))],
        fill=WHITE, outline=INK,
    )
    d.line([(mx, int(204 * s)), (mx, int(316 * s))], fill=WHITE, width=max(2, int(4 * s)))
    d.line([(mx - int(16 * s), int(192 * s)), (mx - int(18 * s), int(244 * s))], fill=WHITE, width=max(2, int(4 * s)))
    d.line([(mx + int(16 * s), int(192 * s)), (mx + int(18 * s), int(244 * s))], fill=WHITE, width=max(2, int(4 * s)))
    # Front pockets
    d.rounded_rectangle((mx - int(50 * s), int(258 * s), mx - int(10 * s), int(294 * s)), radius=int(8 * s), fill=HOODIE_DARK, outline=INK, width=max(2, int(3.5 * s)))
    d.rounded_rectangle((mx + int(10 * s), int(258 * s), mx + int(50 * s), int(294 * s)), radius=int(8 * s), fill=HOODIE_DARK, outline=INK, width=max(2, int(3.5 * s)))

    # Arms & white mitten hands per pose
    def arm_mitten(p0: Tuple[int, int], p1: Tuple[int, int], hand_r: int = 22) -> None:
        d.line([p0, p1], fill=INK, width=int(34 * s), joint="curve")
        d.line([p0, p1], fill=HOODIE, width=int(24 * s), joint="curve")
        hr = int(hand_r * s)
        d.ellipse((p1[0] - hr, p1[1] - hr, p1[0] + hr, p1[1] + hr), fill=WHITE, outline=INK, width=lw)

    if pose in ("shocked", "celebrate"):
        arm_mitten((mx - int(62 * s), int(202 * s)), (mx - int(116 * s), int(146 * s)))
        arm_mitten((mx + int(62 * s), int(202 * s)), (mx + int(116 * s), int(146 * s)))
    elif pose == "shrug":
        arm_mitten((mx - int(62 * s), int(210 * s)), (mx - int(118 * s), int(218 * s)))
        arm_mitten((mx + int(62 * s), int(210 * s)), (mx + int(118 * s), int(218 * s)))
    elif pose == "stressed":
        arm_mitten((mx - int(62 * s), int(206 * s)), (mx - int(78 * s), int(124 * s)))
        arm_mitten((mx + int(62 * s), int(206 * s)), (mx + int(78 * s), int(124 * s)))
    elif pose == "pointing":
        arm_mitten((mx - int(62 * s), int(212 * s)), (mx - int(84 * s), int(276 * s)))
        arm_mitten((mx + int(62 * s), int(202 * s)), (mx + int(132 * s), int(176 * s)))
    elif pose == "money_hold":
        arm_mitten((mx - int(62 * s), int(212 * s)), (mx - int(86 * s), int(266 * s)))
        arm_mitten((mx + int(62 * s), int(206 * s)), (mx + int(106 * s), int(222 * s)))
        # Crisp green cash bill in hand
        d.rounded_rectangle((mx + int(94 * s), int(186 * s), mx + int(152 * s), int(222 * s)), radius=int(6 * s), fill=(110, 205, 130), outline=INK, width=lw)
    elif pose == "thinking":
        arm_mitten((mx - int(62 * s), int(212 * s)), (mx - int(84 * s), int(276 * s)))
        arm_mitten((mx + int(62 * s), int(210 * s)), (mx + int(42 * s), int(166 * s)))
    else:  # calm_phone
        arm_mitten((mx - int(62 * s), int(212 * s)), (mx - int(28 * s), int(252 * s)))
        arm_mitten((mx + int(62 * s), int(212 * s)), (mx + int(34 * s), int(248 * s)))
        # Small dark phone held in center
        d.rounded_rectangle((mx + int(10 * s), int(210 * s), mx + int(56 * s), int(266 * s)), radius=int(8 * s), fill=(40, 48, 64), outline=INK, width=lw)

    # Head (perfect white circle with bold ink outline)
    hr = int(76 * s)
    hy = int(104 * s)
    d.ellipse((mx - hr, hy - hr, mx + hr, hy + hr), fill=WHITE, outline=INK, width=lw)

    # Facial expressions
    ey = hy - int(8 * s)
    if pose == "shocked":
        for ex in (mx - int(26 * s), mx + int(26 * s)):
            d.ellipse((ex - int(18 * s), ey - int(20 * s), ex + int(18 * s), ey + int(20 * s)), fill=WHITE, outline=INK, width=max(2, int(4 * s)))
            d.ellipse((ex - int(5 * s), ey - int(5 * s), ex + int(5 * s), ey + int(5 * s)), fill=INK)
        d.arc((mx - int(44 * s), ey - int(38 * s), mx - int(10 * s), ey - int(14 * s)), 195, 340, fill=INK, width=max(2, int(4 * s)))
        d.arc((mx + int(10 * s), ey - int(38 * s), mx + int(44 * s), ey - int(14 * s)), 200, 345, fill=INK, width=max(2, int(4 * s)))
        d.chord((mx - int(24 * s), hy + int(20 * s), mx + int(24 * s), hy + int(54 * s)), 180, 360, fill=INK)
        # Cyan sweatdrop
        d.polygon([(mx + int(54 * s), hy - int(30 * s)), (mx + int(46 * s), hy - int(8 * s)), (mx + int(62 * s), hy - int(8 * s))], fill=CYAN_SWEAT, outline=INK)
    elif pose == "stressed":
        # > < squint eyes
        d.line([(mx - int(38 * s), ey - int(10 * s)), (mx - int(14 * s), ey), (mx - int(38 * s), ey + int(10 * s))], fill=INK, width=max(3, int(5 * s)))
        d.line([(mx + int(38 * s), ey - int(10 * s)), (mx + int(14 * s), ey), (mx + int(38 * s), ey + int(10 * s))], fill=INK, width=max(3, int(5 * s)))
        d.rounded_rectangle((mx - int(26 * s), hy + int(22 * s), mx + int(26 * s), hy + int(42 * s)), radius=int(8 * s), fill=WHITE, outline=INK, width=max(2, int(4 * s)))
        d.polygon([(mx + int(52 * s), hy - int(26 * s)), (mx + int(45 * s), hy - int(4 * s)), (mx + int(59 * s), hy - int(4 * s))], fill=CYAN_SWEAT, outline=INK)
    elif pose in ("shrug", "thinking"):
        for ex in (mx - int(24 * s), mx + int(24 * s)):
            d.ellipse((ex - int(8 * s), ey - int(10 * s), ex + int(8 * s), ey + int(10 * s)), fill=INK)
        d.line([(mx - int(36 * s), ey - int(20 * s)), (mx - int(12 * s), ey - int(26 * s))], fill=INK, width=max(2, int(4 * s)))
        d.line([(mx + int(12 * s), ey - int(24 * s)), (mx + int(36 * s), ey - int(18 * s))], fill=INK, width=max(2, int(4 * s)))
        d.arc((mx - int(18 * s), hy + int(26 * s), mx + int(18 * s), hy + int(44 * s)), 195, 345, fill=INK, width=max(2, int(4 * s)))
    elif pose == "celebrate":
        d.arc((mx - int(38 * s), ey - int(12 * s), mx - int(10 * s), ey + int(12 * s)), 180, 360, fill=INK, width=max(3, int(5 * s)))
        d.arc((mx + int(10 * s), ey - int(12 * s), mx + int(38 * s), ey + int(12 * s)), 180, 360, fill=INK, width=max(3, int(5 * s)))
        d.chord((mx - int(26 * s), hy + int(14 * s), mx + int(26 * s), hy + int(50 * s)), 0, 180, fill=INK)
    else:  # calm_phone, pointing, money_hold
        for ex in (mx - int(24 * s), mx + int(24 * s)):
            d.ellipse((ex - int(8 * s), ey - int(11 * s), ex + int(8 * s), ey + int(11 * s)), fill=INK)
        d.arc((mx - int(36 * s), ey - int(26 * s), mx - int(10 * s), ey - int(12 * s)), 195, 345, fill=INK, width=max(2, int(4 * s)))
        d.arc((mx + int(10 * s), ey - int(26 * s), mx + int(36 * s), ey - int(12 * s)), 195, 345, fill=INK, width=max(2, int(4 * s)))
        d.arc((mx - int(20 * s), hy + int(18 * s), mx + int(20 * s), hy + int(42 * s)), 15, 165, fill=INK, width=max(2, int(4.5 * s)))

    down = layer.resize((box_w, box_h), Image.Resampling.LANCZOS)
    canvas.paste(down, (cx - box_w // 2, cy - box_h // 2), down)


def _draw_badge(d: ImageDraw.ImageDraw, x: int, y: int, w: int, h: int, text: str, bg: Tuple[int, int, int], fg: Tuple[int, int, int] = WHITE) -> None:
    if not text:
        return
    d.rounded_rectangle((x, y, x + w, y + h), radius=18, fill=bg, outline=INK, width=5)
    font = _load_font(40, bold=True)
    bbox = d.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    while tw > w - 32 and font.size > 18:
        font = _load_font(font.size - 3, bold=True)
        bbox = d.textbbox((0, 0), text, font=font)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    d.text((x + (w - tw) // 2, y + (h - th) // 2 - 4), text, fill=fg, font=font)


def build_scene_card(beat: Dict[str, Any], cache_dir: str) -> Image.Image:
    """Renders a crisp 1280x720 flat 2D explainer illustration for one beat."""
    tpl = beat.get("visual_template", "hero_room")
    pose = beat.get("hero_pose", "calm_phone")
    badge = beat.get("badge_text", "")
    sub = beat.get("secondary_text", "")
    accent = _hex_to_rgb(beat.get("accent_color", "#3B82F6"))

    # Optional free-tier AI background on key chapter openers
    ai_bg = None
    if beat.get("use_ai_bg") and beat.get("bg_prompt"):
        ai_bg = _fetch_free_ai_bg(beat["bg_prompt"], cache_dir)

    # Studio storybook pastel backdrops (calibrated YAVG ~122-136, zero glare)
    dark_templates = {"phone_dark_ui", "shatter_impact", "globe_network"}
    if ai_bg is not None:
        img = ai_bg.copy()
    elif tpl in dark_templates:
        img = Image.new("RGB", (W, H), (34, 46, 68))
    elif tpl == "city_skyline":
        img = Image.new("RGB", (W, H), (124, 140, 174))
    else:
        img = Image.new("RGB", (W, H), (178, 170, 156))

    d = ImageDraw.Draw(img)

    # Draw template-specific flat 2D storytelling art
    if tpl == "shatter_impact":
        # Comic radial speedlines
        cx, cy = W // 2, H // 2 - 40
        for deg in range(0, 360, 12):
            rad = math.radians(deg)
            x1 = cx + int(math.cos(rad) * 180)
            y1 = cy + int(math.sin(rad) * 140)
            x2 = cx + int(math.cos(rad) * 760)
            y2 = cy + int(math.sin(rad) * 520)
            d.line([(x1, y1), (x2, y2)], fill=(52, 66, 94), width=4)
        # Exploding geometric shards above hero
        shards = [
            [(520, 120), (610, 90), (600, 165)],
            [(640, 85), (750, 120), (680, 175)],
            [(460, 190), (545, 175), (515, 240)],
            [(730, 185), (815, 170), (775, 245)],
        ]
        for poly in shards:
            d.polygon(poly, fill=accent, outline=INK)
        _draw_badge(d, 460, 130, 360, 86, badge or "BOOM", accent)
        draw_hero(img, W // 2, 470, scale=0.88, pose="shocked")

    elif tpl == "globe_network":
        # Stylized flat pastel globe + dashed orbit rings
        gx, gy, gr = W // 2 + 120, H // 2 + 10, 200
        d.ellipse((gx - gr - 38, gy - gr - 38, gx + gr + 38, gy + gr + 38), outline=(120, 148, 190), width=4)
        d.ellipse((gx - gr, gy - gr, gx + gr, gy + gr), fill=(116, 190, 198), outline=INK, width=6)
        # Stylized continents
        d.polygon([(gx - 120, gy - 70), (gx - 30, gy - 110), (gx + 10, gy - 30), (gx - 60, gy + 40), (gx - 110, gy + 10)], fill=(230, 218, 182), outline=INK)
        d.polygon([(gx + 35, gy - 80), (gx + 135, gy - 45), (gx + 115, gy + 70), (gx + 40, gy + 50)], fill=(230, 218, 182), outline=INK)
        # Red alert nodes
        for nx, ny in [(gx - 90, gy - 60), (gx + 85, gy - 30), (gx + 10, gy + 85)]:
            d.ellipse((nx - 14, ny - 14, nx + 14, ny + 14), fill=accent, outline=INK, width=4)
        _draw_badge(d, 110, 110, 340, 82, badge or "GLOBAL", accent)
        draw_hero(img, 280, 445, scale=0.92, pose=pose)

    elif tpl == "phone_dark_ui":
        # Large dark-mode smartphone centered-right
        px, py, pw, ph = 650, 105, 300, 510
        d.rounded_rectangle((px, py, px + pw, py + ph), radius=36, fill=(24, 30, 44), outline=INK, width=8)
        d.rounded_rectangle((px + 18, py + 44, px + pw - 18, py + ph - 44), radius=20, fill=(36, 44, 62), outline=(65, 76, 98), width=3)
        # Signal bars + alert badge inside phone
        for i in range(4):
            bh = 16 + i * 12
            bx = px + 60 + i * 24
            by = py + 145
            d.rounded_rectangle((bx, by - bh, bx + 16, by), radius=3, outline=(160, 174, 196), width=3)
        d.line([(px + 54, py + 152), (px + 158, py + 88)], fill=(239, 68, 68), width=6)
        _draw_badge(d, px + 34, py + 210, pw - 68, 84, badge or "OFFLINE", accent)
        if sub:
            _draw_badge(d, px + 44, py + 320, pw - 88, 64, sub, (55, 65, 85))
        draw_hero(img, 340, 440, scale=0.96, pose=pose)

    elif tpl == "split_compare":
        # Crisp 2-column BEFORE / AFTER board
        d.rectangle((0, 0, W // 2, H), fill=(168, 178, 192))
        d.rectangle((W // 2, 0, W, H), fill=(186, 166, 158))
        d.line([(W // 2, 0), (W // 2, H)], fill=INK, width=8)
        _draw_badge(d, 140, 110, 320, 80, badge or "BEFORE", (59, 130, 246))
        _draw_badge(d, 820, 110, 320, 80, sub or "AFTER", accent)
        draw_hero(img, 300, 455, scale=0.88, pose="calm_phone")
        draw_hero(img, 980, 455, scale=0.88, pose=pose)

    elif tpl == "timeline_cards":
        # Hero left + two big crossed-out / highlighted cards right
        draw_hero(img, 270, 435, scale=0.95, pose=pose)
        for idx, (lbl, col) in enumerate([(badge or "10 MIN", (245, 242, 234)), (sub or "1 DAY", (246, 226, 224))]):
            cx0 = 510 + idx * 330
            d.rounded_rectangle((cx0, 175, cx0 + 280, 530), radius=24, fill=col, outline=INK, width=6)
            d.ellipse((cx0 + 70, 215, cx0 + 210, 355), fill=(205, 214, 228), outline=INK, width=5)
            d.line([(cx0 + 72, 220), (cx0 + 208, 350)], fill=(239, 68, 68), width=12)
            d.line([(cx0 + 208, 220), (cx0 + 72, 350)], fill=(239, 68, 68), width=12)
            _draw_badge(d, cx0 + 24, 415, 232, 76, lbl, accent if idx == 1 else (48, 56, 72))

    elif tpl == "city_skyline":
        # Pastel horizon + stylized buildings + top timer/chapter badge
        d.rectangle((0, 420, W, H), fill=(182, 168, 154))
        buildings = [(60, 310, 180), (195, 250, 310), (325, 340, 440), (455, 220, 560), (740, 260, 860), (875, 195, 995), (1010, 300, 1140), (1150, 245, 1260)]
        for i, (bx0, by0, bx1) in enumerate(buildings):
            col = (122, 134, 158) if i % 2 == 0 else (154, 142, 156)
            d.rectangle((bx0, by0, bx1, 560), fill=col, outline=INK, width=5)
            for wy in range(by0 + 24, 530, 42):
                for wx in range(bx0 + 18, bx1 - 24, 34):
                    d.rectangle((wx, wy, wx + 18, wy + 24), fill=(238, 224, 178), outline=INK, width=2)
        d.rectangle((0, 555, W, H), fill=(110, 116, 128), outline=INK, width=5)
        _draw_badge(d, 440, 95, 400, 88, badge or "72:00:00", (34, 42, 58))
        draw_hero(img, 640, 470, scale=0.82, pose=pose)

    elif tpl == "money_flow":
        # Bold bar-chart / money flow arrows + hero holding cash
        d.rounded_rectangle((500, 140, 1180, 580), radius=26, fill=(242, 238, 228), outline=INK, width=6)
        bars = [110, 180, 260, 330]
        for i, bh in enumerate(bars):
            bx = 570 + i * 145
            col = accent if i == 3 else (112, 154, 214)
            d.rounded_rectangle((bx, 520 - bh, bx + 95, 520), radius=10, fill=col, outline=INK, width=5)
        _draw_badge(d, 550, 165, 360, 80, badge or "$100 -> ???", accent)
        draw_hero(img, 265, 440, scale=0.95, pose=pose)

    elif tpl == "comic_3panel":
        # Crisp 3-panel comic strip with evolving hero poses
        poses = ["calm_phone", "shrug", "stressed"]
        pw = 370
        for i, p_name in enumerate(poses):
            px0 = 60 + i * 395
            d.rounded_rectangle((px0, 95, px0 + pw, 625), radius=14, fill=(236, 230, 216), outline=INK, width=7)
            draw_hero(img, px0 + pw // 2, 410, scale=0.84, pose=p_name)

    elif tpl == "brain_focus":
        # Soft lavender pastel + stylized brain/idea halo + stat pill
        d.rectangle((0, 0, W, H), fill=(164, 168, 184))
        d.ellipse((620, 160, 1080, 560), fill=(238, 232, 224), outline=INK, width=6)
        # Brain waves / pulse line
        pts = [(660, 360), (740, 360), (775, 270), (825, 445), (875, 300), (920, 360), (1030, 360)]
        d.line(pts, fill=accent, width=10, joint="curve")
        _draw_badge(d, 670, 110, 360, 82, badge or "72 HOURS", accent)
        draw_hero(img, 320, 445, scale=0.95, pose=pose)

    elif tpl == "checklist_board":
        # Interactive whiteboard / viewer question card
        d.rounded_rectangle((510, 120, 1180, 600), radius=24, fill=(244, 240, 232), outline=INK, width=6)
        _draw_badge(d, 560, 155, 570, 84, badge or "YOUR CALL", accent)
        for row in range(3):
            ry = 285 + row * 92
            d.rounded_rectangle((575, ry, 625, ry + 50), radius=10, fill=(110, 205, 130) if row < 2 else accent, outline=INK, width=4)
            d.rounded_rectangle((655, ry + 8, 1110 - row * 40, ry + 42), radius=10, fill=(198, 204, 216), outline=INK, width=3)
        draw_hero(img, 270, 445, scale=0.95, pose=pose)

    else:  # hero_room or stat_counter
        # Cozy pastel room wall + floor + window + big focal stat card
        d.rectangle((0, 0, W, 520), fill=(198, 220, 218))
        d.rectangle((0, 520, W, H), fill=(214, 186, 152))
        d.line([(0, 520), (W, 520)], fill=INK, width=6)
        # Window on left
        d.rectangle((95, 110, 345, 370), fill=(246, 236, 198), outline=INK, width=6)
        d.line([(220, 110), (220, 370)], fill=INK, width=5)
        d.line([(95, 240), (345, 240)], fill=INK, width=5)
        # Big focal card on right
        d.rounded_rectangle((700, 155, 1170, 465), radius=24, fill=(244, 240, 232), outline=INK, width=6)
        _draw_badge(d, 745, 210, 380, 96, badge or "WHAT IF?", accent)
        if sub:
            _draw_badge(d, 775, 335, 320, 74, sub, (52, 60, 78))
        draw_hero(img, 480, 440, scale=0.96, pose=pose)

    return img


def _ease(p: float, mode: str = "inout") -> float:
    p = max(0.0, min(1.0, p))
    if mode == "out":
        return 1.0 - (1.0 - p) ** 3
    return 0.5 - 0.5 * math.cos(math.pi * p)


def _motion_params(motion: str) -> Tuple[float, float, float, float, float, float]:
    # Returns (z0, z1, cx0, cy0, cx1, cy1)
    if motion == "zoom_out":
        return (1.16, 1.03, 0.50, 0.48, 0.50, 0.50)
    if motion == "pan_left":
        return (1.10, 1.10, 0.54, 0.50, 0.46, 0.50)
    if motion == "pan_right":
        return (1.10, 1.10, 0.46, 0.50, 0.54, 0.50)
    if motion == "focus_push":
        return (1.03, 1.24, 0.50, 0.50, 0.58, 0.47)
    if motion == "impact_shake":
        return (1.03, 1.18, 0.50, 0.50, 0.50, 0.48)
    return (1.03, 1.14, 0.48, 0.50, 0.52, 0.48)  # zoom_in


def _subdivide_long_beats(beats: List[Dict[str, Any]], max_beat_s: float = 2.95) -> List[Dict[str, Any]]:
    """Guarantees studio <= 3.0s pacing by splitting any longer beat into contrasting visual cuts."""
    alt_templates = ["hero_room", "phone_dark_ui", "stat_counter", "split_compare", "comic_3panel", "brain_focus"]
    alt_poses = ["pointing", "shocked", "thinking", "shrug", "stressed", "calm_phone"]
    alt_motions = ["zoom_in", "focus_push", "pan_right", "zoom_out", "pan_left"]
    out: List[Dict[str, Any]] = []
    for idx, b in enumerate(beats):
        dur = float(b["end"]) - float(b["start"])
        if dur <= max_beat_s:
            out.append(b)
            continue
        parts = max(2, int(math.ceil(dur / 2.35)))
        step = dur / parts
        for k in range(parts):
            sub = dict(b)
            sub["id"] = f"{b['id']}_{k}"
            sub["start"] = round(float(b["start"]) + k * step, 3)
            sub["end"] = round(float(b["end"]) if k == parts - 1 else float(b["start"]) + (k + 1) * step, 3)
            if k > 0:
                # Cut to a contrasting template & pose so the scene visually pops
                sub["visual_template"] = alt_templates[(idx + k) % len(alt_templates)]
                if sub["visual_template"] == b.get("visual_template"):
                    sub["visual_template"] = alt_templates[(idx + k + 1) % len(alt_templates)]
                sub["hero_pose"] = alt_poses[(idx + k) % len(alt_poses)]
                sub["motion"] = alt_motions[(idx + k) % len(alt_motions)]
                sub["transition"] = "cut" if k % 2 == 1 else "slide_left"
                sub["use_ai_bg"] = False
            out.append(sub)
    return out


def render_2d_video(timed_plan: Dict[str, Any], work_dir: str, out_mp4: str) -> Dict[str, Any]:
    beats: List[Dict[str, Any]] = _subdivide_long_beats(timed_plan["beats"])
    total_dur = float(timed_plan["total_duration"])
    audio_path = timed_plan["master_audio"]
    cache_dir = os.path.join(work_dir, "ai_bg_cache")

    # Pre-render each beat's 1280x720 flat 2D card
    cards: Dict[str, Image.Image] = {}
    for b in beats:
        cards[b["id"]] = build_scene_card(b, cache_dir=cache_dir)

    total_frames = int(round(total_dur * FPS))
    fade_start = max(0.0, total_dur - 0.35)

    cmd = [
        "ffmpeg", "-y",
        "-f", "rawvideo", "-pix_fmt", "rgb24",
        "-s", f"{W}x{H}", "-r", str(FPS),
        "-i", "-",
        "-i", audio_path,
        "-af", f"afade=t=out:st={fade_start:.3f}:d=0.35",
        "-c:v", "libx264", "-preset", "fast", "-crf", "21", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
        "-movflags", "+faststart",
        "-shortest",
        out_mp4,
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)

    prev_frame: Optional[Image.Image] = None
    thumbs: List[Tuple[str, Image.Image]] = []
    captured = set()
    beat_idx = 0

    for fidx in range(total_frames):
        t = fidx / FPS
        while beat_idx + 1 < len(beats) and t >= beats[beat_idx]["end"]:
            beat_idx += 1
        beat = beats[beat_idx]
        dur = max(0.1, beat["end"] - beat["start"])
        local_t = max(0.0, t - beat["start"])
        p = _ease(local_t / dur, "out" if beat["motion"] == "impact_shake" else "inout")

        z0, z1, cx0, cy0, cx1, cy1 = _motion_params(beat["motion"])
        z = max(1.03, z0 + (z1 - z0) * p)
        cx = cx0 + (cx1 - cx0) * p
        cy = cy0 + (cy1 - cy0) * p

        # Voiceover-synced camera shake burst at beat impact
        dx = dy = 0.0
        if beat.get("shake") and local_t <= 0.42:
            decay = (1.0 - local_t / 0.42) ** 1.7
            phase = local_t * 28.0 * 2.0 * math.pi
            dx = math.sin(phase) * 14.0 * decay
            dy = math.cos(phase * 1.37) * 9.0 * decay

        src = cards[beat["id"]]
        cw, ch = W / z, H / z
        px = cx * W + (dx / W) * cw
        py = cy * H + (dy / H) * ch
        x0 = max(0.0, min(W - cw, px - cw / 2.0))
        y0 = max(0.0, min(H - ch, py - ch / 2.0))

        frame = src.transform((W, H), Image.Transform.EXTENT, (x0, y0, x0 + cw, y0 + ch), resample=Image.Resampling.BICUBIC)

        # Transitions
        trans = beat.get("transition", "cut")
        if trans == "flash" and local_t < 0.10:
            fp = 1.0 - (local_t / 0.10)
            frame = Image.blend(frame, Image.new("RGB", (W, H), (255, 250, 240)), 0.5 * fp)
        elif trans == "slide_left" and prev_frame is not None and local_t < 0.18:
            tp = _ease(local_t / 0.18, "out")
            off = int(W * tp)
            comp = Image.new("RGB", (W, H))
            comp.paste(prev_frame, (-off, 0))
            comp.paste(frame, (W - off, 0))
            frame = comp

        prev_frame = frame

        # 2.03:1 Univisium letterbox bars
        fd = ImageDraw.Draw(frame)
        fd.rectangle((0, 0, W, BAR_H), fill=(0, 0, 0))
        fd.rectangle((0, H - BAR_H, W, H), fill=(0, 0, 0))

        # Capture up to 16 evenly spaced thumbnails for the QA contact sheet
        stride = max(1, len(beats) // 16)
        if beat_idx % stride == 0 and beat["id"] not in captured and local_t >= dur * 0.45 and len(thumbs) < 16:
            captured.add(beat["id"])
            thumbs.append((f"{beat['id']} {beat['visual_template']} ({beat['start']:.1f}s)", frame.copy()))

        assert proc.stdin is not None
        proc.stdin.write(frame.tobytes())

    assert proc.stdin is not None
    proc.stdin.close()
    rc = proc.wait()
    if rc != 0:
        raise RuntimeError(f"FFmpeg render failed with code {rc}")

    # Save contact sheet
    sheet_path = os.path.join(work_dir, "contact_sheet.jpg")
    if thumbs:
        cols = 4
        rows = math.ceil(len(thumbs) / cols)
        tw, th = 320, 180
        sheet = Image.new("RGB", (cols * tw, rows * th), (18, 20, 26))
        sd = ImageDraw.Draw(sheet)
        for i, (lbl, im) in enumerate(thumbs):
            r, c = divmod(i, cols)
            sheet.paste(im.resize((tw, th), Image.Resampling.LANCZOS), (c * tw, r * th))
            sd.rectangle((c * tw, r * th, c * tw + tw, r * th + 20), fill=(0, 0, 0))
            sd.text((c * tw + 6, r * th + 4), lbl[:38], fill=(245, 245, 245))
        sheet.save(sheet_path, quality=90)

    return {
        "out_mp4": out_mp4,
        "contact_sheet": sheet_path,
        "size_mb": round(os.path.getsize(out_mp4) / (1024 * 1024), 2),
        "beats": len(beats),
        "duration_s": round(total_dur, 2),
    }
