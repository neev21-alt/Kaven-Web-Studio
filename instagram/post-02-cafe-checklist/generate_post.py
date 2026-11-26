from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import math

ROOT = Path(__file__).parent
OUT = ROOT
W, H = 1080, 1350
CREAM = "#F7F4EE"
INK = "#17212B"
AMBER = "#F4B942"
TEAL = "#1F7A70"
MUTED = "#59666D"
WHITE = "#FFFEFB"
FONT_REG = r"C:\Windows\Fonts\segoeui.ttf"
FONT_BOLD = r"C:\Windows\Fonts\segoeuib.ttf"
LOGO_PATH = Path(__file__).parents[2] / "public" / "favicon-512.png"
logo_source = Image.open(LOGO_PATH).convert("RGBA")


def font(size, bold=False):
    return ImageFont.truetype(FONT_BOLD if bold else FONT_REG, size)


def rounded(draw, box, radius, fill, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def text_width(draw, text, ft):
    return draw.textbbox((0, 0), text, font=ft)[2]


def wrap(draw, text, ft, max_width):
    words = text.split()
    lines, current = [], ""
    for word in words:
        attempt = word if not current else f"{current} {word}"
        if text_width(draw, attempt, ft) <= max_width or not current:
            current = attempt
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def draw_lines(draw, lines, y, ft, fill=INK, line_gap=16, align="left", x=78, max_width=924):
    for line in lines:
        w = text_width(draw, line, ft)
        tx = x if align == "left" else (W - w) / 2
        draw.text((tx, y), line, font=ft, fill=fill)
        y += ft.size + line_gap
    return y


def make_base(page):
    im = Image.new("RGB", (W, H), CREAM)
    d = ImageDraw.Draw(im)
    # Quiet edge details keep the slide family recognizable without crowding copy.
    d.ellipse((-210, 930, 95, 1235), outline=TEAL, width=5)
    d.ellipse((968, 70, 1230, 332), outline=AMBER, width=5)
    # Brand mark and wordmark.
    mark = logo_source.copy()
    mark.thumbnail((68, 68), Image.Resampling.LANCZOS)
    im.paste(mark, (76, 62), mark)
    d.text((160, 75), "Kaven Web Studio", font=font(36, True), fill=INK)
    d.line((76, 158, 1004, 158), fill="#DCD7CE", width=2)
    # Page progress in a clean, legible footer.
    d.text((76, 1272), f"{page:02d} / 07", font=font(32, True), fill=TEAL)
    d.text((1004 - text_width(d, "WEBSITES FOR LOCAL BUSINESSES", font(26, True)), 1277),
           "WEBSITES FOR LOCAL BUSINESSES", font=font(26, True), fill=MUTED)
    return im, d


def icon_menu(d, cx=540, cy=760):
    # Menu card and plate motif.
    rounded(d, (250, cy-150, 830, cy+190), 32, WHITE, INK, 5)
    d.ellipse((292, cy-108, 398, cy-2), fill=AMBER, outline=INK, width=4)
    d.ellipse((316, cy-84, 374, cy-26), outline=INK, width=4)
    d.text((440, cy-98), "MENU", font=font(44, True), fill=INK)
    d.line((440, cy-42, 770, cy-42), fill=TEAL, width=7)
    for i, y in enumerate([cy+28, cy+94, cy+160]):
        d.ellipse((304, y-10, 324, y+10), fill=AMBER if i == 0 else TEAL)
        d.rounded_rectangle((354, y-7, 740 if i != 1 else 690, y+7), radius=7, fill="#AAB2B1")


def icon_location(d, cx=540, cy=790):
    # Large location pin plus clock, without map data or invented business details.
    d.ellipse((230, cy-170, 540, cy+140), fill="#E4F0EC", outline=TEAL, width=10)
    d.ellipse((314, cy-86, 456, cy+56), fill=WHITE, outline=INK, width=7)
    d.ellipse((365, cy-36, 405, cy+4), fill=AMBER)
    d.line((385, cy-16, 385, cy-67), fill=INK, width=8)
    d.line((385, cy-16, 425, cy+8), fill=INK, width=8)
    d.ellipse((530, cy-225, 870, cy+115), fill="#FFF1D4", outline=AMBER, width=9)
    d.ellipse((635, cy-120, 765, cy+10), fill=WHITE, outline=INK, width=7)
    d.line((700, cy-55, 700, cy-101), fill=TEAL, width=9)
    d.line((700, cy-55, 744, cy-55), fill=TEAL, width=9)
    # Pin tail.
    d.polygon([(328, cy+88), (445, cy+88), (387, cy+208)], fill=TEAL)


def icon_contact(d, cx=540, cy=785):
    rounded(d, (340, cy-220, 735, cy+250), 52, INK)
    rounded(d, (362, cy-194, 713, cy+222), 36, WHITE)
    rounded(d, (465, cy-175, 610, cy-153), 12, INK)
    d.ellipse((494, cy+120, 550, cy+176), fill="#E4F0EC", outline=TEAL, width=4)
    # chat bubble
    rounded(d, (415, cy-40, 680, cy+92), 28, TEAL)
    d.polygon([(468, cy+84), (450, cy+122), (512, cy+90)], fill=TEAL)
    d.ellipse((458, cy+12, 476, cy+30), fill=WHITE)
    d.ellipse((536, cy+12, 554, cy+30), fill=WHITE)
    d.ellipse((614, cy+12, 632, cy+30), fill=WHITE)
    # Amber call accent
    d.ellipse((656, cy-197, 820, cy-33), fill=AMBER, outline=INK, width=5)
    d.arc((695, cy-160, 780, cy-75), 125, 320, fill=INK, width=13)


def icon_photo(d, cy=785):
    # Framed original illustration: tabletop, coffee cup and leafy detail.
    rounded(d, (224, cy-210, 856, cy+215), 40, WHITE, INK, 7)
    d.ellipse((716, cy-175, 790, cy-101), fill=AMBER)
    d.polygon([(254, cy+80), (415, cy-42), (526, cy+56), (645, cy-72), (824, cy+95), (824, cy+182), (254, cy+182)], fill="#DDECE7")
    d.line((255, cy+96, 824, cy+96), fill=TEAL, width=7)
    d.rectangle((255, cy+128, 824, cy+184), fill="#E7D5BC")
    # Cup
    rounded(d, (445, cy+2, 625, cy+130), 28, WHITE, INK, 6)
    d.ellipse((470, cy+10, 600, cy+55), fill="#9B5B3B", outline=INK, width=4)
    d.ellipse((615, cy+28, 683, cy+93), outline=INK, width=8)
    d.arc((486, cy+10, 584, cy+54), 10, 170, fill=CREAM, width=6)


def icon_instagram(d, cy=790):
    # Browser card linked to a simplified feed tile.
    rounded(d, (162, cy-142, 548, cy+130), 30, WHITE, INK, 6)
    rounded(d, (183, cy-117, 526, cy-63), 18, INK)
    for x, c in [(208, AMBER), (238, CREAM), (268, TEAL)]:
        d.ellipse((x, cy-99, x+17, cy-82), fill=c)
    d.line((200, cy-7, 475, cy-7), fill=TEAL, width=8)
    for yy, end in [(cy+38, 488), (cy+80, 452)]:
        rounded(d, (202, yy, end, yy+12), 6, "#AAB2B1")
    # IG tile
    rounded(d, (632, cy-190, 883, cy+62), 56, "#FFF1D4", INK, 7)
    rounded(d, (675, cy-147, 840, cy+17), 46, None, TEAL, 12)
    d.ellipse((716, cy-107, 800, cy-23), outline=TEAL, width=11)
    d.ellipse((799, cy-122, 816, cy-105), fill=AMBER)
    # Direction arrows both ways
    d.line((526, cy-92, 606, cy-92), fill=AMBER, width=12)
    d.polygon([(606, cy-92), (575, cy-112), (575, cy-72)], fill=AMBER)
    d.line((606, cy+52, 526, cy+52), fill=TEAL, width=12)
    d.polygon([(526, cy+52), (557, cy+32), (557, cy+72)], fill=TEAL)


def icon_cafe(d, cy=775):
    # Simple cafe storefront/website hero illustration.
    rounded(d, (214, cy-190, 866, cy+245), 36, WHITE, INK, 7)
    rounded(d, (238, cy-164, 842, cy-98), 22, INK)
    for x,c in [(267,AMBER),(300,CREAM),(333,TEAL)]:
        d.ellipse((x, cy-143, x+20, cy-123), fill=c)
    # awning
    d.rectangle((275, cy-54, 805, cy+12), fill=AMBER, outline=INK, width=5)
    for x in [382, 488, 594, 700]:
        d.line((x, cy-52, x, cy+8), fill=CREAM, width=5)
    d.rectangle((288, cy+16, 792, cy+198), fill="#E4F0EC", outline=INK, width=5)
    # door and window
    d.rectangle((333, cy+55, 487, cy+190), fill=WHITE, outline=TEAL, width=5)
    d.rectangle((548, cy+55, 748, cy+145), fill="#D6E8E6", outline=TEAL, width=5)
    # small cup badge
    d.ellipse((630, cy+80, 670, cy+120), fill=CREAM, outline=TEAL, width=4)
    d.arc((640, cy+91, 658, cy+108), 0, 180, fill=INK, width=3)


def add_copy(im, page, title, body=None, icon=None, cover=False, close=False):
    d = ImageDraw.Draw(im)
    if cover:
        title_font = font(100, True)
        lines = wrap(d, title, title_font, 900)
        y = 235
        y = draw_lines(d, lines, y, title_font, line_gap=0, align="left", x=80)
        d.rounded_rectangle((80, y+12, 230, y+28), radius=8, fill=AMBER)
        icon_cafe(d, cy=852)
        return im
    if close:
        mark = logo_source.copy()
        mark.thumbnail((270, 270), Image.Resampling.LANCZOS)
        im.paste(mark, ((W-mark.width)//2, 228), mark)
        title_font = font(78, True)
        lines = wrap(d, title, title_font, 920)
        y = 560
        y = draw_lines(d, lines, y, title_font, line_gap=8, align="center")
        d.rounded_rectangle((180, y+64, 900, y+170), radius=54, fill=TEAL)
        cta = "DM ‘WEBSITE’ for a free mockup."
        cta_lines = wrap(d, cta, font(48, True), 660)
        line_h = 60
        total_h = len(cta_lines)*line_h
        cy = y+64 + (106-total_h)//2
        draw_lines(d, cta_lines, cy, font(48, True), fill=WHITE, line_gap=0, align="center")
        return im
    title_font = font(80, True)
    lines = wrap(d, title, title_font, 920)
    y = 230
    y = draw_lines(d, lines, y, title_font, line_gap=4, align="left", x=80)
    d.rounded_rectangle((80, y+8, 208, y+24), radius=8, fill=TEAL if page in (3,6) else AMBER)
    body_font = font(46, False)
    body_lines = wrap(d, body, body_font, 870)
    y = draw_lines(d, body_lines, y+58, body_font, fill=MUTED, line_gap=18, align="left", x=80)
    if icon:
        icon(d, cy=810)
    return im


pages = [
    ("5 things every cafe website needs", None, None, True, False),
    ("1. Your menu", "Customers decide before they walk in. Make it easy to read on a phone.", icon_menu, False, False),
    ("2. Location and hours", "One tap to Maps. No more ‘are you open?’ calls.", icon_location, False, False),
    ("3. Call or WhatsApp button", "One tap to book a table or ask a question.", icon_contact, False, False),
    ("4. Real photos", "Your food and your space. Not stock images.", icon_photo, False, False),
    ("5. Instagram link", "Your site and your feed should send people to each other.", icon_instagram, False, False),
    ("Missing any of these?", None, None, False, True),
]

for page, (title, body, icon, cover, close) in enumerate(pages, 1):
    im, _ = make_base(page)
    im = add_copy(im, page, title, body=body, icon=icon, cover=cover, close=close)
    im.save(OUT / f"slide-{page:02d}.png", format="PNG", optimize=True)

# Contact sheet for review: seven slides in a row at 270x338 each.
thumbs = []
for i in range(1, 8):
    page = Image.open(OUT / f"slide-{i:02d}.png").convert("RGB")
    thumbs.append(page.resize((270, 338), Image.Resampling.LANCZOS))
sheet = Image.new("RGB", (270*7, 338), CREAM)
for i, thumb in enumerate(thumbs):
    sheet.paste(thumb, (i*270, 0))
sheet.save(OUT / "preview.png", format="PNG", optimize=True)
