import sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont
import os
B=os.path.join(os.path.dirname(os.path.abspath(__file__)), '..') + '/'
O=B+'canva/'
BG=(233,225,214)
try: F=ImageFont.truetype('/usr/share/fonts/truetype/inter/Inter-Medium.ttf',40)
except Exception:
    import glob; fs=[f for f in glob.glob('/usr/share/fonts/**/*nter*',recursive=True) if f.endswith(('.ttf','.otf'))]; print(fs[:5]); F=ImageFont.truetype(fs[0],40)
def shadowed(canvas, im, x, y, r=0, blur=28, off=18, alpha=90):
    sh=Image.new('RGBA',(im.width+160,im.height+160),(0,0,0,0))
    mask=im.split()[3] if im.mode=='RGBA' else Image.new('L',im.size,255)
    if r:
        m=Image.new('L',im.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,im.width-1,im.height-1),r,fill=255); mask=m
    s=Image.new('RGBA',im.size,(60,40,25,alpha)); s.putalpha(mask.point(lambda v:v*alpha//255))
    sh.paste(s,(80,80+off),s); sh=sh.filter(ImageFilter.GaussianBlur(blur))
    canvas.alpha_composite(sh,(x-80,y-80))
    im=im.convert('RGBA')
    if r: im.putalpha(mask)
    canvas.alpha_composite(im,(x,y))
def fit_h(im,h): return im.resize((round(im.width*h/im.height),h),Image.LANCZOS)
def label(c,text,cx,y):
    d=ImageDraw.Draw(c); w=d.textlength(text,font=F); d.text((cx-w/2,y),text,font=F,fill=(95,80,66))
# slide 5: one phone per platform, frame 450x468 -> 900x936
for name,src in [('t-tiktok','mockups/tiktok-feed.png'),('t-instagram-feed','mockups/instagram-feed.png'),('t-instagram-stories','mockups/instagram-story.png'),('t-pinterest','mockups/pinterest-pin-page.png')]:
    c=Image.new('RGBA',(900,936),BG+(255,)); ph=fit_h(Image.open(B+src).convert('RGBA'),860)
    shadowed(c,ph,(900-ph.width)//2,38); c.convert('RGB').save(O+name+'.png')
# slide 7 banner image 883x356 -> 1766x712, clean creator photo band
im=Image.open(B+'source/img/cover-clean.jpg'); w=im.width; h=round(w*356/883); top=int(sys.argv[1]) if len(sys.argv)>1 else 300
im.crop((0,top,w,top+h)).resize((1766,712),Image.LANCZOS).save(O+'identity-photo.png')
# slide 8 top: slides 1-4, frame 450x405 -> 900x810
for k in range(1,5):
    c=Image.new('RGBA',(900,810),BG+(255,)); s=fit_h(Image.open(B+f'carousel/slide-{k}.png').convert('RGBA'),690)
    shadowed(c,s,(900-s.width)//2,30,r=14); label(c,['cover · hook','tips 1–2','tips 3–4 · Kindle','tip 5 · OLA20'][k-1],450,742); c.convert('RGB').save(O+f'photo-slide-{k}.png')
# slide 8 bottom-left: stories + lock screen, frame 915x332 -> 1830x664
c=Image.new('RGBA',(1830,664),BG+(255,)); items=[('instagram/story-1.png','story 1 · poll'),('instagram/story-2.png','story 2 · Kindle tip'),('instagram/story-3.png','story 3 · code'),('instagram/lock-screen-freebie.png','“READ” freebie')]
ims=[fit_h(Image.open(B+p).convert('RGBA'),540) for p,_ in items]; gap=(1830-sum(i.width for i in ims))//5; x=gap
for i,(p,l) in zip(ims,items): shadowed(c,i,x,24,r=16,blur=18,off=10); label(c,l,x+i.width//2,586); x+=i.width+gap
c.convert('RGB').save(O+'photo-stories.png')
# slide 8 bottom-right: raw creator photos
c=Image.new('RGBA',(1830,664),BG+(255,)); items=[('source/img/cover-clean.jpg','original photo'),('source/img/kindle-crop.jpg','Kindle detail'),('source/img/bg-blur.jpg','blurred background'),('mockups/pinterest-pin.png','pin in the app')]
ims=[fit_h(Image.open(B+p).convert('RGBA'),540) for p,_ in items]; gap=(1830-sum(i.width for i in ims))//5; x=gap
for i,(p,l) in zip(ims,items): shadowed(c,i,x,24,r=16,blur=18,off=10); label(c,l,x+i.width//2,586); x+=i.width+gap
c.convert('RGB').save(O+'photo-raw.png')
