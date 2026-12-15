from PIL import Image, ImageDraw, ImageFont
import glob
ns=[('1-envelope','1  Wax seal envelope'),('2-ribbon','2  Linen ribbon'),('3-cinema','3  Title card'),('4-ticket','4  Ticket stub')]
fp=glob.glob('/usr/share/fonts/truetype/sand-box/google/Cormorant Garamond/CormorantGaramond-VariableFont_wght.ttf')[0]
font=ImageFont.truetype(fp,44)
w,h=390,844;pad=40;cap=90
S=Image.new('RGB',(pad+len(ns)*(w+pad),pad+h+cap+pad//2),(236,230,218))
d=ImageDraw.Draw(S)
for i,(n,t) in enumerate(ns):
    im=Image.open(f'/workspace/groomsmen-invites/previews/{n}_opened.png').convert('RGB').resize((w,h),Image.LANCZOS)
    x=pad+i*(w+pad)
    # shadow
    sh=Image.new('RGB',(w+24,h+24),(236,230,218));
    S.paste(im,(x,pad))
    d.rectangle([x-1,pad-1,x+w,pad+h],outline=(190,180,160))
    d.text((x,pad+h+22),t,font=font,fill=(60,48,36))
S.save('/workspace/groomsmen-invites/previews/contact-sheet.png');print(S.size)
