"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { beat, live } from "./store";

const noise = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const vert = /* glsl */ `
uniform float uTime; uniform float uBeat; uniform float uScroll; uniform vec2 uMouse;
varying vec3 vN; varying vec3 vView; varying float vD;
${noise}
float field(vec3 p){
  float n = snoise(p*0.85 + vec3(0.0, uTime*0.16, uTime*0.06));
  float n2 = snoise(p*2.1 - uTime*0.16)*0.18;
  // heart-ish asymmetry: a cleft on top and a tapered apex below
  float cleft = -0.22*smoothstep(0.55,1.0,p.y)*(1.0-smoothstep(0.0,0.45,abs(p.x)));
  float apex = 0.18*smoothstep(-0.2,-1.0,p.y)*(1.0-smoothstep(0.0,0.6,length(p.xz)));
  return (n+n2)*(0.2+uScroll*0.35) + uBeat*(0.10+0.08*n) + cleft + apex
       + 0.08*dot(normalize(p), normalize(vec3(uMouse, 0.6)));
}
void main(){
  vec3 p = position;
  vec3 dir = normalize(p);
  float d = field(dir);
  vec3 displaced = p + normal*d;
  // finite-difference normal
  float e = 0.012;
  vec3 t1 = normalize(cross(normal, vec3(0.0,1.0,0.0)+0.001));
  vec3 t2 = normalize(cross(normal, t1));
  vec3 a = (p + t1*e); vec3 b = (p + t2*e);
  vec3 pa = a + normalize(a)*field(normalize(a));
  vec3 pb = b + normalize(b)*field(normalize(b));
  vec3 nrm = normalize(cross(pa-displaced, pb-displaced));
  if (dot(nrm, normal) < 0.0) nrm = -nrm;
  vN = normalize(normalMatrix*nrm);
  vec4 mv = modelViewMatrix*vec4(displaced,1.0);
  vView = normalize(-mv.xyz);
  vD = d;
  gl_Position = projectionMatrix*mv;
}`;

const frag = /* glsl */ `
uniform float uTime; uniform float uBeat;
varying vec3 vN; varying vec3 vView; varying float vD;
void main(){
  vec3 n = normalize(vN);
  float fres = pow(1.0 - max(dot(n, vView), 0.0), 2.4);
  vec3 ink = vec3(0.05,0.035,0.03);
  vec3 blood = vec3(0.42,0.03,0.02);
  vec3 signal = vec3(1.0,0.24,0.13);
  vec3 bone = vec3(0.94,0.91,0.86);
  float k = smoothstep(-0.25, 0.35, vD);
  vec3 col = mix(ink, blood, k);
  col = mix(col, signal, smoothstep(0.15,0.55,vD) * (0.45 + uBeat*0.55));
  // key + rim light
  vec3 L = normalize(vec3(-0.5,0.8,0.6));
  float diff = max(dot(n,L),0.0);
  vec3 H = normalize(L + vView);
  float spec = pow(max(dot(n,H),0.0), 64.0);
  col += diff*0.18*signal + spec*0.55*bone;
  col += fres*mix(signal, bone, 0.35)*(0.9 + uBeat*0.8);
  // iridescent sheen on silhouette
  col += 0.12*fres*vec3(0.5+0.5*sin(uTime+vD*12.0), 0.3, 0.6+0.4*cos(uTime*0.7));
  gl_FragColor = vec4(col, 1.0);
}`;

function Heart() {
  const mesh = useRef<THREE.Mesh>(null!);
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uBeat: { value: 0 }, uScroll: { value: 0 }, uMouse: { value: new THREE.Vector2() } }),
    []
  );
  const { viewport, size } = useThree();
  const mobile = size.width < 900;

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const b = beat(t);
    uniforms.uTime.value = t;
    uniforms.uBeat.value += (b - uniforms.uBeat.value) * Math.min(1, dt * 24);
    uniforms.uScroll.value += (live.heroProgress - uniforms.uScroll.value) * 0.08;
    uniforms.uMouse.value.lerp(new THREE.Vector2(live.mx, live.my), 0.05);
    const m = mesh.current;
    const s = (mobile ? 0.85 : 0.82) * (1 + b * 0.045) * (1 - live.heroProgress * 0.35);
    m.scale.setScalar(s);
    m.rotation.y += dt * (0.12 + Math.abs(live.velocity) * 0.004);
    m.rotation.x = THREE.MathUtils.lerp(m.rotation.x, live.my * 0.25 + 0.15, 0.04);
    m.position.x = THREE.MathUtils.lerp(m.position.x, (mobile ? 0 : viewport.width * 0.31) + live.mx * 0.15, 0.05);
    m.position.y = THREE.MathUtils.lerp(m.position.y, (mobile ? 0.7 : 0.25) + live.heroProgress * 1.6, 0.08);
  });

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1.25, 72]} />
      <shaderMaterial vertexShader={vert} fragmentShader={frag} uniforms={uniforms} />
    </mesh>
  );
}

/** Orbiting "cells": a slow halo of points that bursts outward on every beat. */
function Cells({ count = 1400 }) {
  const ref = useRef<THREE.Points>(null!);
  const { positions, seeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 1.8 + Math.pow(Math.random(), 2) * 2.6;
      const a = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 0.9 * (r - 1.2);
      positions.set([Math.cos(a) * r, y, Math.sin(a) * r], i * 3);
      seeds[i] = Math.random();
    }
    return { positions, seeds };
  }, [count]);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uBeat: { value: 0 }, uPx: { value: 1 } }), []);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    uniforms.uTime.value = t;
    uniforms.uBeat.value = beat(t);
    uniforms.uPx.value = state.gl.getPixelRatio();
    const p = ref.current;
    p.rotation.y = t * 0.05;
    p.rotation.z = 0.35;
    p.position.x = THREE.MathUtils.lerp(p.position.x, state.size.width < 900 ? 0 : state.viewport.width * 0.31, 0.05);
    p.position.y = THREE.MathUtils.lerp(p.position.y, live.heroProgress * 2.2, 0.08);
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={uniforms}
        vertexShader={`
          uniform float uTime; uniform float uBeat; uniform float uPx; attribute float aSeed; varying float vA;
          void main(){
            vec3 p = position * (1.0 + uBeat*0.05*aSeed);
            p.y += sin(uTime*0.6 + aSeed*20.0)*0.06;
            vec4 mv = modelViewMatrix*vec4(p,1.0);
            gl_PointSize = (1.2 + aSeed*2.6) * uPx * (6.0 / -mv.z);
            vA = 0.25 + 0.75*aSeed;
            gl_Position = projectionMatrix*mv;
          }`}
        fragmentShader={`
          varying float vA; uniform float uBeat;
          void main(){
            float d = length(gl_PointCoord-0.5);
            float a = smoothstep(0.5,0.0,d)*vA*(0.35+uBeat*0.4);
            gl_FragColor = vec4(mix(vec3(1.0,0.35,0.2), vec3(0.95,0.9,0.85), vA), a);
          }`}
      />
    </points>
  );
}

export default function HeartScene() {
  return (
    <Canvas
      className="heart-canvas"
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 5.2], fov: 38 }}
    >
      <Heart />
      <Cells />
    </Canvas>
  );
}
