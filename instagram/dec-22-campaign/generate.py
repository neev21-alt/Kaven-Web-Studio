from PIL import Image,ImageDraw,ImageFont
import os
O='instagram/dec-22-campaign';os.makedirs(O,exist_ok=True)
cream='#F7F4EE';ink='#17212B';teal='#1F7A70';amber='#F4B942';white='#FFFFFF';muted='#53616C';pale='#E3ECE5';border='#D8DDD6'
reg='C:/Windows/Fonts/arial.ttf';bold='C:/Windows/Fonts/arialbd.ttf'
def F(n,b=False):return ImageFont.truetype(bold if b else reg,n)
def base(label=''):
 im=Image.new('RGB',(1080,1350),cream);d=ImageDraw.Draw(im);d.ellipse((930,45,1100,215),fill=amber);d.ellipse((-85,1150,100,1335),fill=pale);d.text((78,70),'KAVEN WEB STUDIO',font=F(26,True),fill=teal)
 if label:d.text((80,128),label.upper(),font=F(19,True),fill=muted)
 d.rounded_rectangle((78,1245,1002,1249),radius=2,fill=teal);d.text((540,1293),'@kaven.web.studio_',font=F(28,True),fill=ink,anchor='mm');return im,d
def card(d,box,fill=white,outline=border):d.rounded_rectangle(box,radius=30,fill=fill,outline=outline,width=2)
# carousel 5 slides
heads=['3 mistakes cafe\nwebsites make.','1. The menu is\na PDF.','2. No WhatsApp\nbutton.','3. Timings and location\nare hard to find.','Want a free homepage\nmockup? DM MOCKUP.']
subs=['','Slow to open and tiny on a phone.','Customers want to order in one tap.','People give up in seconds.','']
for i in range(5):
 im,d=base('CAFE WEBSITE TIPS');d.text((1000,76),f'{i+1}/5',font=F(22,True),fill=ink,anchor='ra')
 if i==0:
  card(d,(78,205,1002,1080),pale,pale);d.text((132,330),'3',font=F(205,True),fill=teal);d.multiline_text((132,555),heads[i],font=F(74,True),fill=ink,spacing=12);d.rounded_rectangle((730,625,900,900),radius=32,fill=white);d.text((815,670),'MENU',font=F(24,True),fill=teal,anchor='mm')
  for j,s in enumerate(['Coffee','Brunch','Bakes']):
   y=720+j*55;d.rounded_rectangle((750,y,880,y+42),radius=10,fill=cream);d.text((765,y+8),s,font=F(17,True),fill=ink)
 else:
  card(d,(78,205,1002,1080),white);d.rounded_rectangle((135,280,280,425),radius=35,fill=pale)
  if i==1:
   d.rounded_rectangle((180,305,235,395),radius=5,outline=teal,width=7);d.line((190,330,225,330),fill=ink,width=5);d.line((190,347,225,347),fill=ink,width=5);d.line((190,364,217,364),fill=ink,width=5)
  elif i==2:
   d.rounded_rectangle((160,320,255,380),radius=27,fill=teal);d.polygon([(175,375),(190,408),(211,380)],fill=teal);d.text((207,350),'↗',font=F(35,True),fill=white,anchor='mm')
  elif i==3:
   d.ellipse((175,300,242,367),fill=teal);d.ellipse((195,320,222,347),fill=white);d.polygon([(180,355),(237,355),(208,410)],fill=teal)
  else:
   d.rounded_rectangle((150,320,265,385),radius=22,fill=teal);d.text((207,350),'DM',font=F(28,True),fill=white,anchor='mm')
  d.multiline_text((135,505),heads[i],font=F(59 if i!=3 else 53,True),fill=ink,spacing=12)
  if subs[i]:d.multiline_text((135,760),subs[i],font=F(36),fill=muted,spacing=12)
  if i==4:d.rounded_rectangle((135,815,650,900),radius=24,fill=teal);d.text((392,857),'DM MOCKUP',font=F(30,True),fill=white,anchor='mm')
 im.save(f'{O}/01-mistakes-{i+1}.png',optimize=True)
# FAQ single
im,d=base('PRICING FAQ');d.multiline_text((78,180),'How much?\nHow long?',font=F(78,True),fill=ink,spacing=8)
for i,(n,p,t) in enumerate([('STARTER','from ₹7,500','3 to 5 days'),('STANDARD','from ₹15,000','7 to 10 days'),('PREMIUM','from ₹25,000','10 to 14 days')]):
 y=500+i*175;bg=teal if i==1 else white;fg=white if i==1 else ink;card(d,(78,y,1002,y+142),bg,teal if i==1 else border);d.text((112,y+28),n,font=F(24,True),fill=amber if i==1 else teal);d.text((112,y+75),p+' · '+t,font=F(32,True),fill=fg)
card(d,(78,1060,1002,1180),pale,pale);d.multiline_text((112,1080),'Free mockup first. 50% to start,\n50% before launch.',font=F(28,True),fill=ink,spacing=7);im.save(f'{O}/02-faq.png',optimize=True)
# bundles
im,d=base('BUNDLES');d.text((78,175),'Popular combos.',font=F(76,True),fill=ink)
rows=[('DIGITAL MENU','QR menu + Google profile +\nWhatsApp setup.','₹4,500'),('CAFE STARTER','Starter website + QR menu +\nGoogle profile.','₹9,900'),('LOCAL LAUNCH','Standard website + QR menu + Google profile +\nWhatsApp setup + 5 social graphics.','₹18,000')]
for i,(n,desc,price) in enumerate(rows):
 y=320+i*252;bg=teal if i==1 else white;fg=white if i==1 else ink;card(d,(78,y,1002,y+225),bg,teal if i==1 else border);d.text((112,y+24),n,font=F(23,True),fill=amber if i==1 else teal);d.multiline_text((112,y+65),desc,font=F(24),fill=fg,spacing=8);d.text((960,y+176),price,font=F(32,True),fill=fg,anchor='ra')
card(d,(78,1085,1002,1190),pale,pale);d.multiline_text((108,1100),'Bundle prices are not combined with\nthe launch discount.',font=F(22,True),fill=ink,spacing=4);im.save(f'{O}/03-bundles.png',optimize=True)
# new year
im,d=base('NEW YEAR, NEW WEBSITE');d.multiline_text((78,180),'Start the new year\nwith a website.',font=F(70,True),fill=ink,spacing=10);d.text((78,380),'Free homepage mockup in 48 hours.',font=F(37,True),fill=teal);d.rounded_rectangle((280,500,800,1180),radius=68,fill=ink);d.rounded_rectangle((300,520,780,1160),radius=50,fill=white);d.ellipse((340,560,380,600),fill=amber);d.text((400,562),'BLOOM & BREW',font=F(25,True),fill=ink);d.rounded_rectangle((330,630,750,855),radius=24,fill=pale);d.text((540,690),'Fresh coffee,',font=F(31,True),fill=ink,anchor='mm');d.text((540,738),'warm bakes, good days.',font=F(26),fill=ink,anchor='mm');d.rounded_rectangle((360,880,720,948),radius=20,fill=amber);d.text((540,914),'Explore the menu',font=F(24,True),fill=ink,anchor='mm');d.rounded_rectangle((345,990,735,1065),radius=24,fill=teal);d.text((540,1028),'WhatsApp us',font=F(25,True),fill=white,anchor='mm');d.text((540,1100),'Hours · Location · Menu',font=F(20),fill=muted,anchor='mm');im.save(f'{O}/04-new-year.png',optimize=True)
