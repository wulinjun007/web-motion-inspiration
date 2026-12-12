/* Real-time parametric surfaces. Three different centre lines share one UV grid. */
function sculpture(canvas){
  const gl=canvas.getContext('webgl2',{alpha:true, antialias:true, powerPreference:'low-power'})
  if(!gl)return null
  const vertex=`#version 300 es
  precision highp float;
  in vec2 coord;
  uniform float time,aspect;
  uniform vec2 tilt;
  uniform highp int mode;
  out vec3 normal, pos;
  out vec2 uv;
  const float TAU=6.2831853;
  mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
  vec3 path(float u) {
    if(mode==0)return vec3(1.38*cos(u),.66*sin(u*2.)+.11*cos(u*3.+time), .71*sin(u));
    if(mode==1)return vec3(cos(u)+.46*cos(2.*u),sin(u)-.46*sin(2.*u),.65*sin(3.*u+time));
    return vec3(1.03*cos(u),.8*sin(u),.42*cos(4.*u+time));
  }
  vec3 shape(vec2 c) {
    float u=c.x*TAU, v=c.y*TAU;
    vec3 p=path(u);
    vec3 t=normalize(path(u+.002)-path(u-.002));
    vec3 b=normalize(cross(t,vec3(.0,.0,1.)));
    vec3 n=cross(b,t);
    float twist=.9+u+.75*cos(2.*u+time)+.44*sin(time*.8);
    vec2 width=vec2(.58,.25);
    if(mode==1){width=vec2(.36,.32);twist+=time;}
    if(mode==2){width=vec2(.63,.115);twist=2.*u+time;}
    vec2 q=turn(twist)*(width*vec2(cos(v),sin(v)));
    p+=b*q.x+n*q.y;
    p.yz=turn(-.19+.16*cos(time)+tilt.y)*p.yz;
    p.xz=turn(-.13+.19*sin(time*.87)+tilt.x)*p.xz;
    p.xy=turn(mode==0?.36+.055*sin(time):time*.31)*p.xy;
    if(mode==0)p.xy*=vec2(1.28,.89);
    if(mode==1)p.xy*=vec2(.97,.8);
    if(mode==2)p.xy*=vec2(1.07,.88);
    return p;
  }
  void main(){
    pos=shape(coord);
    vec3 tangent=shape(coord+vec2(.0006,0))-shape(coord-vec2(.0006,0));
    vec3 other=shape(coord+vec2(0,.0006))-shape(coord-vec2(0,.0006));
    normal=normalize(cross(tangent,other));
    uv=coord;
    float scale=mode==0 ? min(.625,.402*aspect) : min(.562,.45*aspect);
    gl_Position=vec4(pos.x*scale/aspect,pos.y*scale,-.2*pos.z,1.);
  }`
  const fragment=`#version 300 es
  precision highp float;
  uniform float time;
  uniform highp int mode;
  in vec3 normal, pos;
  in vec2 uv;
  out vec4 frag;
  float sq(float v){return v*v;}
  float light(float v,float width){return exp(-sq(v/width));}
  void main(){
    vec3 n=normalize(normal);
    if(n.z<0.)n=-n;
    float z=n.z;
    float phase=uv.y*6.2831853*(mode==1?18.:84.);
    float mask=1.-smoothstep(.9,4.,fwidth(phase));
    float wave=sin(phase)*mask;
    vec3 r=reflect(vec3(0.,0.,-1.),n);
    float a=1.35*r.x+1.65*r.y+.85*r.z+pos.y*.9+sin(pos.x*2.2+time)+wave*.115;
    float k=sin(a*1.4+uv.y*12.56637+time*.5);
    float j=sin(pos.x*1.8+2.*pos.y+1.5*r.x+.45*time);
    vec3 violet=vec3(.44,.16,1.),ice=vec3(.10,.87,1.),blue=vec3(.075,.26,.96);
    vec3 color=mix(blue,ice,smoothstep(.1,1.,j));
    color=mix(color,violet,(1.-smoothstep(-1.,.0,j)));
    color=mix(color,vec3(1.,.43,.80),smoothstep(.34,.93,sin(pos.y*2.2+.95*r.x+pos.x*1.4))*smoothstep(.15,.9,n.y+.35));
    if(mode==1)color=mix(vec3(1.,.23,.068),vec3(1.,.79,.47),smoothstep(-1.,1.,j));
    if(mode==2)color=mix(vec3(.20,.08,.64),vec3(.94,.38,.94),smoothstep(-1.,1.,j));
    vec3 base=mix(vec3(.028,.03,.20),color,.71+.31*k+.2*n.y);
    float whites=.06+.44*smoothstep(-.6,.83,r.y)+.12*cos(a*3.0);
    base=mix(base,vec3(.94,.965,1.),whites);
    base*=.84+.14*pos.z+.12*pos.y+.095*wave;
    base+=.28*light(a-.8,.65)+.48*light(a-1.1,.12)+.26*light(a+1.8,.36)+.34*light(a+1.97,.06);
    base+=.48*light(r.y-.61+.18*r.x+wave*.06,.065);
    base+=.2*mask*pow(.5+.5*cos(phase+.7),5.);
    base=mix(base,vec3(.88,.92,1.),.54*pow(1.-z,2.));
    base+=.45*pow(1.-z,7.);
    frag=vec4(base,1.);
  }`
  const program=gl.createProgram()
  for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
    const s=gl.createShader(type)
    gl.shaderSource(s,src); gl.compileShader(s)
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
    gl.attachShader(program,s)
  }
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  const coords=[],indices=[],nu=240,nv=72
  for(let x=0;x<=nu;x++)for(let y=0;y<=nv;y++){
    coords.push(x/nu,y/nv)
    let i=x*(nv+1)+y,j=i+nv+1
    if(x<nu&&y<nv)indices.push(i,j,i+1,i+1,j,j+1)
  }
  const load=(target,buf)=>{gl.bindBuffer(target,gl.createBuffer());gl.bufferData(target,buf,gl.STATIC_DRAW)}
  load(gl.ARRAY_BUFFER,new Float32Array(coords))
  load(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices))
  const loc=gl.getAttribLocation(program,'coord')
  gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0)
  const [aspect,time,mode,tilt]=['aspect','time','mode','tilt'].map(k=>gl.getUniformLocation(program,k))
  gl.enable(gl.DEPTH_TEST)
  return (t,m,x,y)=>{
    const density=Math.min(2,devicePixelRatio,1450/canvas.clientWidth)
    const w=Math.round(canvas.clientWidth*density),h=Math.round(canvas.clientHeight*density)
    if(w<1||h<1)return
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
    gl.uniform1f(aspect,w/h);gl.uniform1f(time,t);gl.uniform1i(mode,m);gl.uniform2f(tilt,x,y)
    gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0)
  }
}
