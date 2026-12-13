from PIL import Image,ImageDraw,ImageFont
import os
out='instagram/dec-2026'; os.makedirs(out,exist_ok=True)
cream='#F7F4EE'; ink='#17212B'; teal='#1F7A70'; amber='#F4B942'; white='#FFFFFF'; muted='#55616A'; green='#E5EAE1'
reg='C:/Windows/Fonts/arial.ttf'; bold='C:/Windows/Fonts/arialbd.ttf'
def font(n,b=False): return ImageFont.truetype(bold if b else reg,n)
def base():
 im=Image.new('RGB',(1080,1350),cream); d=ImageDraw.Draw(im);d.ellipse((910,50,1090,230),fill=amber);d.ellipse((-50,1170,135,1355),fill=teal);d.text((80,75),'KAVEN WEB STUDIO',font=font(27,True),fill=teal);d.rectangle((80,1255,1000,1259),fill=teal);d.text((540,1298),'@kaven.web.studio_',font=font(30,True),fill=ink,anchor='mm');return im,d
def wrap(d,text,ft,width):
 lines=[]
 for para in text.split('\n'):
  words=para.split(); line=''
  for w in words:
   test=(line+' '+w).strip()
   if d.textbbox((0,0),test,font=ft)[2]<=width: line=test
   else: lines.append(line);line=w
  lines.append(line)
 return '\n'.join(lines)
def save(im,n): im.save(f'{out}/{n}.png',optimize=True)
# 1
im,d=base(); d.multiline_text((80,160),'Your cafe or gym,\nas a website.',font=font(72,True),fill=ink,spacing=12);d.text((80,370),'Free mockup in 48 hours.',font=font(45,True),fill=teal);d.text((80,440),'No payment. No obligation.',font=font(30),fill=muted)
d.rounded_rectangle((320,520,760,1160),radius=62,fill=ink);d.rounded_rectangle((340,540,740,1140),radius=48,fill=white);d.ellipse((375,575,415,615),fill=amber);d.text((430,578),'BLOOM & BREW',font=font(24,True),fill=ink);d.rounded_rectangle((365,645,715,850),radius=24,fill=teal);d.multiline_text((395,670),'A little pause,\na lot of good coffee.',font=font(34,True),fill=white,spacing=8);d.multiline_text((370,875),'Fresh coffee · warm bakes\n· good company',font=font(23),fill=ink,spacing=7,align='center');d.rounded_rectangle((385,1005,695,1075),radius=26,fill=teal);d.text((540,1040),'WhatsApp us',font=font(25,True),fill=white,anchor='mm');save(im,'01-free-mockup')
# 2
im,d=base();d.multiline_text((80,155),'QR menu for\nyour cafe.',font=font(75,True),fill=ink,spacing=10);d.text((80,350),'One page. Printable QR. From ₹2,500.',font=font(39,True),fill=teal);d.rounded_rectangle((75,455,1005,1180),radius=42,fill=green);d.rounded_rectangle((135,565,435,930),radius=25,fill=white);d.text((285,600),'SCAN FOR MENU',font=font(24,True),fill=ink,anchor='mm');d.rectangle((210,660,360,810),fill=ink)
for x,y in [(225,675),(300,675),(225,750)]:d.rectangle((x,y,x+36,y+36),fill=white)
for x,y,s in [(275,705,20),(320,760,25),(270,790,17)]:d.rectangle((x,y,x+s,y+s),fill=white)
d.rounded_rectangle((550,525,865,1125),radius=48,fill=ink);d.rounded_rectangle((568,543,847,1107),radius=34,fill=white);d.text((707,580),"TODAY'S MENU",font=font(25,True),fill=ink,anchor='mm')
for i,label in enumerate(['Coffee','Brunch','Something sweet']):
 y=640+i*145;d.rounded_rectangle((595,y,825,y+115),radius=18,fill=cream);d.ellipse((610,y+22,675,y+87),fill=amber);d.text((690,y+28),label,font=font(20,True),fill=ink);d.text((690,y+60),'Made fresh today',font=font(16),fill=muted)
save(im,'02-qr-menu')
# 3
im,d=base();d.multiline_text((80,160),'Customers search\nfirst. Then they visit.',font=font(69,True),fill=ink,spacing=10);d.text((80,375),'Is your business easy to find?',font=font(42,True),fill=teal);d.rounded_rectangle((260,490,820,1160),radius=66,fill=ink);d.rounded_rectangle((280,510,800,1140),radius=48,fill=white);d.rounded_rectangle((320,565,760,640),radius=35,fill='#F2F0EA');d.text((350,602),'cafe near me',font=font(25),fill=ink,anchor='lm');d.ellipse((700,585,728,613),outline=ink,width=5);d.line((722,608,741,627),fill=ink,width=5);d.rounded_rectangle((320,680,760,1080),radius=28,fill='#E6EFE8');d.ellipse((480,745,600,865),fill=teal);d.polygon([(495,840),(585,840),(540,940)],fill=teal);d.ellipse((515,780,565,830),fill=white);d.text((540,970),'Your business',font=font(32,True),fill=ink,anchor='mm');d.text((540,1020),'Hours · Location · Contact',font=font(23),fill=muted,anchor='mm');save(im,'03-search-first')
# 4
im,d=base();d.multiline_text((80,155),'Websites for local\nbusinesses.',font=font(69,True),fill=ink,spacing=10)
for i,(name,price,pages) in enumerate([('STARTER','₹7,500','1 page'),('STANDARD','₹15,000','Up to 5 pages'),('PREMIUM','₹25,000','Up to 7 pages')]):
 x=70+i*315; bg=teal if i==1 else white; fg=white if i==1 else ink;d.rounded_rectangle((x,420,x+295,850),radius=25,fill=bg);d.text((x+147,500),name,font=font(24,True),fill=fg,anchor='mm');d.text((x+147,610),price,font=font(42,True),fill=fg,anchor='mm');d.text((x+147,700),pages,font=font(21),fill=fg,anchor='mm')
d.rounded_rectangle((95,930,985,1155),radius=32,fill=amber);d.multiline_text((540,1040),'Launch offer: 20% off\nfor the first 2 clients.',font=font(38,True),fill=ink,anchor='mm',align='center',spacing=12);save(im,'04-packages')
