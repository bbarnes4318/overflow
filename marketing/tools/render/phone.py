import os;HERE=os.path.dirname(os.path.abspath(__file__));exec(open(HERE+'/lib.py').read())
world('#1B1024',1.0)
st=mat('st','#2A1839',.3);wl=mat('wl','#38224A',.8);alu=mat('alu','#6d6673',.25,1);blk=mat('blk','#0a070d',.2);gold=mat('gold','#C99A45',.24,1);pl=mat('pl','#3B2352',.42)
box('floor',(30,14,.1),(0,1,-.05),st,0);box('wall',(30,.1,14),(0,4,6),wl,0)
box('p',(2.4,1.7,.22),(0,.5,.11),pl,.02);box('ed',(2.4,.012,.012),(0,-.352,.222),gold,0)
E=bpy.data.objects.new('E',None);sc.collection.objects.link(E);w,h=1.2,2.597
s=rrect('sh',w+.11,h+.11,.2,alu,.1);s.location=(0,.052,0);b=rrect('bz',w+.085,h+.085,.19,blk,.012);b.location=(0,-.004,0)
q=screen('scr',w,h,HERE+'/screens/phone.png',1.0);q.location=(0,-.0105,0)
for o in(s,b,q):o.parent=E
E.location=(0,.45,.22+h/2+.06);E.rotation_euler=(math.radians(-4),0,math.radians(17))
area((.4,1.3,2.6),(.2,3,2.4),4.5,3,190,'#b27ac4',False);area((-3,-3,4),(0,.4,1.4),2.5,3,260,'#e2bff0');area((3,1.2,2.4),(0,.5,1.6),.5,3,150,'#ffd08a',False);area((0,-1,5),(0,.5,1),3,1.2,130,'#f3dcf5')
c=cam((0,-7,1.62),(0,.4,1.52),58) if len(sys.argv)<6 else cam((-1.35,-7.2,1.62),(-1.35,.4,1.5),50);corners(q,w,h,c);go()
