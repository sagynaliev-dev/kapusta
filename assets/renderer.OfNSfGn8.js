import{a as e,c as t,i as n,o as r,s as i}from"./HiddenBalance.Cf2qQg1t.js";var a=`#version 300 es

precision highp float;

layout(location = 0) in vec2 inPosition;
layout(location = 1) in vec2 inVelocity;
layout(location = 2) in float inTime;
layout(location = 3) in float inDuration;
layout(location = 4) in float inAlpha;
layout(location = 5) in vec3 inColor;

out vec2 outPosition;
out vec2 outVelocity;
out float outTime;
out float outDuration;
out float outAlpha;
out vec3 outColor;
out float alpha;
out vec3 vColor;

uniform float reset;
uniform float time;
uniform float deltaTime;
uniform vec2 size;
uniform float r;
uniform float seed;
uniform float noiseScale;
uniform float noiseSpeed;
uniform float noiseMovement;
uniform float dampingMult;
uniform float forceMult;
uniform float velocityMult;
uniform float longevity;
uniform float maxVelocity;

uniform float fadeOut;
uniform vec2 fadeOutXY;

uniform float text;
uniform sampler2D textTexture;

// 1 = each particle takes the color of the glyph it spawned on (the mask is
// painted in the text's own colors); 0 = everything uses \`color\`.
uniform float textColor;
uniform vec3 color;

float rand(vec2 n) { 
	return fract(sin(dot(n,vec2(12.9898,4.1414-seed*.42)))*43758.5453);
}
vec4 loop(vec4 p) {
  p.xy = fract(p.xy / noiseScale) * noiseScale;
  p.zw = fract(p.zw / noiseScale) * noiseScale;
  return p;
}
vec3 loop(vec3 p) {
  p.xy = fract(p.xy / noiseScale) * noiseScale;
  return p;
}
float mod289(float x){return x-floor(x*(1./(289.+seed)))*(289.+seed);}
vec4 mod289(vec4 x){return x-floor(x*(1./(289.+seed)))*(289.0+seed);}
vec4 perm(vec4 x){return mod289(((x*34.)+1.)*x);}
float noise(vec3 p){
  
  vec3 a = floor(p);
  vec3 d = p - a;
  d = d * d * (3. - 2. * d);

  vec4 b = a.xxyy + vec4(0., 1., 0., 1.);
  vec4 k1 = perm(loop(b.xyxy));
  vec4 k2 = perm(loop(k1.xyxy + b.zzww));

  vec4 c = k2 + a.zzzz;
  vec4 k3 = perm(c);
  vec4 k4 = perm(c + 1.0);

  vec4 o3 = fract(k4 / 41.0) * d.z + fract(k3 / 41.0) * (1.0 - d.z);
  vec2 o4 = o3.yw * d.x + o3.xz * (1.0 - d.x);

  return o4.y * d.y + o4.x * (1.0 - d.y);
}
vec3 grad(vec3 p) {
  const vec2 e = vec2(.1, .0);
  return vec3(
    noise(loop(p + e.xyy)) - noise(loop(p - e.xyy)),
    noise(loop(p + e.yxy)) - noise(loop(p - e.yxy)),
    noise(loop(p + e.yyx)) - noise(loop(p - e.yyx))
  ) / (2.0 * e.x);
}
vec3 curlNoise(vec3 p) {
  p.xy /= size;
  p.x *= (size.x / size.y);
  p.xy = fract(p.xy);
  p.xy *= noiseScale;

  const vec2 e = vec2(.01, .0);
  return grad(loop(p)).yzx - vec3(
    grad(loop(p + e.yxy)).z,
    grad(loop(p + e.yyx)).x,
    grad(loop(p + e.xyy)).y
  );
}

float textAlpha(vec2 pos) {
  vec2 uv = pos / size;
  uv.y = 1. - uv.y;
  return texture(textTexture, uv).a;
}

vec3 spawnColor(vec2 pos) {
  if (text < .5 || textColor < .5) return color;
  vec2 uv = pos / size;
  uv.y = 1. - uv.y;
  vec4 m = textureLod(textTexture, uv, 0.);
  return m.a > .05 ? m.rgb : color;
}

vec2 genpos() {
  float t = fract(time / 50.) * 50.;
  if (text > 0.) {
    vec2 pos = vec2(-10., -10.);
    int i = 0;
    for (; i < 4 && textAlpha(pos * size) < .3; ++i) {
      pos = vec2(
        rand(vec2(42., -3.) * vec2(cos(float(gl_VertexID + i) - seed), gl_VertexID + i)),
        rand(vec2(-3., 42.) * vec2(t * (t + float(i)), sin(float(gl_VertexID + i) + seed)))
      );
    }
    return pos * size;
  }
  return size * vec2(
    rand(vec2(42., -3.) * vec2(cos(float(gl_VertexID) - seed), gl_VertexID)),
    rand(vec2(-3., 42.) * vec2(t * t, sin(float(gl_VertexID) + seed)))
  );
}

void main() {
  vec2 position = inPosition;
  vec2 velocity = inVelocity;
  float particleDuration = inDuration;
  float particleTime = inTime + deltaTime * particleDuration / longevity;
  float particleAlpha = inAlpha;
  vec3 particleColor = inColor;

  if (reset > 0.) {
    particleTime = rand(vec2(-94.3, 83.9) * vec2(gl_VertexID, gl_VertexID));
    particleDuration = .5 + 2. * rand(vec2(gl_VertexID) + seed * 32.4);
    position = genpos();
    velocity = vec2(0.);
    particleAlpha = text > .5 ? particleAlpha = textAlpha(position) : 1.;
    particleColor = spawnColor(position);
  } else if (particleTime >= 1.) {
    particleTime = 0.0;
    particleDuration = .5 + 2. * rand(vec2(gl_VertexID) + position);
    if (text > .5) {
      position = genpos();
      particleAlpha = textAlpha(position);
    } else {
      particleAlpha = 1.;
    }
    particleColor = spawnColor(position);
    velocity = vec2(0.);
  }

  float textVelocityMult = 1.;
  if (text > .5) {
    float insideText = textVelocityMult = textAlpha(position);
    particleAlpha = min(max(particleAlpha + (insideText - .75) * deltaTime * 3., 0.), 1.);
    if (fadeOut > 0.) {
      particleAlpha *= mix(1., insideText, fadeOut);
    }
  }

  float msz = min(size.x, size.y);
  vec2 force = normalize(curlNoise(
    vec3(
      position + time * (noiseMovement / 100. * msz),
      time * noiseSpeed + rand(position) * 2.5
    )
  ).xy);

  velocity += force * forceMult * deltaTime * msz * .1;
  velocity *= dampingMult;
  float vlen = length(velocity);
  float maxVelocityPx = maxVelocity / 100. * msz;
  if (vlen > maxVelocityPx) {
    velocity = velocity / vlen * maxVelocityPx;
  }

  float fadeOutAlpha = 1.;
  if (fadeOut > 0.) {
    vec2 vector = position - fadeOutXY;
    float dist = length(vector);
    vec2 dir = normalize(vector);
    float dst = .9 * max(0., 1. - max(0., dist / (max(size.x, size.y) * fadeOut) - 1.));
    position += dir * deltaTime * 1000. * dst;
    fadeOutAlpha = 1. - fadeOut;
  }
  position += velocity * velocityMult * textVelocityMult * deltaTime;
  
  if ((
    position.x < 0. ||
    position.y < 0. ||
    position.x > size.x ||
    position.y > size.y
  ) && fadeOut < .1) {
    particleTime = 0.0;
    position = genpos();
    particleDuration = .5 + 2. * rand(vec2(gl_VertexID) + position);
    particleColor = spawnColor(position);
    velocity = vec2(0.);
  }

  outPosition = position;
  outVelocity = velocity;
  outTime = particleTime;
  outDuration = particleDuration;
  outAlpha = particleAlpha;
  outColor = particleColor;
  vColor = particleColor;

  gl_PointSize = r;
  gl_Position = vec4((position / size * 2.0 - vec2(1.0)), 0.0, 1.0);

  alpha = sin(particleTime * 3.14) * fadeOutAlpha * particleAlpha * (.6 + .4 * rand(vec2(gl_VertexID)));
}

// @dkaraush`,o=`#version 300 es

precision highp float;

in float alpha;
in vec3 vColor;
out vec4 fragColor;

void main() {
  vec2 c = 2.0 * gl_PointCoord - 1.0;
  if (dot(c, c) > 1.0) {
    discard;
  }
  fragColor = vec4(vColor, alpha);
}
`,s=[`outPosition`,`outVelocity`,`outTime`,`outDuration`,`outAlpha`,`outColor`],c=40,l=[[0,2,0],[1,2,8],[2,1,16],[3,1,20],[4,1,24],[5,3,28]];function u(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(r));return r}function d(e){let t=u(e,e.VERTEX_SHADER,a),n=u(e,e.FRAGMENT_SHADER,o),r=e.createProgram();if(e.attachShader(r,t),e.attachShader(r,n),e.transformFeedbackVaryings(r,s,e.INTERLEAVED_ATTRIBS),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(e.getProgramInfoLog(r));return e.deleteShader(t),e.deleteShader(n),r}function f(e,t,n){e.useProgram(t),e.uniform1i(n.textTexture,0),e.clearColor(0,0,0,0),e.enable(e.BLEND),e.enable(e.SCISSOR_TEST),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA)}function p(e){let t=e.createTexture();return e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t}function m(e,t){let n=[e.createBuffer(),e.createBuffer()];for(let r of n)e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,t*c,e.DYNAMIC_DRAW);return n}function h(e){for(let[t,n,r]of l)e.vertexAttribPointer(t,n,e.FLOAT,!1,c,r),e.enableVertexAttribArray(t)}var g=400,_=600,v=45;function y({canvas:a,content:o,color:s,radius:c,padding:l,maskDilation:u=.3}){let d=a.getContext(`2d`),f=document.createElement(`canvas`),y=f.getContext(`2d`),b={layout:null,next:null,buffer:null,bufferIndex:0,texture:null,color:[1,1,1],text:1,seed:Math.random()*10,time:0,reset:!1,fadeOut:!1,fadeOutTime:0,fadeOutXY:[0,0],still:null,covered:!1,active:!1,settle:!1,reduced:!1,finished:!1,capture:!1,onscreen:!1},x=e=>{e&&b.buffer&&(e.deleteBuffer(b.buffer[0]),e.deleteBuffer(b.buffer[1])),e&&b.texture&&e.deleteTexture(b.texture),b.buffer=b.texture=null},S=()=>{b.active=!1,b.layout&&d.clearRect(0,0,b.layout.w,b.layout.h)};return{wantsFrame:()=>b.active&&b.onscreen,needsCapture:()=>b.capture,ready:()=>!b.capture&&!!b.buffer,get w(){return b.layout.w},get h(){return b.layout.h},setOnscreen(e){b.onscreen=e},resized(e,t){let n=b.layout;b.covered&&n&&(Math.abs(e-n.contentW)<.5&&Math.abs(t-n.contentH)<.5||(b.capture=b.active=!0,b.settle=b.reduced))},capture(){let n=t(o,{padding:l,radius:c});if(!n)return!1;f.width=n.w,f.height=n.h;let i=e(o,y,n.dpr,n.pad,u);return b.text=+(i.drawn>0),b.color=s?r(s):i.color??r(getComputedStyle(o).color),b.next=n,!0},commit(e){let t=b.next;b.next=null,i(a,t),b.buffer&&t.count===b.layout?.count||(x(e),b.buffer=m(e,t.count),b.bufferIndex=0),b.texture??=p(e),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,b.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,f),e.generateMipmap(e.TEXTURE_2D),b.layout=t,b.capture=!1,b.reset=!0,b.still=n(a)??b.still,b.stillFade=0},step(e,t,n,r,i){let{w:a,h:o,radius:c}=b.layout,l=r-n.y-o;e.viewport(n.x,l,a,o),e.scissor(n.x,l,a,o),e.uniform2f(t.size,a,o),e.uniform1f(t.seed,b.seed),e.uniform1f(t.r,c),e.uniform3f(t.color,b.color[0],b.color[1],b.color[2]),e.uniform1f(t.text,b.text),e.uniform1f(t.textColor,+!s),e.uniform2f(t.fadeOutXY,b.fadeOutXY[0],b.fadeOutXY[1]),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,b.texture);let u=b.settle||b.still&&b.stillFade===0;b.still&&(b.stillFade+=i*1e3/_);let d=u?v:1,f=u?1/30:i;for(let n=0;n<d;n++){if(b.time+=f,b.fadeOut&&(b.fadeOutTime+=f*1e3/g),b.fadeOutTime>=1){b.active=!1,b.finished=!0;return}e.clear(e.COLOR_BUFFER_BIT),e.uniform1f(t.reset,+!!b.reset),b.reset&&=(b.time=0,!1),e.uniform1f(t.time,b.time),e.uniform1f(t.deltaTime,f),e.uniform1f(t.fadeOut,b.fadeOutTime),e.bindBuffer(e.ARRAY_BUFFER,b.buffer[b.bufferIndex]),h(e);let n=b.buffer[1-b.bufferIndex];e.bindBufferBase(e.TRANSFORM_FEEDBACK_BUFFER,0,n),e.beginTransformFeedback(e.POINTS),e.drawArrays(e.POINTS,0,b.layout.count),e.endTransformFeedback(),e.bindBufferBase(e.TRANSFORM_FEEDBACK_BUFFER,0,null),b.bufferIndex=1-b.bufferIndex}b.settle&&(b.settle=!1,b.active=!1)},blit(e,t){let{w:n,h:r}=b.layout;d.clearRect(0,0,n,r),b.finished||(b.still&&b.stillFade>=1&&(b.still=null),d.globalAlpha=b.still?b.stillFade:1,d.drawImage(e,t.x,t.y,n,r,0,0,n,r),b.still&&(d.globalAlpha=1-b.stillFade,d.drawImage(b.still,0,0,n,r)),d.globalAlpha=1)},cover(e){b.covered=b.active=b.capture=!0,b.settle=b.reduced=e,b.finished=b.fadeOut=!1,b.fadeOutTime=0},reveal(e,t){if(!b.covered)return;let n=!b.capture&&!!b.buffer;if(b.covered=b.capture=!1,b.still=null,t||!b.onscreen||!n){S();return}let{pad:r,dpr:i,w:a,h:o}=b.layout;b.active=b.fadeOut=!0,b.settle=b.finished=!1,b.fadeOutTime=0,b.fadeOutXY=e?[(e.x+r)*i,o-(e.y+r)*i]:[a/2,o/2]},lose(){b.buffer=b.texture=null,b.covered&&(b.capture=b.active=!0,b.settle=b.reduced)},destroy(e){x(e),S()}}}var b={noiseScale:22,noiseSpeed:.4,forceMult:.6,velocityMult:.7,dampingMult:.9999,maxVelocity:6,longevity:1.8,noiseMovement:4},x=[...Object.keys(b),`time`,`deltaTime`,`size`,`reset`,`r`,`seed`,`color`,`textColor`,`fadeOut`,`fadeOutXY`,`text`,`textTexture`],S=1e3/60-4,C=4,w=1024,T=2048,E=`25% 0px`,D;function O(){return D===void 0&&(D=k()),D}function k(){let e=document.createElement(`canvas`),t=e.getContext(`webgl2`,{premultipliedAlpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`low-power`});if(!t)return null;let n=window.matchMedia(`(prefers-reduced-motion: reduce)`),r=new Map,i={},a=null,o=0,s=0,c=!1,l=()=>{a=d(t);for(let e of x)i[e]=t.getUniformLocation(a,e);f(t,a,i);for(let e in b)t.uniform1f(i[e],b[e])};l();let u=e=>{let n=performance.now()+C,r=[];for(let t of e)if(t.needsCapture()){if(r.length&&performance.now()>n)break;t.capture()&&r.push(t)}for(let e of r)e.commit(t)},p=(n,r,a,o)=>{e.width<r&&(e.width=r),e.height<a&&(e.height=a);for(let[r,a]of n)r.step(t,i,a,e.height,o);for(let[t,r]of n)t.blit(e,r)},m=(e,t)=>{let n=w;for(let t of e)n=Math.max(n,t.w);let r=[],i=0,a=0,o=0;for(let s of e)i+s.w>n&&(i=0,a+=o,o=0),r.length&&a+s.h>T&&(p(r,n,a+o,t),r=[],i=a=o=0),r.push([s,{x:i,y:a}]),i+=s.w,o=Math.max(o,s.h);r.length&&p(r,n,a+o,t)},h=e=>{if(o=0,c)return;if(s&&e-s<S){g();return}let n=[];for(let e of r.values())e.wantsFrame()&&n.push(e);if(!n.length){s=0;return}let i=s?Math.min((e-s)/1e3,.1):1/60;s=e,u(n),t.useProgram(a),m(n.filter(e=>e.ready()),i),g()};function g(){!o&&!c&&(o=requestAnimationFrame(h))}let _=new IntersectionObserver(e=>{for(let t of e)r.get(t.target)?.setOnscreen(t.isIntersecting);g()},{rootMargin:E}),v=new ResizeObserver(e=>{for(let t of e){let e=t.borderBoxSize?.[0];r.get(t.target)?.resized(e?e.inlineSize:t.contentRect.width,e?e.blockSize:t.contentRect.height)}g()});return e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),c=!0,cancelAnimationFrame(o),o=0;for(let e of r.values())e.lose()}),e.addEventListener(`webglcontextrestored`,()=>{c=!1,l(),g()}),{register(e){let{content:i}=e,a=y(e);return r.set(i,a),_.observe(i),v.observe(i),{cover(){a.cover(n.matches),g()},reveal(e){a.reveal(e,n.matches),g()},destroy(){_.unobserve(i),v.unobserve(i),r.get(i)===a&&r.delete(i),a.destroy(c?null:t)}}}}}export{O as getRenderer};