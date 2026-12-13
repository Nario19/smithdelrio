"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { gsap } from "gsap";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Group, OrthographicCamera, MeshStandardMaterial } from "three";
import { buildLevel, storey } from "./model";
import type { viewLabels } from "@/lib/view-mode";

type Props = {
  mode: keyof typeof viewLabels;
  replay:number;
  angle:number;
  reduced:boolean;
  onFailure:()=>void;
  onReady:()=>void;
};

function Structure({mode,angle,replay,reduced,onReady,onFailure}:Props) {
  const {camera,size,invalidate,gl} = useThree();
  const levels = useMemo(()=>Array.from({length:6},(_,i)=>buildLevel(i)),[]);
  const root = useRef<Group>(null);
  const white = useMemo(()=>new MeshStandardMaterial({color:"#f8f6ef",transparent:true,opacity:0,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),[]);
  useEffect(()=>()=>{white.dispose();},[white]);
  const plan = mode==="plan";

  useLayoutEffect(()=>{
    const ortho = camera as OrthographicCamera;
    ortho.zoom = Math.min(size.width/15.7,size.height/17.6);
    ortho.updateProjectionMatrix();
    invalidate();
  },[camera,size.width,size.height,invalidate]);

  useEffect(()=>{
    const canvas=gl.domElement;
    canvas.addEventListener("webglcontextlost",onFailure);
    const frame=requestAnimationFrame(onReady);
    return ()=>{
      cancelAnimationFrame(frame);
      canvas.removeEventListener("webglcontextlost",onFailure);
    };
  },[gl,onFailure,onReady]);

  useLayoutEffect(()=>{
    const group = root.current!;
    const children = group.children;
    const ctx = gsap.context(()=>{
      const timeline = gsap.timeline({onUpdate:invalidate});
      children.forEach((floor,i)=>{
        const y=i*storey-6;
        floor.position.y=y;
        floor.scale.y=1;
        if(!reduced) {
          timeline.fromTo(floor.scale,{y:.001},{y:1,duration:.55,ease:"power2.out"},i*.2);
          timeline.fromTo(floor.position,{y:-6},{y,duration:.55,ease:"power2.out"},i*.2);
        }
      });
      if(!reduced) timeline.fromTo(group.rotation,{y:.48},{y:0,duration:1.65,ease:"power2.inOut"},0);
      invalidate();
    });
    return ()=>ctx.revert();
  },[replay,reduced,invalidate]);

  useLayoutEffect(()=>{
    const end = mode==="materials" ? 0 : 1;
    const tween = gsap.to(white,{opacity:end,duration:reduced?0:.5,onUpdate:invalidate});
    invalidate();
    return ()=>{tween.kill();};
  },[mode,reduced,invalidate,white]);

  return <>
    <hemisphereLight intensity={1.65} color="#fffaf4" groundColor="#dfd9d2"/>
    <directionalLight position={[-7,11,9]} intensity={2.25} castShadow
      shadow-mapSize-width={1024} shadow-mapSize-height={1024}
      shadow-camera-left={-11} shadow-camera-right={11} shadow-camera-top={11}
      shadow-camera-bottom={-11} shadow-normalBias={.025}/>
    <group rotation={[0,angle,0]}><group ref={root}>
      {levels.map(({solid,lines},i)=>
        <group key={i} position={[0,i*storey-6,0]}>
          <mesh geometry={solid} castShadow={!plan} receiveShadow>
            {plan ? <meshBasicMaterial color="#f6eee6" polygonOffset polygonOffsetFactor={1} polygonOffsetUnits={1}/> : <meshStandardMaterial vertexColors roughness={.87}/>}
          </mesh>
          <mesh geometry={solid} visible={!plan} receiveShadow material={white}/>
          <lineSegments geometry={lines} visible={plan}>
            <lineBasicMaterial color="#47433e"/>
          </lineSegments>
        </group>)}
    </group></group>
    <OrbitControls makeDefault enablePan={false} enableZoom={false} enableDamping={!reduced}
      minPolarAngle={.75} maxPolarAngle={Math.PI/2} minAzimuthAngle={-1.14} maxAzimuthAngle={1.14}/>
  </>;
}

export default function Scene(props:Props) {
  return <Canvas orthographic frameloop="demand" shadows dpr={[1,1.5]}
    camera={{position:[10,5.8,18],near:.1,far:80}}
    gl={{antialias:true,alpha:true,powerPreference:"low-power"}}>
    <Structure {...props}/>
  </Canvas>;
}
