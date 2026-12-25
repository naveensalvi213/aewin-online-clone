import{a as e,i as t,r as n}from"./index-B4tNBENG.js";import{i as r,n as i,r as a,t as o}from"./Triangle-DhN_NCV1.js";var s=new Uint8Array(4);function c(e){return(e&e-1)==0}var l=1,u=class{constructor(e,{image:t,target:n=e.TEXTURE_2D,type:r=e.UNSIGNED_BYTE,format:i=e.RGBA,internalFormat:a=i,wrapS:o=e.CLAMP_TO_EDGE,wrapT:s=e.CLAMP_TO_EDGE,wrapR:c=e.CLAMP_TO_EDGE,generateMipmaps:u=n===(e.TEXTURE_2D||e.TEXTURE_CUBE_MAP),minFilter:d=u?e.NEAREST_MIPMAP_LINEAR:e.LINEAR,magFilter:f=e.LINEAR,premultiplyAlpha:p=!1,unpackAlignment:m=4,flipY:h=n==(e.TEXTURE_2D||e.TEXTURE_3D),anisotropy:g=0,level:_=0,width:v,height:y=v,length:b=1}={}){this.gl=e,this.id=l++,this.image=t,this.target=n,this.type=r,this.format=i,this.internalFormat=a,this.minFilter=d,this.magFilter=f,this.wrapS=o,this.wrapT=s,this.wrapR=c,this.generateMipmaps=u,this.premultiplyAlpha=p,this.unpackAlignment=m,this.flipY=h,this.anisotropy=Math.min(g,this.gl.renderer.parameters.maxAnisotropy),this.level=_,this.width=v,this.height=y,this.length=b,this.texture=this.gl.createTexture(),this.store={image:null},this.glState=this.gl.renderer.state,this.state={},this.state.minFilter=this.gl.NEAREST_MIPMAP_LINEAR,this.state.magFilter=this.gl.LINEAR,this.state.wrapS=this.gl.REPEAT,this.state.wrapT=this.gl.REPEAT,this.state.anisotropy=0}bind(){this.glState.textureUnits[this.glState.activeTextureUnit]!==this.id&&(this.gl.bindTexture(this.target,this.texture),this.glState.textureUnits[this.glState.activeTextureUnit]=this.id)}update(e=0){let t=!(this.image===this.store.image&&!this.needsUpdate);if((t||this.glState.textureUnits[e]!==this.id)&&(this.gl.renderer.activeTexture(e),this.bind()),t){if(this.needsUpdate=!1,this.flipY!==this.glState.flipY&&(this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL,this.flipY),this.glState.flipY=this.flipY),this.premultiplyAlpha!==this.glState.premultiplyAlpha&&(this.gl.pixelStorei(this.gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,this.premultiplyAlpha),this.glState.premultiplyAlpha=this.premultiplyAlpha),this.unpackAlignment!==this.glState.unpackAlignment&&(this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,this.unpackAlignment),this.glState.unpackAlignment=this.unpackAlignment),this.minFilter!==this.state.minFilter&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_MIN_FILTER,this.minFilter),this.state.minFilter=this.minFilter),this.magFilter!==this.state.magFilter&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_MAG_FILTER,this.magFilter),this.state.magFilter=this.magFilter),this.wrapS!==this.state.wrapS&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_WRAP_S,this.wrapS),this.state.wrapS=this.wrapS),this.wrapT!==this.state.wrapT&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_WRAP_T,this.wrapT),this.state.wrapT=this.wrapT),this.wrapR!==this.state.wrapR&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_WRAP_R,this.wrapR),this.state.wrapR=this.wrapR),this.anisotropy&&this.anisotropy!==this.state.anisotropy&&(this.gl.texParameterf(this.target,this.gl.renderer.getExtension(`EXT_texture_filter_anisotropic`).TEXTURE_MAX_ANISOTROPY_EXT,this.anisotropy),this.state.anisotropy=this.anisotropy),this.image){if(this.image.width&&(this.width=this.image.width,this.height=this.image.height),this.target===this.gl.TEXTURE_CUBE_MAP)for(let e=0;e<6;e++)this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X+e,this.level,this.internalFormat,this.format,this.type,this.image[e]);else if(ArrayBuffer.isView(this.image))this.target===this.gl.TEXTURE_2D?this.gl.texImage2D(this.target,this.level,this.internalFormat,this.width,this.height,0,this.format,this.type,this.image):(this.target===this.gl.TEXTURE_2D_ARRAY||this.target===this.gl.TEXTURE_3D)&&this.gl.texImage3D(this.target,this.level,this.internalFormat,this.width,this.height,this.length,0,this.format,this.type,this.image);else if(this.image.isCompressedTexture)for(let e=0;e<this.image.length;e++)this.gl.compressedTexImage2D(this.target,e,this.internalFormat,this.image[e].width,this.image[e].height,0,this.image[e].data);else this.target===this.gl.TEXTURE_2D?this.gl.texImage2D(this.target,this.level,this.internalFormat,this.format,this.type,this.image):this.gl.texImage3D(this.target,this.level,this.internalFormat,this.width,this.height,this.length,0,this.format,this.type,this.image);this.generateMipmaps&&(!this.gl.renderer.isWebgl2&&(!c(this.image.width)||!c(this.image.height))?(this.generateMipmaps=!1,this.wrapS=this.wrapT=this.gl.CLAMP_TO_EDGE,this.minFilter=this.gl.LINEAR):this.gl.generateMipmap(this.target)),this.onUpdate&&this.onUpdate()}else if(this.target===this.gl.TEXTURE_CUBE_MAP)for(let e=0;e<6;e++)this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,this.gl.RGBA,1,1,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,s);else this.width?this.target===this.gl.TEXTURE_2D?this.gl.texImage2D(this.target,this.level,this.internalFormat,this.width,this.height,0,this.format,this.type,null):this.gl.texImage3D(this.target,this.level,this.internalFormat,this.width,this.height,this.length,0,this.format,this.type,null):this.gl.texImage2D(this.target,0,this.gl.RGBA,1,1,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,s);this.store.image=this.image}}},d=e(t(),1),f=n(),p=`#version 300 es
in vec2 position;
in vec2 uv;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`,m=`#version 300 es
precision highp float;

uniform sampler2D uTextTexture;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uPointerActive;
uniform float uTime;
uniform float uWarpStrength;
uniform float uWarpScale;
uniform float uSpeed;
uniform float uPointerInfluence;
uniform float uPointerStrength;
uniform float uRefraction;
uniform float uRipple;
uniform float uMotion;

in vec2 vUv;
out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));

  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 4; i++) {
    value += amplitude * noise(p);
    p *= 2.02;
    amplitude *= 0.5;
  }
  return value;
}

vec4 sampleText(vec2 uv) {
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    return vec4(0.0);
  }
  return texture(uTextTexture, uv);
}

void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  float time = uTime * uSpeed;
  float scale = max(uWarpScale, 0.001);

  vec2 drift = vec2(time * 0.055, -time * 0.045);
  float n1 = fbm(uv * scale * 3.1 + drift);
  float n2 = fbm((uv + 19.17) * scale * 3.4 - drift.yx);
  vec2 ambient = (vec2(n1, n2) - 0.5) * uWarpStrength * 0.045 * uMotion;

  vec2 pointerDelta = uv - uPointer;
  vec2 aspectDelta = vec2(pointerDelta.x * aspect, pointerDelta.y);
  float dist = length(aspectDelta);
  float radius = max(uPointerInfluence, 0.001);
  float t = clamp(dist / radius, 0.0, 1.0);
  float lens = smoothstep(radius, 0.0, dist) * uPointerActive;
  float bulge = t * (1.0 - t) * (1.0 - t) * 6.75 * uPointerActive;
  vec2 dir = dist > 0.0001 ? vec2(aspectDelta.x / aspect, aspectDelta.y) / dist : vec2(0.0);

  float rippleWave = sin(dist * 28.0 - time * 4.2) * 0.5 + 0.5;
  float rippleRing = (rippleWave - 0.5) * uRipple;
  vec2 pointerWarp = -dir * bulge * uPointerStrength * 0.045;
  pointerWarp += dir * rippleRing * bulge * uPointerStrength * 0.016;

  vec2 displaced = uv + ambient + pointerWarp;
  vec2 splitDir = ambient + pointerWarp;
  float splitLen = length(splitDir);
  splitDir = splitLen > 0.00001 ? splitDir / splitLen : vec2(0.7071, 0.7071);
  vec2 split = splitDir * uRefraction * 0.16 * (0.35 + lens * 1.65);

  vec4 base = sampleText(displaced);
  float r = sampleText(displaced + split).r;
  float g = base.g;
  float b = sampleText(displaced - split).b;
  float a = max(max(sampleText(displaced + split).a, base.a), sampleText(displaced - split).a);

  vec3 color = vec3(r, g, b) + lens * base.a * 0.055;
  fragColor = vec4(color, a);
}
`,h=e=>typeof e==`number`?`${e}px`:e,g=(e,t,n)=>{let r=Array.from(t);return r.reduce((t,n)=>t+e.measureText(n).width,0)+Math.max(0,r.length-1)*n},_=(e,t,n,r,i)=>{let a=Array.from(t),o=n-g(e,t,i)/2;a.forEach((t,n)=>{e.fillText(t,o,r),o+=e.measureText(t).width+(n===a.length-1?0:i)})},v=({container:e,width:t,height:n,dpr:r,props:i})=>{let a=document.createElement(`canvas`);a.width=Math.max(1,Math.floor(t*r)),a.height=Math.max(1,Math.floor(n*r));let o=a.getContext(`2d`);if(!o)return a;let s=document.createElement(`span`);s.textContent=i.text,Object.assign(s.style,{position:`absolute`,visibility:`hidden`,pointerEvents:`none`,whiteSpace:`pre`,inset:`0 auto auto 0`,fontFamily:i.fontFamily,fontSize:h(i.fontSize),fontWeight:String(i.fontWeight),letterSpacing:h(i.letterSpacing),lineHeight:typeof i.lineHeight==`number`?String(i.lineHeight):i.lineHeight}),e.appendChild(s);let c=window.getComputedStyle(s),l=parseFloat(c.fontSize)||96,u=c.fontFamily||`sans-serif`,d=c.fontWeight||String(i.fontWeight),f=c.letterSpacing===`normal`?0:parseFloat(c.letterSpacing)||0,p=parseFloat(c.lineHeight);Number.isFinite(p)||(p=l*(typeof i.lineHeight==`number`?i.lineHeight:.92)),s.remove(),o.setTransform(r,0,0,r,0,0),o.clearRect(0,0,t,n),o.textAlign=`left`,o.textBaseline=`middle`,o.fillStyle=i.color,o.imageSmoothingEnabled=!0,o.imageSmoothingQuality=`high`;let m=String(i.text||``).split(`
`),v=()=>{o.font=`${d} ${l}px ${u}`};v();let y=t*.86,b=n*.78,x=Math.max(...m.map(e=>g(o,e,f)),1),S=Math.max(p*m.length,1),C=Math.min(1,y/x,b/S);C<1&&(l*=C,f*=C,p*=C,v());let w=n/2-p*(m.length-1)/2;return m.forEach((e,n)=>_(o,e,t/2,w+n*p,f)),a},y=(e,t)=>{let n=e.uniforms;n.uWarpStrength.value=t.warpStrength,n.uWarpScale.value=t.warpScale,n.uSpeed.value=t.speed,n.uPointerInfluence.value=t.pointerInfluence,n.uPointerStrength.value=t.pointerStrength,n.uRefraction.value=t.refraction,n.uRipple.value=+!!t.ripple},b=({text:e=`Bend the moment`,color:t=`#f8f5ff`,warpStrength:n=.08,warpScale:s=1.7,speed:c=.55,pointerInfluence:l=.42,pointerStrength:h=.38,refraction:g=.018,ripple:_=!0,fontSize:b=`clamp(3rem, 10vw, 9rem)`,fontWeight:x=800,fontFamily:S=`inherit`,letterSpacing:C=`-0.06em`,lineHeight:w=.9,className:T=``,style:E})=>{let D=(0,d.useRef)(null),O=(0,d.useRef)({text:e,color:t,fontSize:b,fontWeight:x,fontFamily:S,letterSpacing:C,lineHeight:w,warpStrength:n,warpScale:s,speed:c,pointerInfluence:l,pointerStrength:h,refraction:g,ripple:_}),k=(0,d.useRef)(null);return(0,d.useEffect)(()=>{O.current={text:e,color:t,fontSize:b,fontWeight:x,fontFamily:S,letterSpacing:C,lineHeight:w,warpStrength:n,warpScale:s,speed:c,pointerInfluence:l,pointerStrength:h,refraction:g,ripple:_},k.current&&(y(k.current.program,O.current),k.current.rasterize())},[e,t,b,x,S,C,w,n,s,c,l,h,g,_]),(0,d.useEffect)(()=>{let e=D.current;if(!e||typeof window>`u`)return;let t,n,s,c,l,d,f,h,g=0,_=!1,b=!1,x=!0,S=!document.hidden,C=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches??!1,w=0,T={x:.5,y:.5,tx:.5,ty:.5,active:0,activeTarget:0},E=performance.now();try{t=new a({webgl:2,alpha:!0,premultipliedAlpha:!1,antialias:!0,dpr:Math.min(window.devicePixelRatio||1,2)}),n=t.gl}catch(e){console.warn(`WarpText: WebGL could not be initialized.`,e);return}n.clearColor(0,0,0,0);let A=n.canvas;A.style.position=`absolute`,A.style.inset=`0`,A.style.width=`100%`,A.style.height=`100%`,A.style.display=`block`,A.setAttribute(`aria-hidden`,`true`),e.appendChild(A),d=new u(n,{generateMipmaps:!1,minFilter:n.LINEAR,magFilter:n.LINEAR,wrapS:n.CLAMP_TO_EDGE,wrapT:n.CLAMP_TO_EDGE}),c=new o(n),s=new r(n,{vertex:p,fragment:m,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTextTexture:{value:d},uResolution:{value:new Float32Array([1,1])},uPointer:{value:new Float32Array([.5,.5])},uPointerActive:{value:0},uTime:{value:0},uWarpStrength:{value:O.current.warpStrength},uWarpScale:{value:O.current.warpScale},uSpeed:{value:O.current.speed},uPointerInfluence:{value:O.current.pointerInfluence},uPointerStrength:{value:O.current.pointerStrength},uRefraction:{value:O.current.refraction},uRipple:{value:+!!O.current.ripple},uMotion:{value:+!C}}}),l=new i(n,{geometry:c,program:s});let j=()=>{_||b||t.render({scene:l})},M=async()=>{let t=++w;if(document.fonts?.ready)try{await document.fonts.ready}catch{}if(_||b||t!==w)return;let n=e.getBoundingClientRect();if(n.width<=0||n.height<=0)return;let r=Math.min(window.devicePixelRatio||1,2),i=v({container:e,width:n.width,height:n.height,dpr:r,props:O.current});d.image=i,d.needsUpdate=!0,j()},N=()=>{if(_||b)return;let r=e.getBoundingClientRect();r.width<=0||r.height<=0||(t.dpr=Math.min(window.devicePixelRatio||1,2),t.setSize(r.width,r.height),s.uniforms.uResolution.value[0]=n.drawingBufferWidth,s.uniforms.uResolution.value[1]=n.drawingBufferHeight,M())},P=e=>{if(e.pointerType===`touch`)return;let t=A.getBoundingClientRect();t.width<=0||t.height<=0||(T.tx=(e.clientX-t.left)/t.width,T.ty=1-(e.clientY-t.top)/t.height,T.activeTarget=1)},F=()=>{T.activeTarget=0},I=e=>{e.preventDefault(),b=!0,g&&cancelAnimationFrame(g),g=0},L=()=>{S=!document.hidden,S&&x&&!g&&(g=requestAnimationFrame(B)),!S&&g&&(cancelAnimationFrame(g),g=0)},R=window.matchMedia?.(`(prefers-reduced-motion: reduce)`),z=e=>{C=e.matches,s.uniforms.uMotion.value=+!C,j()},B=e=>{if(_||b)return;let t=(e-E)*.001,n=.5+Math.sin(t*.33)*.12,r=.5+Math.cos(t*.27)*.1,i=T.activeTarget>0?T.tx:n,a=T.activeTarget>0?T.ty:r,o=T.activeTarget>0?.12:.035;T.x+=(i-T.x)*o,T.y+=(a-T.y)*o,T.active+=((T.activeTarget>0?1:.18)-T.active)*.06,s.uniforms.uPointer.value[0]=T.x,s.uniforms.uPointer.value[1]=T.y,s.uniforms.uPointerActive.value=C?T.active*.35:T.active,s.uniforms.uTime.value=C?0:t,j(),g=requestAnimationFrame(B)};return f=new ResizeObserver(N),f.observe(e),h=new IntersectionObserver(([e])=>{x=e.isIntersecting,x&&S&&!g&&(g=requestAnimationFrame(B)),!x&&g&&(cancelAnimationFrame(g),g=0)},{threshold:0}),h.observe(e),A.addEventListener(`pointermove`,P),A.addEventListener(`pointerleave`,F),A.addEventListener(`webglcontextlost`,I,!1),document.addEventListener(`visibilitychange`,L),R?.addEventListener(`change`,z),y(s,O.current),k.current={program:s,rasterize:M},N(),g=requestAnimationFrame(B),()=>{if(_=!0,k.current=null,g&&cancelAnimationFrame(g),f?.disconnect(),h?.disconnect(),A.removeEventListener(`pointermove`,P),A.removeEventListener(`pointerleave`,F),A.removeEventListener(`webglcontextlost`,I),document.removeEventListener(`visibilitychange`,L),R?.removeEventListener(`change`,z),!b)try{d?.texture&&n.deleteTexture(d.texture),c?.remove?.(),s?.remove?.(),n.getExtension(`WEBGL_lose_context`)?.loseContext()}catch{}A.parentNode===e&&e.removeChild(A)}},[]),(0,f.jsx)(`div`,{ref:D,className:`warp-text ${T}`.trim(),style:E,role:`img`,"aria-label":e})};export{b as default};