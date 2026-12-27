from pathlib import Path
exec(Path(__file__).with_name('render.py').read_text().split('for i in range(3):')[0])
s.camera.location=(5.4,-9,9.9)
aim(s.camera,(0,0,1))
s.camera.data.ortho_scale=5.55
s.cycles.samples=32
s.render.resolution_x=s.render.resolution_y=960
glass=material('Sapphire',(.023,.18,.93),.24,.12,.16)
p=glass.node_tree.nodes['Principled BSDF'].inputs
p['Transmission Weight'].default_value=.50
p['Coat Weight'].default_value=.6
silver=material('Pearl',(.91,.96,1),.26,.22,.56)
obs=material('Obsidian',(.012,.028,.062),.75,.24)
for i,z in enumerate([.02,.62,1.29]):
 w=3.46-.14*i
 block(0,0,z,w,w,.36,.175,glass if i==2 else obs)
 block(0,0,z-.105,w-.018,w-.018,.055,.026,glow if i==2 else rim)
 block(0,0,z+.156,w-.125,w-.125,.072,.034,glass if i==2 else rim)
 block(0,0,z+.192,w-.25,w-.25,.042,.019,blue if i==2 else dark)
 if i<2:
  block(0,0,z+.233,w-.36,w-.36,.042,.018,strip)
  block(0,0,z+.25,w-.50,w-.50,.03,.014,glow)
  for j in range(3):block(-1.29+j*.16,-w/2,z,.074,.017,.046,.008,glow)
  for j in range(25):block(-.4+j*.071,-w/2,z,.032,.025,.11,.011,black)
  for j in range(30):block(w/2,-1.29+j*.087,z,.021,.035,.095,.009,rim)
  lamp((0,0,z+.30),(.005,.25,1),78,2,(0,0,z+.20))
block(0,0,1.55,2.93,2.93,.14,.067,glass)
block(0,0,1.61,2.82,2.82,.04,.019,blue)
for j in range(18):
 block(1.32,-1.12+.134*j,1.632,.055,.013,.01,.003,ice)
 block(-1.32,-1.12+.134*j,1.632,.055,.013,.01,.003,ice)
for pts in [[(0,33),(17,3),(25,3),(25,33),(18,33),(18,14),(8,33)],[(29,3),(36,3),(36,15),(45,3),(53,3),(41,18),(53,33),(44,33),(36,22),(36,33),(29,33)]]:
 c=b.data.curves.new('AK','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=.052;c.bevel_depth=.012;c.bevel_resolution=5
 sp=c.splines.new('POLY');sp.points.add(len(pts)-1)
 for p,(x,y) in zip(sp.points,pts):p.co=((x-26.5)*.044,(18-y)*.049,0,1)
 sp.use_cyclic_u=True
 ob=b.data.objects.new('AK',c);s.collection.objects.link(ob);ob.location.z=1.685;ob.data.materials.append(silver)
s.render.filepath='/tmp/ak-chip.png'
b.ops.render.render(write_still=True)
