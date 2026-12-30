import os;HERE=os.path.dirname(os.path.abspath(__file__));exec(open(HERE+'/lib.py').read())
world('#F6EEE9',.75)
por=mat('por','#F6EFEB',.6);alu=mat('alu','#4b4155',.3,1);blk=mat('blk','#0b080e',.25);key=mat('key','#1c1623',.5);plum=mat('plum','#5B2E8C',.4);gold=mat('gold','#C99A45',.24,1);soft=mat('soft','#1d1526',.75)
cyc(por);sc.view_settings.exposure=.55
# deck
D=2.1;w,h=3.04,1.9
top=mat('slab','#E4D8E6',.5);box('slab',(4.6,3.1,.12),(1.55,.1,.06),top,.03)
R=bpy.data.objects.new('R',None);sc.collection.objects.link(R)
P=[]
P.append(box('base',(3.2,D,.055),(0,-D/2,.03),alu,.025))
P.append(box('kb',(2.8,.98,.004),(0,-.72,.058),blk,.0))
for r in range(5):
    n=14;kw=2.76/n
    for i in range(n):
        if r==4 and 4<=i<=8:continue
        P.append(box('k',(kw-.03,.165,.018),(-1.38+kw*(i+.5),-.33-.192*r,.066),key,.006,2))
P.append(box('sp',(kw*5-.03,.165,.018),(-1.38+kw*6.5,-.33-.192*4,.066),key,.006,2))
P.append(box('tp',(1.15,.68,.003),(0,-1.67,.0575),mat('tp','#564b61',.22,1),0))
L=bpy.data.objects.new('L',None);sc.collection.objects.link(L);L.location=(0,.0,.06);L.rotation_euler=(math.radians(-17),0,0);L.parent=R
b=rrect('lz',3.2,2.06,.08,blk,.02);b.location=(0,0,1.03);sh=rrect('ls',3.22,2.08,.09,alu,.03);sh.location=(0,.022,1.03)
q=screen('scr',w,h,HERE+'/screens/agent.png',1.25);q.location=(0,-.0115,1.055)
for o in(b,sh,q):o.parent=L
for o in P:o.parent=R
R.location=(1.45,.95,.12);R.rotation_euler=(0,0,math.radians(-14))
# headset lying against the slab, front right
X=bpy.data.objects.new('X',None);sc.collection.objects.link(X)
def arc(r,a0,a1,n,y=0):return [(r*math.cos(math.radians(a0+(a1-a0)*i/n)),y,r*math.sin(math.radians(a0+(a1-a0)*i/n))) for i in range(n+1)]
hs=[tube('band',arc(.56,-6,186,12),.028,soft),tube('band2',arc(.60,18,162,10),.018,gold)]
for s in(-1,1):
    for rad,dp,x,m in((.215,.10,.50,soft),(.17,.05,.585,plum),(.10,.012,.614,gold)):
        bpy.ops.mesh.primitive_cylinder_add(radius=rad,depth=dp,vertices=96,location=(s*x,0,-.1),rotation=(0,math.pi/2,0));o=bpy.context.object;bv=o.modifiers.new('b','BEVEL');bv.width=min(.03,dp*.45);bv.segments=6;bv.limit_method='ANGLE'
        for p in o.data.polygons:p.use_smooth=True
        o.data.materials.append(m);hs.append(o)
hs.append(tube('boom',[(-.56,-.05,-.14),(-.56,-.34,-.24),(-.42,-.56,-.29)],.013,soft))
bpy.ops.mesh.primitive_uv_sphere_add(radius=.045,location=(-.40,-.58,-.295),segments=48,ring_count=24);o=bpy.context.object;o.scale=(1.5,1,1);[setattr(p,'use_smooth',True) for p in o.data.polygons];o.data.materials.append(soft);hs.append(o)
for o in hs:o.parent=X
X.location=(-1.42,-1.2,.235);X.rotation_euler=(math.radians(-80),0,math.radians(30))
area((-4,-2.5,5),(1,.2,.5),3,3,420,'#fff3e6');area((5,-1.5,4),(1.3,.3,.8),2,3,170,'#ecdcff');area((1,3.5,4.5),(1.3,.4,.6),5,1.5,190,'#ffffff')
if len(sys.argv)>5: c=cam((1.0,-7.4,2.7),(1.2,.3,.92),float(sys.argv[5]))
else: c=cam((.35,-8.5,2.9),(-.05,.3,.86),50)
corners(q,w,h,c);go()
