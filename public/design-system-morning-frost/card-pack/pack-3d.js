import * as THREE from './vendor/three.module.js';

// Editable procedural model: a puffed foil sleeve, separate tear strip, and three cards.
export async function createPack(host){
  await document.fonts.load('800 40px Manrope');
  const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.setClearColor(0x000000,0);renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;
  host.append(renderer.domElement);renderer.domElement.setAttribute('aria-hidden','true');
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(37,1,.1,30);
  camera.position.set(0,.08,6.6);
  scene.add(new THREE.HemisphereLight(0xf6fbff,0x769ac5,2.1));
  const key=new THREE.DirectionalLight(0xffffff,3.2);key.position.set(-3,4,5);scene.add(key);
  const rim=new THREE.DirectionalLight(0xb4d7ff,1.5);rim.position.set(3,-1,2);scene.add(rim);
  // A small studio environment supplies reflections; no external HDR file is needed.
  const studio=new THREE.Scene();studio.background=new THREE.Color(0xc8dced);
  function lightPanel(x,y,z,w,h){const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide}));p.position.set(x,y,z);p.lookAt(0,0,0);studio.add(p)}
  lightPanel(-3,2,3,1.6,6);lightPanel(3,0,2,.65,5);lightPanel(0,5,-1,4,2);
  const pmrem=new THREE.PMREMGenerator(renderer),env=pmrem.fromScene(studio,.06);
  scene.environment=env.texture;

  function printTexture(back=false){
    const c=document.createElement('canvas');c.width=768;c.height=1080;
    const g=c.getContext('2d');
    const grad=g.createLinearGradient(0,0,768,1080);
    grad.addColorStop(0,'#ddecf9');grad.addColorStop(.32,'#a8c7e9');grad.addColorStop(.68,'#759cd0');grad.addColorStop(1,'#b8d1ec');g.fillStyle=grad;g.fillRect(0,0,768,1080);
    // Printed flowing contours stay subtle; physical lighting supplies the shine.
    g.save();g.lineWidth=1.6;
    for(let i=0;i<20;i++){
      g.strokeStyle=`rgba(245,250,255,${.13+(i%3)*.035})`;g.beginPath();
      g.moveTo(-50,185+i*24);g.bezierCurveTo(260,40+i*24,520,730-i*10,840,440+i*21);g.stroke();
    }g.restore();
    g.fillStyle='#173655';g.font='800 60px Manrope';g.fillText('TagAlong',63,178);
    if(!back){
      // A clean travel mark, printed into the foil instead of floating UI decoration.
      g.save();g.translate(384,505);g.strokeStyle='#f5faff';g.lineWidth=4;
      g.beginPath();g.ellipse(0,0,176,176,0,0,Math.PI*2);g.stroke();
      g.globalAlpha=.6;g.beginPath();g.ellipse(0,0,94,176,-.3,0,Math.PI*2);g.stroke();
      g.beginPath();g.ellipse(0,0,176,59,-.3,0,Math.PI*2);g.stroke();g.globalAlpha=1;
      g.fillStyle='#f5faff';g.beginPath();g.moveTo(0,71);g.bezierCurveTo(-112,-30,-63,-100,0,-100);g.bezierCurveTo(63,-100,112,-30,0,71);g.fill();
      g.fillStyle='#759cd0';g.beginPath();g.arc(0,-35,24,0,Math.PI*2);g.fill();g.restore();
      g.fillStyle='#173655';g.font='800 108px Manrope';g.fillText('Wander.',56,879);
      g.font='600 24px Manrope';g.fillText('VOL. 01  /  5 PLACES',64,937);
    }else{g.font='600 29px Manrope';g.fillText('Keep. Pass. Maybe.',64,890)}
    for(const y of [0,999]){
      const seal=g.createLinearGradient(0,0,768,0);seal.addColorStop(0,'#9cbbde');seal.addColorStop(.33,'#e6f1fa');seal.addColorStop(.67,'#b3cbe5');seal.addColorStop(1,'#edf6ff');g.fillStyle=seal;g.fillRect(0,y,768,81);
      for(let x=0;x<768;x+=8){g.fillStyle='#17365513';g.fillRect(x,y,2,81);g.fillStyle='#ffffff40';g.fillRect(x+2,y,2,81)}
    }
    const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=renderer.capabilities.getMaxAnisotropy();return tex;
  }
  const frontTex=printTexture(),backTex=printTexture(true);
  const frontMaterial=new THREE.MeshPhysicalMaterial({map:frontTex,metalness:.34,roughness:.34,clearcoat:1,clearcoatRoughness:.24,envMapIntensity:.75,side:THREE.DoubleSide});
  const backMaterial=frontMaterial.clone();backMaterial.map=backTex;
  const model=new THREE.Group(),body=new THREE.Group(),strip=new THREE.Group();
  model.add(body,strip);scene.add(model);
  const halfW=1.12,halfH=1.64,cut=1.395;
  function surface(yMin,yMax,back=false){
    const wSegments=72,hSegments=Math.max(8,Math.ceil((yMax-yMin)*35));
    const geo=new THREE.PlaneGeometry(halfW*2,yMax-yMin,wSegments,hSegments);
    const pos=geo.attributes.position,uv=geo.attributes.uv;
    for(let i=0;i<pos.count;i++){
      let x=pos.getX(i),y=pos.getY(i)+(yMin+yMax)/2;
      const nx=x/halfW,ny=y/halfH;
      const radius=.065,dist=halfH-Math.abs(y);
      if(dist<radius){const edge=halfW-radius+Math.sqrt(Math.max(0,radius*radius-(radius-dist)**2));x=nx*edge}
      const seal=Math.abs(y)>1.395;
      let z=.022+.19*Math.pow(Math.max(0,1-nx*nx),.75)*Math.pow(Math.max(0,1-Math.pow(ny,8)),1.15);
      if(seal)z=.019+.008*Math.sin(x*105);
      else z+=.016*Math.sin(x*23+y*4)*Math.pow(Math.abs(nx),5)+.008*Math.sin(y*17+x*3)*Math.pow(Math.abs(ny),5);
      pos.setXYZ(i,x,y,back?-z:z);uv.setXY(i,back?1-(nx+1)/2:(nx+1)/2,(y+halfH)/(2*halfH));
    }
    geo.computeVertexNormals();
    return new THREE.Mesh(geo,back?backMaterial:frontMaterial);
  }
  body.add(surface(-halfH,cut),surface(-halfH,cut,true));
  strip.add(surface(cut,halfH),surface(cut,halfH,true));
  // Slim paper cards sit inside the wrapper and rise during the opening.
  const cards=new THREE.Group();model.add(cards);
  const shape=new THREE.Shape(),w=1.98,h=2.95,r=.085;
  shape.moveTo(-w/2+r,-h/2);shape.lineTo(w/2-r,-h/2);shape.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);shape.lineTo(w/2,h/2-r);shape.quadraticCurveTo(w/2,h/2,w/2-r,h/2);shape.lineTo(-w/2+r,h/2);shape.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);shape.lineTo(-w/2,-h/2+r);shape.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);
  const cardGeo=new THREE.ExtrudeGeometry(shape,{depth:.014,bevelEnabled:true,bevelSize:.009,bevelThickness:.009,bevelSegments:3,steps:1});
  for(let i=0;i<3;i++){const m=new THREE.Mesh(cardGeo,new THREE.MeshStandardMaterial({color:[0xf5f5f5,0xddedf9,0xc4d9ef][i],roughness:.6}));m.position.z=-.085-i*.025;m.rotation.z=(i-1)*.02;cards.add(m)}
  model.rotation.set(.06,-.22,-.08);
  let targetX=0,targetY=0,last=performance.now(),openingAt=null,raf=0;
  let onScreen=false;
  new IntersectionObserver(([entry])=>{onScreen=entry.isIntersecting}).observe(host);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function size(){const {width,height}=host.getBoundingClientRect();if(!width||!height)return;renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix()}
  new ResizeObserver(size).observe(host);size();
  host.addEventListener('pointermove',e=>{const b=host.getBoundingClientRect();targetY=((e.clientX-b.left)/b.width-.5)*.35;targetX=((e.clientY-b.top)/b.height-.5)*.15});
  host.addEventListener('pointerleave',()=>{targetX=targetY=0});
  function draw(now){
    raf=requestAnimationFrame(draw);
    if(document.hidden||!onScreen||host.closest('[hidden]')){last=now;return}
    const dt=Math.min((now-last)/1000,.05);last=now;const t=now/1000;
    if(openingAt!==null){
      const p=Math.min((now-openingAt)/700,1),ease=1-Math.pow(1-p,3);
      strip.position.set(-ease*.7,ease*1.4,ease*.1);strip.rotation.z=ease*.42;
      body.position.y=-Math.max(0,p-.13)*4;body.rotation.z=-p*.13;
      cards.position.y=ease*.32;cards.rotation.z=-ease*.06;
    }else{
      model.rotation.y+=(-.22+((reduced.matches||host.dataset.motion==='still')?0:targetY+Math.sin(t*.65)*.035)-model.rotation.y)*Math.min(dt*7,1);
      model.rotation.x+=(.06+((reduced.matches||host.dataset.motion==='still')?0:targetX)-model.rotation.x)*Math.min(dt*7,1);
      model.position.y=(reduced.matches||host.dataset.motion==='still')?0:Math.sin(t*1.15)*.035;
    }
    renderer.render(scene,camera);
  }
  draw(performance.now());host.classList.add('ready');host.dataset.model='three-dimensional-foil';
  return{
    open(){openingAt=performance.now()},
    reset(){openingAt=null;strip.position.set(0,0,0);strip.rotation.set(0,0,0);body.position.set(0,0,0);body.rotation.set(0,0,0);cards.position.set(0,0,0);cards.rotation.set(0,0,0);size()}
  };
}
