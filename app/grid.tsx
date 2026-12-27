import {useState} from 'react'
import {Zap} from 'lucide-react'

export default function Grid(){
 const [fault,setFault]=useState(true)
 const [angle,rotate]=useState(.55)
 const c=Math.cos(angle),s=Math.sin(angle)
 function point(x:number,y:number,z:number){
   return [+(225+c*x-s*y).toFixed(2),+(162+.48*(s*x+c*y)-z).toFixed(2)]
 }
 const box=(x:number,y:number,z:number,w:number,d:number,h:number,colors:string[])=>{
   const face=(a:number,b:number)=>[point(x+a,y+b,z),point(x+a,y+b,z+h)]
   const [A,B]=face(-w,-d),[C,D]=face(w,-d),[E,F]=face(w,d),[G,H]=face(-w,d)
   return <g stroke="#8fcaff" strokeOpacity=".34" strokeWidth=".7">
    <polygon points={[C,D,F,E].join(' ')} fill={colors[0]}/>
    <polygon points={[E,F,H,G].join(' ')} fill={colors[1]}/>
    <polygon points={[B,D,F,H].join(' ')} fill={colors[2]}/>
   </g>
 }
 const steel=['#213957','#608bbe','#b3ddff'],base=['#0d1b32','#142e50','#183051']
 const line=(a:number[],b:number[],color:string,width=1)=> <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={width}/>
 const power='#62ddff',alert='#ff9966'
 const [mx,my]=point(0,0,54)
 return <div className="gridDemo">
 <div className="gridLegend"><span aria-live="polite" style={{color:fault?alert:power}}>{fault?'Fault detected':'Power restored'}</span><span>Simulation</span></div>
 <svg viewBox="0 0 450 275" role="img" aria-label="3D model of four power poles and a neighbourhood" onPointerMove={e=>{if(e.pointerType==='mouse'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const r=e.currentTarget.getBoundingClientRect();rotate(.4+.3*(e.clientX-r.left)/r.width)}}} onPointerLeave={()=>rotate(.55)}>
 {box(0,0,-13,182,92,12,base)}
 {Array.from({length:9},(_,i)=><g key={i}>{line(point(i*40-160,-90,0),point(i*40-160,90,0),'#294569')}{line(point(-180,i*20-80,0),point(180,i*20-80,0),'#294569')}</g>)}
 {[-55,55].map(y=><g key={y}>{[-138,-46,46,138].map((x,j)=>{
 const color=fault&&x>0?'#324662':power,h=[25,14,23,18][j]
 return <g key={x}>{box(x,y,0,20,15,h,base)}{box(x,y,h,22,17,3,['#3663a2','#294b78','#4678bb'])}
 {[-12,0,12].map(dx=><g key={dx}>{line(point(x+dx-3,y+15,h-7),point(x+dx+3,y+15,h-7),color,4)}</g>)}</g>})}</g>)}
 {[-138,-46,46,138].map((x,j)=><g key={x}>
 {box(x,0,0,8,8,5,steel)}{box(x,0,5,2,2,67,steel)}{box(x,0,65,2,19,3,steel)}
 {[-15,0,15].map(y=><g key={y}>{box(x,y,68,1.8,1.8,5,steel)}
 {j<3&&<path d={'M'+point(x,y,73)+' Q'+point(x+46,y,43)+' '+point(x+92,y,73)} fill="none" stroke={fault&&j>0?j===1?alert:'#667994':power} strokeWidth="1.6" strokeDasharray={fault&&j===1?'6 4':undefined}/>}</g>)}
 </g>)}
 {fault&&<g transform={'translate('+mx+' '+my+')'}><circle r="23" fill={alert} opacity=".18"/><circle r="15" stroke={alert} fill="#38212a"/><Zap x="-9" y="-9" size={18} color={alert}/></g>}
 </svg>
 <button type="button" onClick={()=>setFault(!fault)}>{fault?'Restore power':'Simulate fault'}</button>
 </div>
}
