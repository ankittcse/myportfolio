import bpy as b, math as m, sys
from mathutils import Vector
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES'
s.cycles.samples=30
s.cycles.use_denoising=False
s.render.film_transparent=True
s.world=b.data.worlds.new('studio')
s.world.color=(.17,.21,.35)
s.render.resolution_x=s.render.resolution_y=900
s.render.resolution_percentage=100
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'
def material(name,col,metal=.5,rough=.25,em=0):
 a=b.data.materials.new(name);a.use_nodes=True
 p=a.node_tree.nodes['Principled BSDF'].inputs
 p['Base Color'].default_value=(*col,1)
 p['Metallic'].default_value=metal;p['Roughness'].default_value=rough
 p['Emission Color'].default_value=(*col,1);p['Emission Strength'].default_value=em
 return a
blue=material('ceramic',(.015,.083,.68),.55,.18)
rim=material('chrome',(.27,.42,.68),.93,.15)
dark=material('metal',(.029,.052,.108),.82,.22)
black=material('vent',(.003,.005,.016),.36,.3)
ice=material('ice',(.67,.89,1),.3,.22,.28)
glow=material('led',(.01,.38,1),.1,.18,5)
strip=material('sapphire',(.003,.07,1),.3,.17,2)
def bevel(ob,r):
 mod=ob.modifiers.new('bevel','BEVEL');mod.width=r;mod.segments=6
 ob.modifiers.new('weighted','WEIGHTED_NORMAL')
def block(x,y,z,w,d,h,r,a):
 b.ops.mesh.primitive_cube_add(location=(x,y,z))
 ob=b.context.object;ob.dimensions=(w,d,h);b.ops.object.transform_apply(location=False,rotation=False,scale=True)
 bevel(ob,r);ob.data.materials.append(a);return ob
def aim(ob,target):
 ob.rotation_euler=(Vector(target)-ob.location).to_track_quat('-Z','Y').to_euler()
def lamp(pos,color,energy,size,target=(0,0,1)):
 b.ops.object.light_add(type='AREA',location=pos)
 ob=b.context.object;aim(ob,target);ob.data.energy=energy;ob.data.color=color;ob.data.shape='DISK';ob.data.size=size
lamp((-4,-4,7),(.78,.92,1),650,4)
lamp((5,3,4),(.17,.43,1),980,3)
lamp((-3,4,2),(.05,.22,1),750,2)
lamp((3,-4,1),(.45,.6,1),135,3)
b.ops.object.camera_add(location=(6.4,-8.5,7.2))
s.camera=b.context.object;s.camera.data.type='ORTHO';s.camera.data.ortho_scale=5.15
aim(s.camera,(0,0,1.34))
for i in range(3):
 z=.12+i*.61
 block(0,0,z,3.14,3.14,.38,.145,dark if i!=2 else blue)
 block(0,0,z+.156,3.06,3.06,.1,.046,rim if i!=2 else glow)
 block(0,0,z+.18,3.01,3.01,.096,.047,blue if i==2 else dark)
 block(0,0,z-.165,2.98,2.98,.085,.04,strip)
 for j in range(3):
  block(-1.17+j*.19,-1.57,z,.104,.035,.058,.016,glow)
 for j in range(14):
  block(.26+j*.071,-1.57,z,.03,.021,.13,.01,black)
 for j in range(2):
  block(1.57,-1+j*1.3,z,.015,.84,.046,.006,glow if j==0 else black)
 if i<2:
  block(0,0,z+.29,2.62,2.62,.23,.08,strip)
  block(0,0,z+.302,2.68,2.68,.052,.024,glow)
def cloud():
 c=b.data.curves.new('cloud','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=.175;c.bevel_depth=.072;c.bevel_resolution=6;c.resolution_u=20
 spline=c.splines.new('BEZIER')
 pts=[(-.77,0),(-1.2,.44),(-.78,.91),(-.11,1.55),(.61,1.04),(1.19,.52),(.68,0)]
 spline.bezier_points.add(len(pts)-1)
 for p,(x,y) in zip(spline.bezier_points,pts):
  p.co=(x,y,0);p.handle_left_type=p.handle_right_type='AUTO'
 for j,a,d in [(0,(.44,0),(-.24,0)),(2,(-.25,0),(.02,.35)),(4,(-.1,.36),(.34,0)),(6,(.29,0),(-.32,0))]:
  p=spline.bezier_points[j];p.handle_left_type=p.handle_right_type='FREE'
  p.handle_left=p.co+Vector((*a,0));p.handle_right=p.co+Vector((*d,0))
 spline.use_cyclic_u=True
 o=b.data.objects.new('cloud',c);s.collection.objects.link(o);o.location=(0,0,1.89);o.rotation_euler=(m.radians(78),0,.24);o.data.materials.append(ice)
cloud()
lamp((0,-.4,1.61),(.01,.24,1),36,1.3,(0,0,2.8))
s.render.filepath='/tmp/cloud-render.png'
b.ops.render.render(write_still=True)
def clear():
 for obj in list(s.objects):
  if obj.type not in ['LIGHT','CAMERA']:b.data.objects.remove(obj,do_unlink=True)
clear()
s.camera.location=(4,-9,5)
aim(s.camera,(0,0,0))
s.camera.data.ortho_scale=4.8
s.render.resolution_x=s.render.resolution_y=320
s.cycles.samples=18
def save(name):
 s.render.filepath='/tmp/'+name+'.png'
 b.ops.render.render(write_still=True);clear()
def cyl(z,r,h,a):
 b.ops.mesh.primitive_cylinder_add(vertices=80,radius=r,depth=h,location=(0,0,z))
 o=b.context.object;o.data.materials.append(a);bevel(o,.065);return o
def text(t,x,y,z,size,a):
 b.ops.object.text_add(location=(x,y,z),rotation=(m.pi/2,0,0))
 c=b.context.object.data;c.body=t;c.align_x='CENTER';c.align_y='CENTER';c.extrude=.032;c.bevel_depth=.018;c.size=size;c.materials.append(a)
for i in range(3):
 cyl(i*.84-.85,1.43,.78,blue if i==2 else dark);cyl(i*.84-1.24,1.39,.1,glow)
 for j in [-1,0,1]:block(j*.26,-1.426,i*.84-.83,.13,.07,.1,.027,glow)
save('database')
for i in range(3):
 block(0,0,(i-1)*.79,3,2,.66,.15,blue if i==2 else dark)
 block(.52,-1.01,(i-1)*.79,1.24,.024,.12,.008,glow)
 for j in range(3):block(-1.19+.21*j,-1.01,(i-1)*.79,.115,.03,.115,.012,ice)
save('server')
for i in range(3):block(0,0,(i-1)*.78,3,3,.32,.15,[dark,ice,blue][i])
save('layers')
for title,t in [('code','</>'),('branch','git')]:
 block(0,0,0,3.45,.84,2.86,.38,blue)
 block(0,-.407,0,3.05,.14,2.46,.06,dark)
 text(t,0,-.49,0,1.27,ice)
 save(title)
block(0,0,0,3.62,.47,2.85,.2,blue)
block(0,-.23,-.22,3.29,.09,2.05,.04,ice)
for j in range(3):block(-1.31+j*.28,-.25,1.06,.14,.05,.14,.02,ice)
block(-.92,-.32,-.23,.99,.23,1.57,.1,blue)
for i in range(3):block(.6,-.34,.31-i*.48,1.54,.17,.23,.076,rim if i==0 else blue)
save('browser')
cloud()
o=b.data.objects.get('cloud');o.location.z=-.32
block(0,0,-.72,3.2,2.6,.51,.22,blue)
block(0,0,-1.07,2.9,2.3,.14,.06,glow)
save('sky')
gold=material('gold',(1,.47,.054),.72,.21)
cyl(-1.22,1,.44,dark);cyl(-.94,.8,.19,gold);cyl(-.58,.27,.79,gold)
b.ops.mesh.primitive_cone_add(vertices=72,radius1=.38,radius2=1,depth=1.56,location=(0,0,.55))
cup=b.context.object;cup.data.materials.append(gold);bevel(cup,.12)
cyl(1.33,1.04,.14,gold)
for side in [-1,1]:
 b.ops.mesh.primitive_torus_add(major_radius=.56,minor_radius=.114,location=(side*.94,0,.52),rotation=(m.pi/2,0,0));b.context.object.data.materials.append(gold)
save('trophy')
block(0,0,-.27,3.61,.57,2.19,.2,blue)
block(0,-.31,-.27,3.32,.16,1.89,.07,dark)
for i in [-1,1]:block(.788*i,-.42,.18,1.89,.13,.145,.06,ice).rotation_euler.y=-i*.56
block(0,0,1.14,2.98,.11,1.22,.05,ice)
for i in range(2):block(-.2*i,-.075,1.45-i*.32,2.18-.4*i,.035,.115,.014,blue)
save('mail')
