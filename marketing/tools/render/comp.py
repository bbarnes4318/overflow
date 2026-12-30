# lays the sharp screen over the render, in the render's own perspective
import sys,json,numpy as np
from PIL import Image,ImageFilter,ImageChops
src,ui,out,q=sys.argv[1:5]
im=Image.open(src).convert('RGB');u=Image.open(ui).convert('RGB');c=json.load(open(src+'.json'));w,h=u.size
A=[];B=[]
for (x,y),(X,Y) in zip(c,[(0,0),(w,0),(w,h),(0,h)]):
    A+=[[x,y,1,0,0,0,-X*x,-X*y],[0,0,0,x,y,1,-Y*x,-Y*y]];B+=[X,Y]
k=np.linalg.solve(np.array(A),np.array(B))
s=2;big=(im.width*s,im.height*s);k2=[k[0]/s,k[1]/s,k[2],k[3]/s,k[4]/s,k[5],k[6]/s,k[7]/s]
r=0 if len(sys.argv)<6 else int(sys.argv[5])
m=Image.new('L',(w,h),0)
from PIL import ImageDraw;ImageDraw.Draw(m).rounded_rectangle((2,2,w-3,h-3),r,fill=255)
W=u.transform(big,Image.PERSPECTIVE,k2,Image.BICUBIC).resize(im.size,Image.LANCZOS);M=m.transform(big,Image.PERSPECTIVE,k2,Image.BICUBIC).resize(im.size,Image.LANCZOS)
a=np.asarray(W).astype(float)*.965;g=np.linspace(1,.965,im.width)[None,:,None];W=Image.fromarray((a*g).clip(0,255).astype('uint8'))
im.paste(W,(0,0),M);im.save(out,quality=int(q),method=6);print(out,im.size)
