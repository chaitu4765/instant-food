import * as React from 'react'
import { addPropertyControls, ControlType } from 'framer'

interface Props { headline?: string; tagline?: string; textColor?: string; background?: string; speed?: number; style?: React.CSSProperties }
const VERTEX = `attribute vec2 position; varying vec2 uv; void main(){uv=position;gl_Position=vec4(position,0.0,1.0);}`
const FRAGMENT = `
precision highp float;
varying vec2 uv;
uniform vec2 rotation;
uniform float scale;
const vec3 A=vec3(0.,1.22,0.);
const vec3 B=vec3(-1.02,-.80,.60);
const vec3 C=vec3(1.02,-.80,.60);
const vec3 D=vec3(0.,-.80,-.94);
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 local(vec3 p){p.xz=rot(rotation.y)*p.xz;p.yz=rot(rotation.x)*p.yz;return p/scale;}
float plane(vec3 p,vec3 a,vec3 b,vec3 c,vec3 inside){vec3 n=normalize(cross(b-a,c-a));if(dot(n,inside-a)>0.)n=-n;return dot(p-a,n);}
float smax(float a,float b,float k){float h=clamp(.5+.5*(a-b)/k,0.,1.);return mix(b,a,h)+k*h*(1.-h);}
float segment(vec3 p,vec3 a,vec3 b){vec3 d=b-a;float t=clamp(dot(p-a,d)/dot(d,d),0.,1.);return length(p-a-d*t)-(.025+.006*sin(t*105.));}
float noise(vec3 p){return fract(sin(dot(p,vec3(17.1,113.5,27.9)))*43758.5453);}
float smoothNoise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(noise(i),noise(i+vec3(1,0,0)),f.x),mix(noise(i+vec3(0,1,0)),noise(i+vec3(1,1,0)),f.x),f.y),mix(mix(noise(i+vec3(0,0,1)),noise(i+vec3(1,0,1)),f.x),mix(noise(i+vec3(0,1,1)),noise(i+vec3(1,1,1)),f.x),f.y),f.z);}
float surface(vec3 p){
 float front=plane(p,A,B,C,D),left=plane(p,A,D,B,C),right=plane(p,A,C,D,B),base=plane(p,B,D,C,A);
 float body=smax(smax(front,left,.14),smax(right,base,.14),.14)-.075;
 // Sealed pastry edges follow the actual tetrahedral folds.
 float seam=min(segment(p,A,B),min(segment(p,A,C),segment(p,B,C)));
 return min(body,seam);
}
float scene(vec3 p){return surface(local(p))*scale;}
vec3 normalAt(vec3 p){vec2 e=vec2(.0015,0.);return normalize(vec3(scene(p+e.xyy)-scene(p-e.xyy),scene(p+e.yxy)-scene(p-e.yxy),scene(p+e.yyx)-scene(p-e.yyx)));}
void main(){
 vec3 ro=vec3(0.,.02,4.6),rd=normalize(vec3(uv*1.50,-4.6));float t=2.8,d=0.;
 for(int i=0;i<62;i++){d=scene(ro+rd*t);if(d<.0012||t>7.)break;t+=d*.84;}
 if(t>7.||d>.015){gl_FragColor=vec4(0.);return;}
 vec3 p=ro+rd*t,q=local(p),n=normalAt(p);
 float grain=smoothNoise(q*32.),blister=smoothNoise(q*13.);
 n=normalize(n+vec3(sin(q.y*130.+q.z*17.),sin(q.z*117.+q.x*12.),sin(q.x*109.+q.y*13.))*.035);
 vec3 light=normalize(vec3(-3.,5.,4.)),fill=normalize(vec3(4.,1.,1.));
 float diffuse=max(dot(n,light),0.),side=max(dot(n,fill),0.);
 float rim=pow(1.-max(dot(n,-rd),0.),3.);
 float spec=pow(max(dot(n,normalize(light-rd)),0.),48.);
 float pores=smoothstep(.70,.89,grain)*.23;
 vec3 pastry=mix(vec3(.82,.37,.075),vec3(1.,.73,.28),blister*.6+.35);
 pastry*=1.-pores;vec3 col=pastry*(.46+.60*diffuse+.14*side);
 col+=vec3(1.,.87,.58)*(spec*.62+rim*.20);
 col=mix(col,vec3(1.,.88,.62),smoothstep(.78,.96,blister)*.12);
 gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(.91)),1.);
}`

function Arrow(){return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>}
function GridIcon({open}:{open:boolean}){return <svg width="24" height="24" viewBox="0 0 24 24" fill={open?'none':'currentColor'} stroke={open?'currentColor':'none'} strokeWidth="1.6" aria-hidden="true">{open?<path d="m6 6 12 12M18 6 6 18"/>:<><rect x="3" y="3" width="7" height="7" rx="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.8"/><rect x="14" y="14" width="7" height="7" rx="1.8"/></>}</svg>}
function PastryFallback(){return <svg viewBox="0 0 400 400" width="100%" height="100%" aria-hidden="true"><defs><linearGradient id="manna-gold-left" x2="1" y2="1"><stop stopColor="#ffd48a"/><stop offset="1" stopColor="#c76e1c"/></linearGradient><linearGradient id="manna-gold-right" x2="1" y2="1"><stop stopColor="#e7a342"/><stop offset="1" stopColor="#9f4c16"/></linearGradient></defs><path d="M197 49Q203 43 208 56L325 285Q331 297 318 303L102 337Q86 339 92 322Z" fill="url(#manna-gold-left)" stroke="#eeb569" strokeWidth="5"/><path d="m204 55 118 239-79-38Z" fill="url(#manna-gold-right)"/><path d="m94 327 149-71 79 38" fill="none" stroke="#e8a14e" strokeWidth="4" strokeLinejoin="round"/></svg>}

/** @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto */
export default function SamosaOpening({headline='GOOD FOOD',tagline='The familiar, made extraordinary.',textColor='#293d29',background='#fafbf6',speed=.16,style}:Props){
 const root=React.useRef<HTMLElement>(null),canvas=React.useRef<HTMLCanvasElement>(null),letters=React.useRef<(HTMLSpanElement|null)[]>([])
 const [ready,setReady]=React.useState(false),[paused,setPaused]=React.useState(false),[open,setOpen]=React.useState(false),[reduced,setReduced]=React.useState(false),[width,setWidth]=React.useState(1200)
 const drag=React.useRef<{x:number;y:number}|null>(null),rotation=React.useRef({x:-.12,y:-.45}),settings=React.useRef({paused,reduced,speed}),invalidate=React.useRef<()=>void>(()=>{}),menu=React.useRef<HTMLButtonElement>(null)
 settings.current={paused,reduced,speed};const mobile=width<700
 React.useEffect(()=>{const mq=window.matchMedia('(prefers-reduced-motion: reduce)');const update=()=>{setReduced(mq.matches);invalidate.current()};update();mq.addEventListener('change',update);return()=>mq.removeEventListener('change',update)},[])
 React.useEffect(()=>{if(!root.current)return;const o=new ResizeObserver(([e])=>setWidth(e.contentRect.width));o.observe(root.current);return()=>o.disconnect()},[])
 React.useEffect(()=>{
  const el=canvas.current;if(!el)return;const gl=el.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false,preserveDrawingBuffer:true,powerPreference:'low-power'});if(!gl)return
  let frame=0,alive=true,visible=true,last=0,time=0,first=0;const shaders:WebGLShader[]=[]
  const compile=(kind:number,source:string)=>{const s=gl.createShader(kind);if(!s)throw Error('Shader unavailable');shaders.push(s);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s)||'Shader unavailable');return s}
  let program:WebGLProgram|null=null,buffer:WebGLBuffer|null=null,observer:IntersectionObserver|null=null,resize:ResizeObserver|null=null
  try{
   program=gl.createProgram();if(!program)throw Error('Renderer unavailable');gl.attachShader(program,compile(gl.VERTEX_SHADER,VERTEX));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,FRAGMENT));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Renderer unavailable');gl.useProgram(program)
   buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW)
   const pos=gl.getAttribLocation(program,'position');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);const angle=gl.getUniformLocation(program,'rotation'),size=gl.getUniformLocation(program,'scale')
   const schedule=()=>{if(alive&&visible&&!document.hidden&&!frame)frame=requestAnimationFrame(draw)}
   function draw(now:number){frame=0;if(!alive||!visible||document.hidden)return;const dt=last?Math.min((now-last)/1000,.05):0;last=now;if(!first)first=now;if(!settings.current.paused&&!settings.current.reduced){time+=dt;rotation.current.y+=dt*settings.current.speed}
    const intro=settings.current.reduced?1:Math.min((now-first)/1450,1),ease=1-Math.pow(1-intro,4);gl!.viewport(0,0,el!.width,el!.height);gl!.clearColor(0,0,0,0);gl!.clear(gl!.COLOR_BUFFER_BIT);gl!.uniform2f(angle,rotation.current.x+Math.sin(time*.55)*.045,rotation.current.y-.65*(1-ease));gl!.uniform1f(size,.83+.17*ease);gl!.drawArrays(gl!.TRIANGLES,0,6)
    letters.current.forEach((letter,i)=>{if(!letter)return;const p=(i-(letters.current.length-1)/2)/Math.max(1,(letters.current.length-1)/2);const wave=settings.current.reduced?0:Math.sin(time*.42+p*2)*7;letter.style.transform='translate3d(0,'+(Math.abs(p)*11+wave)+'px,'+(-Math.abs(p)*50)+'px) rotateY('+(-p*22)+'deg)';letter.style.opacity=String(1-Math.abs(p)*.32)})
    if(!settings.current.paused&&!settings.current.reduced)schedule()
   }
   invalidate.current=schedule
   const fit=()=>{const side=Math.min(620,Math.max(280,Math.round(el.getBoundingClientRect().width*Math.min(window.devicePixelRatio||1,1.25))));if(el.width!==side||el.height!==side){el.width=side;el.height=side}schedule()}
   resize=new ResizeObserver(fit);resize.observe(el);fit();setReady(true)
   observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible){last=0;schedule()}else if(frame){cancelAnimationFrame(frame);frame=0}},{threshold:.02});observer.observe(el)
   const visibility=()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0}else{last=0;schedule()}};document.addEventListener('visibilitychange',visibility)
   const lost=(e:Event)=>{e.preventDefault();setReady(false);cancelAnimationFrame(frame);frame=0};el.addEventListener('webglcontextlost',lost)
   return()=>{alive=false;cancelAnimationFrame(frame);observer?.disconnect();resize?.disconnect();document.removeEventListener('visibilitychange',visibility);el.removeEventListener('webglcontextlost',lost);shaders.forEach(s=>gl.deleteShader(s));if(buffer)gl.deleteBuffer(buffer);if(program)gl.deleteProgram(program);invalidate.current=()=>{}}
  }catch{setReady(false);shaders.forEach(s=>gl.deleteShader(s));if(buffer)gl.deleteBuffer(buffer);if(program)gl.deleteProgram(program);return()=>{alive=false;cancelAnimationFrame(frame);observer?.disconnect();resize?.disconnect()}}
 },[])
 React.useEffect(()=>{invalidate.current()},[paused,reduced,speed])
 function turn(x:number,y:number){rotation.current.y+=x;rotation.current.x=Math.max(-.7,Math.min(.7,rotation.current.x+y));invalidate.current()}
 const control:React.CSSProperties={display:'inline-flex',alignItems:'center',justifyContent:'center',border:'1px solid #d5dccd',background:'rgba(250,251,246,.94)',color:textColor,cursor:'pointer',font:'inherit',fontSize:11,borderRadius:99,width:38,height:38,padding:0}
 return <section ref={root} className="manna-opening" data-renderer={ready?'webgl':'fallback'} style={{...style,position:'relative',width:'100%',height:mobile?'min(820px,calc(100svh - 80px))':'min(900px,calc(100svh - 98px))',minHeight:mobile?600:620,overflow:'hidden',background,color:textColor,fontFamily:'Manrope,sans-serif',isolation:'isolate',boxSizing:'border-box'}} aria-label="Manna Foods 3D opening">
  <style>{'.manna-opening a{color:inherit;text-decoration:none}.manna-opening :focus-visible{outline:3px solid #6f8b49;outline-offset:5px}.manna-opening .food-menu-link:hover{background:#e8eddc}.manna-opening button:hover{border-color:#7c906b}.manna-opening canvas{touch-action:pan-y}.manna-opening ::selection{background:#c3db91;color:#293d29}'}</style>
  <div aria-hidden="true" style={{position:'absolute',inset:0,pointerEvents:'none',background:'radial-gradient(ellipse at 50% 44%,transparent 34%,#e8eddc 100%)',opacity:.6}}/>
  <div style={{position:'absolute',left:mobile?22:40,top:28,fontSize:11,lineHeight:1.6,letterSpacing:'.01em'}}>Good food.<br/>Closer to home.</div>
  <div style={{position:'absolute',right:mobile?22:40,top:28,display:'flex',gap:8,zIndex:3}}><button type="button" style={control} disabled={reduced} aria-label={paused?'Resume rotation':'Pause rotation'} onClick={()=>setPaused(!paused)}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">{paused?<path d="m8 5 11 7-11 7Z"/>:<path d="M8 5v14M16 5v14"/>}</svg></button><button type="button" style={control} aria-label="Reset samosa rotation" onClick={()=>{rotation.current={x:-.12,y:-.45};invalidate.current()}}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1 8M4 4v6h6"/></svg></button></div>
  <h1 aria-label={headline} style={{position:'absolute',left:'50%',top:'46%',transform:'translate(-50%,-50%)',margin:0,whiteSpace:'nowrap',fontFamily:'Sora,sans-serif',fontWeight:800,fontSize:mobile?'31vw':'22vw',letterSpacing:'-.065em',lineHeight:1,perspective:1100,pointerEvents:'none',width:'max-content',textAlign:'center'}}>{headline.split('').map((letter,i)=><span key={i} aria-hidden="true" ref={e=>{letters.current[i]=e}} style={{display:'inline-block',whiteSpace:'pre',transformStyle:'preserve-3d'}}>{letter}</span>)}</h1>
  <div style={{position:'absolute',left:'50%',top:'44%',transform:'translate(-50%,-50%)',width:mobile?'100vw':'min(44vw,620px)',height:mobile?'100vw':'min(44vw,620px)',maxWidth:mobile?480:720,maxHeight:mobile?480:720,zIndex:1,cursor:drag.current?'grabbing':'grab'}}>
   <div aria-hidden="true" style={{position:'absolute',inset:'13%',filter:'drop-shadow(0 24px 24px #49331924)',visibility:ready?'hidden':'visible'}}><PastryFallback/></div>
   <canvas ref={canvas} width={520} height={520} tabIndex={0} aria-label="Interactive 3D samosa. Drag or use arrow keys to rotate. Press Space to pause." style={{display:'block',width:'100%',height:'100%',opacity:ready?1:0,touchAction:'pan-y',outlineOffset:-20}} onPointerDown={e=>{drag.current={x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{if(!drag.current)return;turn((e.clientX-drag.current.x)*.012,(e.clientY-drag.current.y)*.008);drag.current={x:e.clientX,y:e.clientY}}} onPointerUp={()=>{drag.current=null}} onPointerCancel={()=>{drag.current=null}} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();turn(e.key==='ArrowRight'?.18:-.18,0)}else if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();turn(0,e.key==='ArrowUp'?-.12:.12)}else if(e.code==='Space'){e.preventDefault();setPaused(p=>!p)}}}/>
  </div>
  <div style={{position:'absolute',bottom:mobile?116:120,left:20,right:20,textAlign:'center',zIndex:2}}><p style={{fontSize:mobile?17:22,fontWeight:500,letterSpacing:'-.02em',margin:'0 0 14px',lineHeight:1.5}}>{tagline}</p><a href="/#products" style={{display:'inline-flex',alignItems:'center',gap:26,fontSize:12,borderBottom:'1px solid #8c9d7b',paddingBottom:8}}>Find your favourite <Arrow/></a></div>
  <p style={{position:'absolute',left:mobile?22:40,bottom:28,fontSize:10,lineHeight:1.7,margin:0,opacity:.8}}>{reduced?'Use arrow keys to explore':'Drag to turn. Take a closer look.'}<br/>A Manna kitchen favourite.</p>
  <div style={{position:'absolute',right:mobile?22:40,bottom:mobile?22:30,zIndex:4}} onKeyDown={e=>{if(e.key==='Escape'){setOpen(false);menu.current?.focus()}}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setOpen(false)}}>
   {open&&<nav aria-label="Explore food categories" style={{position:'absolute',bottom:84,right:0,width:235,border:'1px solid #d5dccd',borderRadius:12,background:'#fafbf6',padding:12,boxShadow:'0 18px 45px #293d2920'}}>{[['Breakfast batters','/#products'],['Teatime snacks','/#products'],['Everyday dairy','/#products'],['Our story','/#about'],['Get in touch','/contact']].map(([label,href])=><a className="food-menu-link" key={label} href={href} onClick={()=>setOpen(false)} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'13px 12px',borderRadius:6,fontSize:12}}>{label}<Arrow/></a>)}</nav>}
   <button ref={menu} type="button" aria-label={open?'Close food menu':'Explore our food'} aria-expanded={open} onClick={()=>setOpen(!open)} style={{...control,width:mobile?62:78,height:mobile?62:78,border:'1px solid #fff',background:'#f8faf1',boxShadow:'0 10px 24px #293d2915'}}><GridIcon open={open}/></button>
  </div>
 </section>
}
addPropertyControls(SamosaOpening,{headline:{type:ControlType.String,title:'Headline',defaultValue:'GOOD FOOD'},tagline:{type:ControlType.String,title:'Tagline',defaultValue:'The familiar, made extraordinary.'},textColor:{type:ControlType.Color,title:'Text',defaultValue:'#293d29'},background:{type:ControlType.Color,title:'Background',defaultValue:'#fafbf6'},speed:{type:ControlType.Number,title:'Spin speed',defaultValue:.16,min:0,max:.5,step:.01}})
