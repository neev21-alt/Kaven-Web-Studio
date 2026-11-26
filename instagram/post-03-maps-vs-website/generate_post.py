from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).parent
PROJECT = ROOT.parents[1]
W, H = 1080, 1350
CREAM = "#F7F4EE"
INK = "#17212B"
AMBER = "#F4B942"
TEAL = "#1F7A70"
MUTED = "#59666D"
WHITE = "#FFFEFB"
PALE = "#E7F0EB"
LINE = "#DDD7CC"
REGULAR = r"C:\Windows\Fonts\segoeui.ttf"
BOLD = r"C:\Windows\Fonts\segoeuib.ttf"
LOGO_PATH = PROJECT / "public" / "favicon-512.png"
SCREENSHOT_PATH = PROJECT / "public" / "work" / "cafe-mobile.webp"


def ft(size, bold=False):
    return ImageFont.truetype(BOLD if bold else REGULAR, size)


def tw(draw, text, font):
    return draw.textbbox((0, 0), text, font=font)[2]


def wrap(draw, text, font, width):
    lines, cur = [], ""
    for word in text.split():
        candidate = word if not cur else cur + " " + word
        if tw(draw, candidate, font) <= width:
            cur = candidate
        else:
            if cur:
                lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines


def center_text(draw, text, y, font, fill, cx=W // 2):
    draw.text((cx - tw(draw, text, font) / 2, y), text, font=font, fill=fill)


def rounded(draw, box, radius, fill, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def draw_lines(draw, text, x, y, font, fill, width, gap=10):
    for line in wrap(draw, text, font, width):
        draw.text((x, y), line, font=font, fill=fill)
        y += font.size + gap
    return y


logo_src = Image.open(LOGO_PATH).convert("RGBA")
logo_src = logo_src.crop(logo_src.getbbox())


def make_base(page, eyebrow=None):
    im = Image.new("RGB", (W, H), CREAM)
    d = ImageDraw.Draw(im)
    # Quiet decorative circles stay near the edges.
    d.ellipse((-210, 1040, 85, 1335), outline=TEAL, width=5)
    d.ellipse((990, 80, 1235, 325), outline=AMBER, width=5)
    mark = logo_src.copy()
    mark.thumbnail((64, 64), Image.Resampling.LANCZOS)
    im.paste(mark, (68, 42), mark)
    d.text((150, 47), "Kaven Web Studio", font=ft(34, True), fill=INK)
    d.text((150, 89), "Websites for local businesses", font=ft(23), fill=MUTED)
    d.line((68, 132, 1012, 132), fill=LINE, width=2)
    if eyebrow:
        d.text((70, 163), eyebrow.upper(), font=ft(23, True), fill=TEAL)
    d.text((68, 1284), f"{page:02d} / 05", font=ft(26, True), fill=TEAL)
    footer = "WEBSITES FOR LOCAL BUSINESSES"
    d.text((1012 - tw(d, footer, ft(21, True)), 1287), footer, font=ft(21, True), fill=MUTED)
    return im, d


def icon_pin(draw, cx, cy, scale=1.0, color=TEAL):
    r = int(48 * scale)
    draw.ellipse((cx-r, cy-r, cx+r, cy+r), fill=WHITE, outline=INK, width=max(3, int(5*scale)))
    draw.ellipse((cx-r/2, cy-r/2, cx+r/2, cy+r/2), fill=PALE, outline=color, width=max(3, int(5*scale)))
    draw.polygon([(cx-r*.66, cy+r*.46), (cx+r*.66, cy+r*.46), (cx, cy+r*1.85)], fill=INK)
    draw.ellipse((cx-r*.45, cy-r*.45, cx+r*.45, cy+r*.45), fill=color)


def draw_star(draw, cx, cy, outer=20, inner=9, fill=AMBER):
    import math
    points = []
    for i in range(10):
        radius = outer if i % 2 == 0 else inner
        angle = -math.pi / 2 + i * math.pi / 5
        points.append((cx + math.cos(angle) * radius, cy + math.sin(angle) * radius))
    draw.polygon(points, fill=fill)


def icon_web(draw, x, y, w=250, h=190):
    rounded(draw, (x, y, x+w, y+h), 24, WHITE, INK, 5)
    rounded(draw, (x+7, y+7, x+w-7, y+43), 17, INK)
    for i, c in enumerate((AMBER, WHITE, TEAL)):
        draw.ellipse((x+20+i*27, y+17, x+36+i*27, y+33), fill=c)
    draw.rectangle((x+22, y+61, x+92, y+h-21), fill=PALE)
    draw.rounded_rectangle((x+107, y+63, x+w-23, y+80), radius=8, fill=AMBER)
    draw.rounded_rectangle((x+107, y+96, x+w-38, y+108), radius=6, fill="#C9D3D0")
    draw.rounded_rectangle((x+107, y+121, x+w-53, y+133), radius=6, fill="#C9D3D0")
    draw.rounded_rectangle((x+107, y+151, x+w-60, y+173), radius=10, fill=TEAL)


slides = []

# Slide 1: cover
im, d = make_base(1, "Local business basics")
draw_lines(d, "Google Maps listing vs a real website", 68, 238, ft(67, True), INK, 920, 7)
d.text((70, 420), "A quick look at what each one does.", font=ft(31), fill=MUTED)
# Side-by-side visual tiles.
rounded(d, (78, 565, 492, 1005), 36, WHITE, LINE, 3)
rounded(d, (588, 565, 1002, 1005), 36, INK)
icon_pin(d, 285, 700, 1.15, TEAL)
center_text(d, "Google Maps", 835, ft(36, True), INK, 285)
center_text(d, "Listing", 883, ft(27), MUTED, 285)
icon_web(d, 675, 638, 290, 220)
center_text(d, "Real website", 890, ft(36, True), WHITE, 795)
center_text(d, "More room to tell your story", 940, ft(23), "#D8E0E0", 795)
d.text((74, 1070), "BOTH HELP PEOPLE FIND AND CHOOSE YOU", font=ft(24, True), fill=TEAL)
slides.append(im)

# Slide 2: a Maps-style listing card, deliberately generic and value-free.
im, d = make_base(2, "Google Maps listing")
d.text((68, 218), "Maps shows", font=ft(64, True), fill=INK)
d.text((70, 296), "The essential details people look for.", font=ft(30), fill=MUTED)
# Simple, generic map panel.
rounded(d, (70, 390, 1010, 1158), 40, WHITE, LINE, 3)
rounded(d, (70, 390, 1010, 715), 40, "#E6EEE9")
# Abstract roads and blocks, no map labels or location claims.
for box in [(110, 455, 284, 542), (330, 432, 495, 515), (700, 445, 925, 548), (155, 600, 320, 675), (575, 585, 810, 675)]:
    rounded(d, box, 18, "#D3E2DA")
d.line((89, 563, 418, 402), fill=WHITE, width=30)
d.line((500, 722, 870, 405), fill=WHITE, width=25)
d.line((420, 678, 900, 512), fill=WHITE, width=19)
icon_pin(d, 551, 557, 1.04, TEAL)
fields = ["Name", "Rating", "Address", "Phone"]
for i, label in enumerate(fields):
    x = 117 + (i % 2) * 430
    y = 777 + (i // 2) * 164
    rounded(d, (x, y, x+390, y+126), 26, CREAM, LINE, 2)
    d.ellipse((x+26, y+39, x+76, y+89), fill=PALE)
    # Field-specific simple glyphs.
    if label == "Rating":
        draw_star(d, x+51, y+64, 20, 9)
    elif label == "Address":
        icon_pin(d, x+51, y+63, .32, TEAL)
    elif label == "Phone":
        d.arc((x+36, y+44, x+66, y+76), start=40, end=280, fill=TEAL, width=5)
    else:
        d.ellipse((x+40, y+48, x+62, y+70), fill=TEAL)
    d.text((x+97, y+40), label, font=ft(33, True), fill=INK)
slides.append(im)

# Slide 3: the existing cafe concept screenshot shown in a phone frame.
im, d = make_base(3, "A website adds context")
d.text((68, 215), "A website also shows", font=ft(54, True), fill=INK)
list_items = ["Full menu or plans", "Your photos", "Your story", "Offers", "Enquiry button"]
for i, item in enumerate(list_items):
    y = 365 + i * 105
    d.ellipse((80, y+9, 116, y+45), fill=AMBER if i == 0 else TEAL)
    check = INK if i == 0 else WHITE
    d.line((88, y+27, 96, y+35), fill=check, width=4)
    d.line((96, y+35, 108, y+19), fill=check, width=4)
    d.text((138, y), item, font=ft(31, True), fill=INK)
# Device shadow, frame, and actual mobile concept screenshot.
shadow = Image.new("RGBA", (380, 790), (0, 0, 0, 0))
sd = ImageDraw.Draw(shadow)
sd.rounded_rectangle((8, 8, 370, 780), radius=48, fill=(23, 33, 43, 60))
shadow = shadow.filter(ImageFilter.GaussianBlur(13))
im.paste(shadow, (645, 336), shadow)
rounded(d, (655, 325, 995, 1116), 48, INK)
rounded(d, (666, 337, 984, 1104), 40, WHITE)
screen = Image.open(SCREENSHOT_PATH).convert("RGB")
screen = screen.resize((292, 632), Image.Resampling.LANCZOS)
screen_mask = Image.new("L", screen.size, 0)
ImageDraw.Draw(screen_mask).rounded_rectangle((0, 0, 291, 631), radius=23, fill=255)
im.paste(screen, (676, 374), screen_mask)
rounded(d, (775, 344, 874, 355), 6, INK)
# Concept label outside the captured page, inside the device frame.
rounded(d, (700, 1025, 950, 1075), 24, AMBER)
tag = "CONCEPT DEMO"
d.text((825 - tw(d, tag, ft(19, True))/2, 1038), tag, font=ft(19, True), fill=INK)
slides.append(im)

# Slide 4: the reason, using a simple decision path.
im, d = make_base(4, "Why it matters")
lines = wrap(d, "More details help people choose you before they visit.", ft(65, True), 920)
y = 234
for line in lines:
    center_text(d, line, y, ft(65, True), INK)
    y += 82
# Map card -> details -> choice.
centers = [220, 540, 860]
for x, fill, label in [(centers[0], PALE, "Find you"), (centers[1], "#FFF1D2", "Learn more"), (centers[2], PALE, "Choose you")]:
    rounded(d, (x-126, 600, x+126, 898), 32, fill, INK, 3)
    if label == "Find you":
        icon_pin(d, x, 713, .75, TEAL)
    elif label == "Learn more":
        icon_web(d, x-93, 666, 186, 137)
    else:
        d.ellipse((x-48, 672, x+48, 768), fill=AMBER, outline=INK, width=4)
        d.arc((x-78, 742, x+78, 870), start=180, end=360, fill=TEAL, width=18)
    center_text(d, label, 825, ft(27, True), INK, x)
d.line((362, 749, 414, 749), fill=TEAL, width=9)
d.polygon([(414, 733), (443, 749), (414, 765)], fill=TEAL)
d.line((682, 749, 734, 749), fill=TEAL, width=9)
d.polygon([(734, 733), (763, 749), (734, 765)], fill=TEAL)
rounded(d, (134, 1000, 946, 1125), 30, INK)
center_text(d, "Help customers decide with confidence.", 1035, ft(31, True), WHITE)
slides.append(im)

# Slide 5: close / CTA.
im, d = make_base(5, "Make room for both")
center_text(d, "You need both.", 270, ft(82, True), INK)
center_text(d, "A listing helps people find you.", 385, ft(34), MUTED)
center_text(d, "A website helps them choose you.", 435, ft(34), MUTED)
rounded(d, (145, 570, 480, 824), 34, PALE, TEAL, 3)
rounded(d, (600, 570, 935, 824), 34, INK)
icon_pin(d, 312, 670, .8, TEAL)
center_text(d, "Maps listing", 755, ft(31, True), INK, 312)
icon_web(d, 646, 616, 244, 162)
center_text(d, "Website", 790, ft(31, True), WHITE, 767)
d.line((480, 698, 600, 698), fill=AMBER, width=10)
d.ellipse((527, 682, 559, 714), fill=AMBER)
rounded(d, (140, 905, 940, 1132), 38, AMBER)
center_text(d, 'DM "WEBSITE"', 947, ft(54, True), INK)
center_text(d, "for a free homepage mockup", 1020, ft(33, True), INK)
slides.append(im)

for i, slide in enumerate(slides, start=1):
    slide.save(ROOT / f"slide-{i:02d}.png", format="PNG", optimize=True)

# Compact five-slide contact sheet for quick review.
thumb_w, thumb_h, pad, label_h = 216, 270, 18, 36
sheet = Image.new("RGB", (5*thumb_w + 6*pad, thumb_h + label_h + 2*pad), CREAM)
sd = ImageDraw.Draw(sheet)
for i, slide in enumerate(slides):
    x = pad + i * (thumb_w + pad)
    thumb = slide.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
    sheet.paste(thumb, (x, pad))
    sd.text((x+74, pad+thumb_h+5), f"SLIDE {i+1}", font=ft(18, True), fill=INK)
sheet.save(ROOT / "preview.png", format="PNG", optimize=True)
print(f"Wrote {len(slides)} slides to {ROOT}")
