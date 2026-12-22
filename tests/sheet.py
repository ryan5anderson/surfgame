"""python tests/sheet.py out.png cols a.png b.png ...  -> contact sheet"""
import sys, subprocess
from PIL import Image
o,c,fs=sys.argv[1],int(sys.argv[2]),sys.argv[3:]
im=[Image.open(f).convert('RGB') for f in fs]; w=1600//c; h=int(im[0].height*w/im[0].width)
S=Image.new('RGB',(w*c,h*-(-len(im)//c)))
for i,m in enumerate(im): S.paste(m.resize((w,h),Image.LANCZOS),(i%c*w,i//c*h))
S.save(o)
