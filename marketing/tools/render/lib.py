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
def area(l,to,sx,sy,p,col,gl=True):
    d=bpy.data.lights.new('a','AREA');d.shape='RECTANGLE';d.size=sx;d.size_y=sy;d.energy=p;d.color=srgb(col)[:3];o=bpy.data.objects.new('a',d);sc.collection.objects.link(o);o.visible_camera=False;o.visible_glossy=gl;o.location=l;o.rotation_euler=(Vector(to)-Vector(l)).to_track_quat('-Z','Y').to_euler();return o

def world(c,p):
    wd=bpy.data.worlds.new('w');sc.world=wd;wd.use_nodes=True;b=wd.node_tree.nodes['Background'];b.inputs[0].default_value=srgb(c);b.inputs[1].default_value=p
def cam(l,to,lens,sx=0,sy=0):
    cd=bpy.data.cameras.new('c');c=bpy.data.objects.new('c',cd);sc.collection.objects.link(c);sc.camera=c;cd.lens=lens;c.location=l;c.rotation_euler=(Vector(to)-Vector(l)).to_track_quat('-Z','Y').to_euler();cd.shift_x=sx;cd.shift_y=sy;return c
def corners(q,w,h,c):
    bpy.context.view_layer.update();co=[]
    for x,z in((-w/2,h/2),(w/2,h/2),(w/2,-h/2),(-w/2,-h/2)):
        v=wcv(sc,c,q.matrix_world@Vector((x,z,0)));co.append((v.x*W,(1-v.y)*H))
    json.dump(co,open(out+'.json','w'))
def go():
    sc.render.filepath=out;bpy.ops.render.render(write_still=True)
def tube(n,pts,r,mt,cyc=False):
    cu=bpy.data.curves.new(n,'CURVE');cu.dimensions='3D';cu.bevel_depth=r;cu.bevel_resolution=8;cu.use_fill_caps=True;cu.resolution_u=24
    sp=cu.splines.new('BEZIER');sp.bezier_points.add(len(pts)-1)
    for p,q in zip(sp.bezier_points,pts):p.co=q;p.handle_left_type=p.handle_right_type='AUTO'
    o=bpy.data.objects.new(n,cu);sc.collection.objects.link(o);cu.materials.append(mt);return o

def cyc(mt,y0=3.0,r=4.0,x=40):
    pts=[(-12,0),(y0,0)]+[(y0+r*math.sin(math.radians(a)),r-r*math.cos(math.radians(a))) for a in range(3,91,3)]+[(y0+r,20)]
    v=[];f=[]
    for y,z in pts:v+=[(-x,y,z),(x,y,z)]
    for i in range(len(pts)-1):f.append((2*i,2*i+1,2*i+3,2*i+2))
    m=bpy.data.meshes.new('c');m.from_pydata(v,[],f);o=bpy.data.objects.new('c',m);sc.collection.objects.link(o);m.materials.append(mt);[setattr(p,'use_smooth',True) for p in m.polygons]
