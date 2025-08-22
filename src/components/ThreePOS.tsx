'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
export default function ThreePOS(){
  const ref = useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(!ref.current) return;
    const c=ref.current; const scene=new THREE.Scene();
    const height=Math.max(260,Math.min(420,Math.round(c.clientWidth*0.6)));
    const cam=new THREE.PerspectiveCamera(60,c.clientWidth/height,0.1,1000); cam.position.set(2,2,3);
    const r=new THREE.WebGLRenderer({antialias:true,alpha:true}); r.setPixelRatio(Math.min(window.devicePixelRatio,2)); r.setSize(c.clientWidth,height); c.appendChild(r.domElement);
    const light=new THREE.HemisphereLight(0xffffff,0x444444,1.2); scene.add(light);
    const mat=new THREE.MeshStandardMaterial({metalness:.2,roughness:.6});
    const screen=new THREE.Mesh(new THREE.BoxGeometry(2.2,1.4,.1),mat); screen.position.y=1.2; scene.add(screen);
    const stand=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,1,16),mat); stand.position.y=.5; scene.add(stand);
    const base=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.1,32),mat); scene.add(base);
    let id:number; const anim=()=>{ screen.rotation.y+=.01; r.render(scene,cam); id=requestAnimationFrame(anim); }; anim();
    const ro=new ResizeObserver(entries=>{
      for(const entry of entries){
        const w=entry.contentRect.width; const h=Math.max(220,Math.min(440,Math.round(w*0.6)));
        r.setSize(w,h); cam.aspect=w/h; cam.updateProjectionMatrix();
      }
    });
    ro.observe(c);
    return ()=>{ cancelAnimationFrame(id); ro.disconnect(); c.removeChild(r.domElement); r.dispose(); };
  },[]);
  return <div ref={ref} className="card" style={{width:'100%'}} />;
}
