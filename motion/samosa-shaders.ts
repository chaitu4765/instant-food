export const VERTEX = `attribute vec2 position; varying vec2 uv; void main(){uv=position;gl_Position=vec4(position,0.0,1.0);}`
export const FRAGMENT = `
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

