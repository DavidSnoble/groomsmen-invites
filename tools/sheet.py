import sys,glob
from PIL import Image
pre=sys.argv[1];cols=int(sys.argv[2]) if len(sys.argv)>2 else 5
fs=sorted(f for f in glob.glob(pre+'_t*.png'))
w,h=260,563
ims=[Image.open(f).resize((w,h)) for f in fs]
rows=(len(ims)+cols-1)//cols
sheet=Image.new('RGB',(w*cols,h*rows),'white')
for i,im in enumerate(ims): sheet.paste(im,((i%cols)*w,(i//cols)*h))
sheet.save(pre+'_sheet.png')
