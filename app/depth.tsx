import {useEffect} from 'react'

export function Depth(){
 useEffect(()=>{
  const enabled=matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)')
  let prev:HTMLElement|null=null
  function clear(){
   if(prev) for(const v of ['--rx','--ry','--mx','--my']) prev.style.removeProperty(v)
   prev=null
  }
  function move(e:PointerEvent){
   if(!enabled.matches||!(e.target instanceof Element))return clear()
   const target=e.target.closest<HTMLElement>('.art,.cards .panel,.aboutProfile,#Experience .panel,.preview,.stats>div,#Contact form')
   if(prev!==target)clear()
   if(!target)return
   prev=target
   const r=target.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
   const range=target.matches('.art,.preview')?12:5
   target.style.setProperty('--rx',(0.5-y)*range+'deg')
   target.style.setProperty('--ry',(x-0.5)*range+'deg')
   target.style.setProperty('--mx',100*x+'%')
   target.style.setProperty('--my',100*y+'%')
  }
  document.addEventListener('pointermove',move)
  document.addEventListener('pointerleave',clear)
  return ()=>{document.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',clear)}
 },[])
 return null
}
export function Model({name}:{name:string}){
 return <img className="model" src={'/'+name+'.webp'} width="112" height="112" loading="lazy" alt=""/>
}
