import os;HERE=os.path.dirname(os.path.abspath(__file__))
import bpy,math,sys,json
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view as wcv
W,H,S=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]);out=sys.argv[4]
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=S;sc.cycles.use_denoising=True;sc.cycles.max_bounces=6
sc.render.resolution_x=W;sc.render.resolution_y=H;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast'
def srgb(h):
    c=[int(h[i:i+2],16)/255 for i in(1,3,5)];return [x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in c]+[1]
def mat(n,col,r=.4,m=0,em=None,es=0,coat=0):
    k=bpy.data.materials.new(n);k.use_nodes=True;b=k.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=srgb(col);b.inputs['Roughness'].default_value=r;b.inputs['Metallic'].default_value=m;b.inputs['Coat Weight'].default_value=coat
    if em:b.inputs['Emission Color'].default_value=srgb(em);b.inputs['Emission Strength'].default_value=es
    return k
def box(n,s,l,mt,bev=.01,seg=6,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=l,rotation=rot);o=bpy.context.object;o.name=n;o.scale=s;bpy.ops.object.transform_apply(location=False,rotation=False)
    if bev:
        b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=seg;b.limit_method='ANGLE'
    o.data.materials.append(mt);[setattr(p,'use_smooth',True) for p in o.data.polygons];return o
def rrect(n,w,h,r,mt,d=.004):
    # rounded plate in XZ, facing -Y
    cu=bpy.data.curves.new(n,'CURVE');cu.dimensions='2D';cu.fill_mode='BOTH';cu.extrude=d/2
    sp=cu.splines.new('POLY');pts=[]
    for cx,cy,a in((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for i in range(17):t=math.radians(a+90*i/16);pts.append((cx+r*math.cos(t),cy+r*math.sin(t)))
    sp.points.add(len(pts)-1)
    for p,q in zip(sp.points,pts):p.co=(*q,0,1)
    sp.use_cyclic_u=True;o=bpy.data.objects.new(n,cu);sc.collection.objects.link(o);cu.materials.append(mt);o.rotation_euler=(math.pi/2,0,0);return o
def screen(n,w,h,img,es):
    bpy.ops.mesh.primitive_plane_add(size=1);o=bpy.context.object;o.name=n;o.scale=(w,h,1);bpy.ops.object.transform_apply();o.rotation_euler=(math.pi/2,0,0)
    k=bpy.data.materials.new(n);k.use_nodes=True;nt=k.node_tree;nt.nodes.clear();e=nt.nodes.new('ShaderNodeEmission');t=nt.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(img);o2=nt.nodes.new('ShaderNodeOutputMaterial')
    e.inputs[1].default_value=es;nt.links.new(t.outputs[0],e.inputs[0]);nt.links.new(e.outputs[0],o2.inputs[0]);o.data.materials.append(k);return o
def area(l,to,sx,sy,p,col):
    d=bpy.data.lights.new('a','AREA');d.shape='RECTANGLE';d.size=sx;d.size_y=sy;d.energy=p;d.color=srgb(col)[:3];o=bpy.data.objects.new('a',d);sc.collection.objects.link(o);o.location=l;o.rotation_euler=(Vector(to)-Vector(l)).to_track_quat('-Z','Y').to_euler();return o
wd=bpy.data.worlds.new('w');sc.world=wd;wd.use_nodes=True;wd.node_tree.nodes['Background'].inputs[0].default_value=srgb('#1B1024');wd.node_tree.nodes['Background'].inputs[1].default_value=1.1
stage=mat('stage','#2A1839',.34);wall=mat('wall','#38224A',.75);alu=mat('alu','#6d6673',.28,1);blk=mat('blk','#0a070d',.2);gold=mat('gold','#C99A45',.24,1);plinth=mat('pl','#3B2352',.42)
box('floor',(30,14,.1),(0,1,-.05),stage,0)
box('wall',(30,.1,12),(0,3.2,5),wall,0)
# stage steps
box('p1',(6.4,2.3,.16),(2.4,.55,.08),plinth,.02);box('p2',(4.3,1.5,.16),(2.1,.6,.24),plinth,.02)
box('edge',(4.3,.012,.012),(2.1,-.152,.323),gold,0)
# monitor
e=bpy.data.objects.new('mon',None);sc.collection.objects.link(e)
w,h=2.98,1.676
b=rrect('bz',w+.07,h+.07,.06,blk,.03);s=rrect('sh',w+.09,h+.09,.07,alu,.05);s.location=(0,.028,0)
q=screen('scr',w,h,HERE+'/screens/hero.png',1.0);q.location=(0,-.0165,0)
for o in(b,s,q):o.parent=e
neck=box('neck',(.42,.05,.9),(0,.12,-.95),alu,.012);neck.parent=e
e.location=(1.86,.45,1.43);e.rotation_euler=(0,0,math.radians(-9))
box('foot',(1.05,.62,.03),(1.89,.6,.335),alu,.012,rot=(0,0,math.radians(-9)))
area((2.2,2.6,2.1),(2.2,3.2,2.0),7,3.4,120,'#b27ac4')
area((-3.5,-3,4.5),(1.5,.4,1),3,3,420,'#e2bff0')
area((6.6,1.6,3.2),(3.2,.3,1.2),.7,3,300,'#ffd08a')
area((2.5,-1,5.5),(2.4,.5,.3),4,1.4,300,'#f3dcf5')
cd=bpy.data.cameras.new('c');c=bpy.data.objects.new('c',cd);sc.collection.objects.link(c);sc.camera=c;cd.lens=50
c.location=(.55,-7.9,1.42);c.rotation_euler=(math.radians(90),0,0);cd.shift_y=-.012
if len(sys.argv)>5:c.location=(1.9,-7.9,1.3);cd.lens=float(sys.argv[5]);cd.shift_y=.0
bpy.context.view_layer.update()
co=[]
for x,z in((-w/2,h/2),(w/2,h/2),(w/2,-h/2),(-w/2,-h/2)):
    v=wcv(sc,c,e.matrix_world@Vector((x,-.017,z)));co.append((v.x*W,(1-v.y)*H))
json.dump(co,open(out+'.json','w'));print(co)
sc.render.filepath=out;bpy.ops.render.render(write_still=True)
