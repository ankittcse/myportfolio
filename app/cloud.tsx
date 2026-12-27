import {Cloud,Monitor,Database,Server,Box} from 'lucide-react'
import {useState} from 'react'
const nodes=[
[83,121,Monitor,'Client','The browser sends an HTTPS request.'],
[507,121,Server,'API','The API validates and routes requests.'],
[83,345,Database,'Database','The database stores structured records.'],
[507,345,Box,'Storage','Object storage keeps files in the cloud.'],
[295,230,Cloud,'Cloud','Cloud services run the application logic.']
] as const
const plate="M-92 -7 L-14 -51 Q0 -59 14 -51 L92 -7 Q105 0 92 7 L14 51 Q0 59 -14 51 L-92 7 Q-105 0 -92 -7Z"
export default function Diagram(){
const [active,set]=useState(-1)
return <div className="art"><svg viewBox="0 0 590 480" role="group" aria-label="Interactive example of cloud architecture">
<defs>
<pattern id="grid" width="80" height="46" patternUnits="userSpaceOnUse"><path d="M0 0L80 46M80 0L0 46" stroke="#628ed9" strokeOpacity=".22" strokeWidth=".8"/><circle r="2" cx="40" cy="23" fill="#70a6fb" opacity=".45"/></pattern>
<radialGradient id="fade"><stop offset=".44" stopColor="white"/><stop offset="1"/></radialGradient>
<mask id="mask"><ellipse cx="295" cy="240" rx="337" ry="242" fill="url(#fade)"/></mask>
<filter id="blur" x="-80%" y="-100%" width="260%" height="300%"><feGaussianBlur stdDeviation="10"/></filter>
{[['#203452','#0b1222','#16253d'],['#0d1b36','#020715','#1a345c'],['#71bdff','#165aff','#347aff'],['#1b66fc','#0629ad','#438dff']].map((colors,i)=><linearGradient id={'g'+i} key={i} x2="85%" y2={i%2?'0%':'100%'}>{colors.map((c,j)=><stop key={j} offset={j/2} stopColor={c}/>)}</linearGradient>)}
</defs>
<rect width="590" height="480" fill="url(#grid)" mask="url(#mask)"/>
{[1,-1].flatMap(i=>[1,-1].map(j=><g key={i+','+j} transform={'translate(295 245) scale('+i+' '+j+')'}>
<path d="M0 0L212 110 M0 20L103 80V105L175 147 M40 0L150 64L183 45L259 89 M117 77L109 82L109 132L161 162" stroke="#3764a8" opacity=".65" fill="none"/>
<path d="M0 0L212 110" stroke="#3588ff" strokeWidth="2"/>
<path className="packet" d="M0 0L212 110" stroke="#bfeaff" strokeWidth="3" strokeDasharray="12 190" strokeLinecap="round"/>
{[[175,147],[259,89],[161,162],[183,45],[128,74]].map(([x,y])=><circle key={x} cx={x} cy={y} r="2.6" fill="#63aaff" className="lit"/>)}</g>))}
{nodes.map(([x,y,Icon,label,desc],i)=><g key={label} onMouseEnter={()=>set(i)} onMouseLeave={()=>set(-1)} onFocus={()=>set(i)} onBlur={()=>set(-1)} onClick={()=>set(i)} tabIndex={0} role="button" aria-label={desc} onKeyDown={e=>{if(e.key==='Enter')set(i)}} transform={'translate('+x+' '+y+')'} className="node">
{i===4?<image href="/cloud-render.webp" className="cloudObject" width="354" height="354" x="-177" y="-183"/>:<g transform={'scale(.57)'}>
{([0]).map(d=><g key={d} transform={'translate(0 '+d+')'}>
{(active===i)&&<path d={plate} transform="translate(0 16)" fill="#066aff" filter="url(#blur)" opacity=".85"/>}
{Array.from({length:17},(_,j)=><path key={j} d={plate} transform={'translate(0 '+(16-j)+')'} fill={'url(#g'+(j===16?0:1)+')'} stroke={j===16?('#699de4'):j===0?'#2965ce':'none'} strokeWidth="1.5"/>)}
{!d&&<path d={plate} transform="scale(.91)" fill="none" stroke="#b8daff" opacity=".28"/>}
{[0,1,2].map(k=><circle key={k} cx={48+7*k} cy={41-4*k} r="1.8" fill="#8fdcff" className="lit"/>)}</g>)}
<g transform="scale(1 .81) translate(0 -3)"><Icon size={58} x={-29} y={-29} color={'#d6e8ff'} strokeWidth={1.75} className="lit"/></g></g>}
{i!==4&&<text y={i<2?-54:85} textAnchor="middle" fill="var(--sub)" fontFamily="monospace" fontSize="15">{label}</text>}</g>)}
</svg><div role="status">{active>=0&&nodes[active][4]}</div></div>}
