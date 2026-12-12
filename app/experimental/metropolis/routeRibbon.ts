import * as THREE from "three";

// The front of the loop carries Marcell's three stops. The return side is
// unprinted, so the lettering never appears backwards during the fly-through.
function itinerary() {
  const strip = document.createElement("canvas");
  strip.width = 4096;
  strip.height = 104;
  const ink = strip.getContext("2d")!;
  ink.fillStyle="#fff";
  ink.font="600 38px Helvetica Neue, Arial, sans-serif";
  ink.textAlign="center";
  ink.textBaseline="middle";
  ink.letterSpacing="2px";
  for (const [i,label] of ["HUNGARY","DENMARK","SINGAPORE"].entries()) {
    const x = 2048 + (i-1)*388;
    ink.fillText(label,x,54);
    if (i===2) continue;
    const mid=x+194;
    ink.beginPath();
    ink.moveTo(mid-44,52);
    ink.lineTo(mid+40,52);
    ink.moveTo(mid+22,34);
    ink.lineTo(mid+40,52);
    ink.lineTo(mid+22,70);
    ink.lineWidth=4;
    ink.strokeStyle="#fff";
    ink.stroke();
  }
  const texture=new THREE.CanvasTexture(strip);
  texture.anisotropy=4;
  return texture;
}

const vertexShader = `
  varying vec3 world;
  varying vec2 vUv;
  varying vec3 vNormal;
  uniform float unwinding;
  void main(){
    float a = (uv.x - .5) * 6.2831853;
    float edge = (uv.y - .5) * .165;
    float twist = sin(a*2.) * (.26 + unwinding);
    float radius = 1. + edge * sin(twist);
    vec3 pos = vec3(sin(a)*radius, edge*cos(twist) + .09*sin(2.*a) + unwinding*.32*sin(a*3.),cos(a)*radius*.72);
    vNormal = normalize(normalMatrix * vec3(sin(a)*cos(twist),-sin(twist),cos(a)*cos(twist)));
    world = (modelMatrix * vec4(pos,1.)).xyz;
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos,1.);
  }
`;
const fragmentShader = `
  varying vec3 world;
  varying vec2 vUv;
  varying vec3 vNormal;
  uniform sampler2D printMap;
  uniform sampler2D matte;
  uniform vec4 cutout;
  uniform float light;
  void main(){
    // Clip only the part of the loop behind the cutout.
    vec2 st = (world.xy-cutout.xy) / cutout.zw + .5;
    if(world.z < 0. && all(greaterThanEqual(st,vec2(0.))) && all(lessThanEqual(st,vec2(1.))) && texture2D(matte,st).a>.45) discard;
    vec3 n=normalize(vNormal);
    float edge = min(vUv.y,1.-vUv.y);
    float glint = pow(abs(sin(n.x*3.6 + n.z*1.3 + light)),18.);
    float rim = pow(1.-abs(n.z),2.);
    vec3 blue = mix(vec3(.025,.19,.78),vec3(.035,.47,1.),.8*vUv.y+.14*n.x);
    blue += vec3(.11,.19,.17)*glint + rim*vec3(.22,.37,.32);
    if(!gl_FrontFacing) blue *= vec3(.65,.66,.86);
    blue = mix(blue,vec3(.76,.96,1.),.87*(1.-smoothstep(.009,.035,edge)));
    float lettering = texture2D(printMap,vUv).a;
    gl_FragColor = vec4(mix(blue,vec3(1.),lettering),1.);
  }
`;

export function createRoute(canvas:HTMLCanvasElement, portrait:HTMLImageElement){
  const gl=canvas.getContext("webgl2",{alpha:true,antialias:true,powerPreference:"low-power"});
  if (!gl) return;
  const renderer=new THREE.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
  const camera=new THREE.OrthographicCamera(-1,1,1,-1,1,10000);
  camera.position.z=4000;
  const scene=new THREE.Scene();
  const matte = new THREE.Texture(portrait);
  const cutout = new THREE.Vector4();
  const printMap=itinerary();
  const uniforms={matte:{value:matte},cutout:{value:cutout},printMap:{value:printMap},light:{value:0},unwinding:{value:0}};
  const ribbon=new THREE.Mesh(new THREE.PlaneGeometry(1,1,256,3),new THREE.ShaderMaterial({
    uniforms,vertexShader,fragmentShader,side:THREE.DoubleSide
  }));
  ribbon.frustumCulled=false;
  scene.add(ribbon);
  const ready=()=>{matte.needsUpdate=true};
  portrait.addEventListener("load",ready);
  if(portrait.complete)ready();
  let radius=0, lift=0;
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    const box=portrait.parentElement!;
    const pw=box.offsetWidth,ph=box.offsetHeight;
    const cx=box.offsetLeft-w/2;
    const cy=(ph-h)/2;
    cutout.set(cx,cy,pw,ph);
    radius=Math.min(pw*.755,w*.44);
    lift=ph*.10;
    Object.assign(camera,{left:-w/2,right:w/2,top:h/2,bottom:-h/2});
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(2,devicePixelRatio,Math.sqrt(3300000/(w*h))));
    renderer.setSize(w,h,false);
  }
  const watch=new ResizeObserver(resize);
  watch.observe(canvas);
  watch.observe(portrait);
  resize();
  return {
    draw(t:number,p:number,x:number,y:number,enter:number){
      if(!portrait.naturalWidth)return;
      const sweep=THREE.MathUtils.smootherstep(p,.12,.74);
      const rise=1-enter;
      const angle= .215 + .028*Math.sin(t*.65) - y*.09;
      ribbon.rotation.set(.43+.04*Math.cos(t*.68)+y*.08+sweep*1.32,
        .065*Math.sin(t*.5)+x*.15+rise*.93+sweep*1.65, angle-.76*sweep,"ZXY");
      ribbon.position.set(cutout.x - sweep*radius*1.12,
        cutout.y-lift-rise*radius*1.38+sweep*radius*.6,sweep*radius*.5);
      ribbon.scale.setScalar(radius*(1-.36*rise+2.6*sweep));
      uniforms.light.value=t*.45+x;
      uniforms.unwinding.value=sweep;
      renderer.render(scene,camera);
    },
    dispose(){
      watch.disconnect();
      portrait.removeEventListener("load",ready);
      ribbon.geometry.dispose();
      ribbon.material.dispose();
      matte.dispose();
      printMap.dispose();
      renderer.dispose();
    }
  };
}
