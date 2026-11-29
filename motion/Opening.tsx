import React, {useLayoutEffect, useRef} from 'react'
import {AbsoluteFill, Composition, Easing, interpolate, registerRoot, staticFile, useCurrentFrame, useVideoConfig} from 'remotion'
import {VERTEX, FRAGMENT} from './samosa-shaders'

function Samosa({frame,size}:{frame:number;size:number}) {
 const canvas=useRef<HTMLCanvasElement>(null)
 useLayoutEffect(()=>{
  const gl=canvas.current!.getContext('webgl',{alpha:true,preserveDrawingBuffer:true,antialias:true})
  if(!gl)throw new Error('The samosa render needs WebGL')
  const shader=(type:number,source:string)=>{const s=gl.createShader(type)!;gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s)||'Shader failed');return s}
  const vs=shader(gl.VERTEX_SHADER,VERTEX),fs=shader(gl.FRAGMENT_SHADER,FRAGMENT),program=gl.createProgram()!
  gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);gl.useProgram(program)
  const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW)
  const position=gl.getAttribLocation(program,'position');gl.enableVertexAttribArray(position);gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0)
  const appear=interpolate(frame,[0,40],[.6,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)})
  gl.viewport(0,0,size,size);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)
  gl.uniform2f(gl.getUniformLocation(program,'rotation'),-.12+Math.sin(frame/45)*.06,-.8+frame*.012)
  gl.uniform1f(gl.getUniformLocation(program,'scale'),appear)
  gl.drawArrays(gl.TRIANGLES,0,6);gl.finish()
  return()=>{gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs)}
 },[frame,size])
 return <canvas ref={canvas} width={size} height={size} style={{width:size,height:size,filter:'drop-shadow(0 22px 22px #49331920)'}}/>
}
function Opening(){
 const frame=useCurrentFrame(),{width,height}=useVideoConfig(),mobile=width<height
 const size=mobile?600:560,word=mobile?155:235
 const brand=interpolate(frame,[106,130],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})
 const intro=interpolate(frame,[98,118],[1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})
 const outgoing=interpolate(frame,[163,180],[0,100],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)})
 return <AbsoluteFill style={{background:'#fafbf6',fontFamily:'MannaPoppins,sans-serif',color:'#293d29',clipPath:`inset(0 0 ${outgoing}% 0)`}}>
  <style>{`@font-face{font-family:MannaPoppins;src:url('${staticFile('fonts/poppins-700.woff2')}')} @font-face{font-family:MannaBody;src:url('${staticFile('fonts/poppins-500.woff2')}')}`}</style>
  <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 35%,#fff 40%,#e8eddc 100%)'}}/>
  <div style={{position:'absolute',top:mobile?56:35,width:'100%',textAlign:'center',fontFamily:'MannaBody',fontSize:20,letterSpacing:2}}>manna foods</div>
  <AbsoluteFill style={{justifyContent:'center',alignItems:'center',perspective:1000,opacity:intro}}>
   <div style={{position:'absolute',display:'flex',fontSize:word,fontWeight:700,letterSpacing:-5,lineHeight:1,whiteSpace:'nowrap'}}>{'GOOD FOOD'.split('').map((letter,i)=>{const p=(i-4)/4;return <span key={i} style={{whiteSpace:'pre',opacity:1-Math.abs(p)*.35,transform:`translateY(${Math.abs(p)*20+Math.sin(frame/22+p*2)*8}px) rotateY(${-p*25}deg)`}}>{letter}</span>})}</div>
   <div style={{position:'relative',transform:`translateY(${Math.sin(frame/35)*7-25}px)`}}><Samosa frame={frame} size={size}/></div>
  </AbsoluteFill>
  <AbsoluteFill style={{justifyContent:'center',alignItems:'center',textAlign:'center',opacity:brand,transform:`translateY(${(1-brand)*24}px)`,padding:mobile?40:80}}>
   <div style={{fontSize:mobile?98:154,fontWeight:700,letterSpacing:-6,lineHeight:1.05}}>manna<br/>foods.</div>
   <p style={{fontSize:mobile?28:31,fontFamily:'MannaBody',marginTop:30}}>Good food. Closer to home.</p>
  </AbsoluteFill>
  <div style={{position:'absolute',bottom:mobile?80:65,left:30,right:30,textAlign:'center',fontFamily:'MannaBody',fontSize:mobile?18:17,letterSpacing:1}}>BREAKFAST BATTERS · TEATIME SNACKS · EVERYDAY DAIRY</div>
 </AbsoluteFill>
}
function Root(){return <><Composition id="MannaOpening" component={Opening} width={1280} height={720} fps={30} durationInFrames={180}/><Composition id="MannaOpeningMobile" component={Opening} width={720} height={960} fps={30} durationInFrames={180}/></>}
registerRoot(Root)
