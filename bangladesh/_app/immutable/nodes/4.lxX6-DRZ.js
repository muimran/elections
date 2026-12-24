const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["../chunks/BrqFEEHG.js","../chunks/DL1GCKva.js"])))=>i.map(i=>d[i]);
import{_ as me}from"../chunks/C1FmrZbK.js";import{a as B,f as xt,b as ue}from"../chunks/BAI0cBj6.js";import"../chunks/DEPsieSj.js";import{o as He}from"../chunks/DT4il7Xk.js";import{a3 as Oe,a4 as he,a5 as Ne,g as m,a6 as j,a7 as x,a8 as Ue,Z as Be,a9 as je,aa as W,ab as G,L as y,ac as We}from"../chunks/BJ9ZFM0G.js";import{s as pe,e as Ge}from"../chunks/CrVWaw9v.js";import{i as de}from"../chunks/BoGFxw6r.js";import{h as $e,s as qe}from"../chunks/cS0C5h6H.js";import{s as fe}from"../chunks/Bos0JBBW.js";import{b as Ke}from"../chunks/CD9z3KpL.js";import{i as Xe}from"../chunks/B05Mr4fL.js";import{A as Ze}from"../chunks/B9MXSYWX.js";var Ye=xt(`<meta name="description" content="Every one of Bangladesh's 41,250 polling centres plotted in 3D: altitude is voter turnout, colour is the winning alliance. Switch to a distribution view of turnout across the country."/> <meta name="author" content="Muhammad Imran"/> <link rel="canonical" href="https://muhammadimran.com/elections/bangladesh/3d/"/> <meta property="og:type" content="website"/> <meta property="og:site_name" content="Muhammad Imran"/> <meta property="og:title" content="Voter Turnout in 3D — Bangladesh National Election 2026"/> <meta property="og:description" content="41,250 polling centres in 3D: altitude is turnout, colour is the winning alliance."/> <meta property="og:url" content="https://muhammadimran.com/elections/bangladesh/3d/"/> <meta property="og:image" content="https://muhammadimran.com/elections/bangladesh/og-election-map.png?v=2"/> <meta property="og:image:width" content="1200"/> <meta property="og:image:height" content="630"/> <meta name="twitter:card" content="summary_large_image"/> <meta name="twitter:title" content="Voter Turnout in 3D — Bangladesh National Election 2026"/> <meta name="twitter:image" content="https://muhammadimran.com/elections/bangladesh/og-election-map.png?v=2"/>`,1),Qe=ue('<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8.5"></circle><path d="M11 2.5 C8.2 5.5 7 8.1 7 11 C7 13.9 8.2 16.5 11 19.5"></path><path d="M11 2.5 C13.8 5.5 15 8.1 15 11 C15 13.9 13.8 16.5 11 19.5"></path><path d="M2.6 8 Q11 6.4 19.4 8"></path><path d="M2.6 14 Q11 15.6 19.4 14"></path></svg>'),Je=ue('<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"><path d="M1 19.5 C2.5 19.5 4.5 19 6 16 C7.5 13 8.5 5.5 11 4.5 C13.5 5.5 14.5 13 16 16 C17.5 19 19.5 19.5 21 19.5"></path><line x1="1" y1="19.5" x2="21" y2="19.5" stroke-width="0.7" stroke-opacity="0.45"></line></svg>'),to=xt('<p class="caption svelte-1jo6gb0">Altitude is turnout · colour is the winning alliance</p> <p class="hint svelte-1jo6gb0">Drag · scroll · right-drag to pan · arrow keys to orbit</p> <p class="debug svelte-1jo6gb0"> </p> <button class="hist-btn svelte-1jo6gb0"><!></button>',1),eo=xt('<div class="wrap svelte-1jo6gb0"><div class="stage svelte-1jo6gb0"></div> <div class="hud svelte-1jo6gb0"><h1 class="svelte-1jo6gb0">Voter turnout in 3D</h1> <p class="status svelte-1jo6gb0"> </p> <!></div></div>');function uo(ge,ve){Oe(ve,!1);let w=y(),at=y("Loading centres…"),Mt=y(!1),yt=y(0),At=y(0),Tt=y(0),Et=y(0),L=y(1),St=y(null),nt=y(!1);const $=30.6,we=90;He(()=>{let g=!1,A;return(async()=>{const n=await me(()=>import("../chunks/DL1GCKva.js"),[],import.meta.url),{OrbitControls:ct}=await me(async()=>{const{OrbitControls:t}=await import("../chunks/BrqFEEHG.js");return{OrbitControls:t}},__vite__mapDeps([0,1]),import.meta.url),c=await(await fetch(`${Ze}/api/stations/turnout3d`)).json();if(g)return;c.count,x(at,`${c.count.toLocaleString()} centres`),x(Mt,!0);const P=new n.Scene;P.background=new n.Color(724500);const e=new n.PerspectiveCamera(45,m(w).clientWidth/m(w).clientHeight,.1,500);e.position.set(0,231,0),e.lookAt(0,0,0);const p=new n.WebGLRenderer({antialias:!1});p.setPixelRatio(Math.min(window.devicePixelRatio,2)),p.setSize(m(w).clientWidth,m(w).clientHeight),m(w).appendChild(p.domElement);const a=new ct(e,p.domElement);a.enableDamping=!0,a.dampingFactor=.08,a.minDistance=.1;const q=(t,o)=>{const i=[...t].sort((r,s)=>r-s);return i[Math.min(i.length-1,Math.floor(i.length*o))]},Rt=q(c.lon,.001),Ct=q(c.lon,.999),kt=q(c.lat,.001),Ft=q(c.lat,.999),Lt=(kt+Ft)/2,It=Math.cos(Lt*Math.PI/180),Me=(Ct-Rt)*It,ye=Ft-kt,zt=we/Math.max(Me,ye),Ae=t=>(t-(Rt+Ct)/2)*It*zt,Te=t=>-(t-Lt)*zt,I=new Float32Array(c.count*3),K=new Float32Array(c.count*3),Vt=new Float32Array(c.count),Ht=new Float32Array(c.count),X=new n.Color;for(let t=0;t<c.count;t++){I[t*3]=Ae(c.lon[t]);const o=Math.max(0,c.turnout[t]-30)/70;I[t*3+1]=Math.sqrt(o)*$,I[t*3+2]=Te(c.lat[t]),X.setHex(c.color[t]),K[t*3]=X.r,K[t*3+1]=X.g,K[t*3+2]=X.b;const i=c.turnout[t]/100;Vt[t]=(1-i)*.7+Math.random()*.3,Ht[t]=c.margin[t]??0}const b=50,lt=new Array(b).fill(0),Ot=new Int32Array(c.count);for(let t=0;t<c.count;t++){const o=Math.min(b-1,Math.floor(Math.max(0,c.turnout[t])/100*b));Ot[t]=o,lt[o]++}let z=1/0,mt=-1/0;for(let t=0;t<c.count;t++){const o=I[t*3];o<z&&(z=o),o>mt&&(mt=o)}const Ee=mt-z,R=new Float32Array(c.count*3),Nt=[1,2,3,2,1],ht=new Array(b).fill(0);for(let t=0;t<b;t++){let o=0,i=0;for(let r=-2;r<=2;r++){const s=t+r;s<0||s>=b||(o+=lt[s]*Nt[r+2],i+=Nt[r+2])}ht[t]=i?o/i:0}const Se=Math.max(...ht,1),V=Ee,pt=$*.4,Ut=$*.45,De=V*.5,Bt=()=>(e.aspect||1)<.85;let M=Bt();const jt=t=>{const o=new Array(b).fill(0);let i=42;const r=()=>(i=i*1664525+1013904223&4294967295,(i>>>0)/4294967295),s=V/b;for(let h=0;h<c.count;h++){const f=Ot[h],l=o[f]++,u=Math.max(1,lt[f]),v=ht[f]/Se*pt,_=(l+r())/u,O=(f+.5)*s+(r()-.5)*s*.9,N=(_*2-1)*v,F=(r()-.5)*2;t?(R[h*3]=N,R[h*3+1]=O,R[h*3+2]=F):(R[h*3]=z+O,R[h*3+1]=Ut+N,R[h*3+2]=F)}};jt(M);const Pe=t=>{const r=document.createElement("canvas");r.width=128,r.height=48;const s=r.getContext("2d");s.clearRect(0,0,128,48),s.fillStyle="rgba(140, 160, 185, 0.45)",s.font='300 22px Georgia, "Times New Roman", serif',s.textAlign="center",s.textBaseline="middle",s.fillText(t,128/2,48/2);const h=new n.CanvasTexture(r),f=new n.SpriteMaterial({map:h,transparent:!0,opacity:0,depthTest:!1}),l=new n.Sprite(f);return l.scale.set(4.5,1.7,1),l},k=[],Wt=[];for(let t=0;t<=100;t+=10){const o=Math.min(b-1,Math.floor(t/100*b));k.push(Pe(`${t}%`)),Wt.push(o),P.add(k[k.length-1])}const Gt=t=>{const o=V/b;k.forEach((i,r)=>{const s=(Wt[r]+.5)*o;t?i.position.set(-16.740000000000002,s,0):i.position.set(z+s,-2.8,0)})};Gt(M);const S=new n.BufferGeometry;S.setAttribute("position",new n.BufferAttribute(I,3)),S.setAttribute("histPosition",new n.BufferAttribute(R,3)),S.setAttribute("color",new n.BufferAttribute(K,3)),S.setAttribute("phase",new n.BufferAttribute(Vt,1)),S.setAttribute("margin",new n.BufferAttribute(Ht,1));const d=new n.ShaderMaterial({vertexColors:!0,transparent:!0,depthTest:!0,depthWrite:!1,blending:n.NormalBlending,uniforms:{maxSize:{value:60},pixelRatio:{value:p.getPixelRatio()},animTime:{value:0},morphFactor:{value:0},morphAlpha:{value:1},fogDensity:{value:.0015},fogColor:{value:new n.Color(724500)},breathAmp:{value:$*.05},breathTime:{value:0},breathFade:{value:0}},vertexShader:`
          attribute float phase;
          attribute float margin;   // 0 = close race, 1 = landslide → drives dot size
          attribute vec3  histPosition;
          varying vec3  vColor;
          varying float vPhase;
          varying float vDist;   // per-dot eye-space depth for exponential fog

          uniform float maxSize;
          uniform float pixelRatio;
          uniform float morphFactor;
          uniform float morphAlpha;
          uniform float breathAmp;
          uniform float breathTime;
          uniform float breathFade;

          void main() {
            vColor = color;
            vPhase = phase;
            // Lerp between geographic and histogram positions on the GPU —
            // zero per-frame CPU work, all 41k dots animate in one draw call.
            vec3 pos = mix(position, histPosition, morphFactor);

            // Idle breathing: each dot oscillates on its own sine phase so the
            // cloud ripples rather than pumping as a rigid block.  phase (0–1)
            // provides the per-dot offset; breathFade keeps start/stop smooth.
            // Gated by (1−morphFactor) so the wiggle vanishes in histogram mode.
            float breathOffset = sin(breathTime * 0.7 + phase * 6.2832) * breathAmp * breathFade * (1.0 - morphFactor);
            pos.y = max(0.0, pos.y + breathOffset);
            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            float dist = -mvPosition.z;
            vDist = dist;
            // Dot size encodes vote margin: close races are smaller, landslides
            // are larger.  Range 0.48–1.52× — a 3× ratio between the extremes
            // that reads clearly without overwhelming the turnout-altitude encoding.
            float sizeScale = 0.48 + margin * 1.04;
            gl_PointSize = clamp(maxSize / dist * sizeScale, 1.7,32.0) * pixelRatio * 2.0;
            gl_Position = projectionMatrix * mvPosition;
          }
        `,fragmentShader:`
          varying vec3  vColor;
          varying float vPhase;
          varying float vDist;
          uniform float animTime;
          uniform float morphAlpha;
          uniform float fogDensity;
          uniform vec3  fogColor;

          void main() {
            if (animTime < vPhase) discard;

            // Exponential depth fog — physically correct per-dot: each dot's
            // brightness is a function of its own eye-space depth (vDist), not
            // the camera→target distance.  The scene background colour is mixed
            // in, so distant dots dissolve into darkness rather than just
            // darkening.  fogDensity 0.0015 gives ~25 % fog at 200 units
            // (normal bird's-eye distance) and ~40 % at 300 units (max zoom-out).
            float fogFactor = exp(-fogDensity * vDist);

            // The sprite is 2× the sphere diameter. The inner half is the
            // solid shaded sphere; the outer half is a soft glow halo.
            // SPHERE_R = 0.5 means the sphere edge is at half the sprite radius.
            const float SPHERE_R = 0.5;

            vec2  uv = (gl_PointCoord - 0.5) * 2.0;   // [-1, 1] over full sprite
            float r  = length(uv);
            if (r > 1.0) discard;

            // World-space light → view space so shading shifts as you orbit.
            vec3 lightWorld = normalize(vec3(1.0, 3.0, 1.0));
            vec3 L = normalize(mat3(viewMatrix) * lightWorld);

            if (r <= SPHERE_R) {
              // ── Solid sphere ───────────────────────────────────────────
              vec2  sUV = uv / SPHERE_R;              // remap to [-1,1] inside sphere
              float r2  = dot(sUV, sUV);
              vec3  N   = normalize(vec3(sUV, sqrt(max(0.0, 1.0 - r2))));

              float diff = max(dot(N, L), 0.0);
              vec3  H    = normalize(L + vec3(0.0, 0.0, 1.0));
              float spec = pow(max(dot(N, H), 0.0), 48.0);

              vec3 lit    = vColor * (0.25 + diff * 0.75) + vec3(spec * 0.55);
              vec3 fogged = mix(fogColor, lit, fogFactor);
              gl_FragColor = vec4(fogged, 0.95 * morphAlpha * fogFactor);
            } else {
              // ── Glow halo ──────────────────────────────────────────────
              float t     = (r - SPHERE_R) / (1.0 - SPHERE_R);
              float alpha = exp(-4.0 * t) * 0.35 * morphAlpha * fogFactor;
              gl_FragColor = vec4(mix(fogColor, vColor, fogFactor), alpha);
            }
          }
        `}),Re=new n.Points(S,d);P.add(Re);const $t=2800,Z=250,dt=195,ft=198,Y=.78,Ce=performance.now();let ut=!1;e.position.set(0,Z,0),a.enabled=!1,a.maxDistance=Z,a.autoRotateSpeed=.25;const ke=4e3;let qt=performance.now();const H=()=>{qt=performance.now(),a.autoRotate=!1};p.domElement.addEventListener("pointerdown",H,{passive:!0}),p.domElement.addEventListener("wheel",H,{passive:!0});const Kt=new n.Vector3(0,ft,0),Xt=new n.Vector3(0,0,0),Fe=45*Math.PI/180,Zt=()=>{const t=e.aspect||1,o=Math.tan(Fe/2),i=o*t,r=M?pt+6:V/2,s=M?V/2:pt+4,h=M?1.34:1.12,f=r*h/Math.max(i,.01),l=s*h/o;return Math.min(470,Math.max(f,l))},Q=()=>M?De:Ut,J=new n.Vector3(0,Q(),Zt()),gt=new n.Vector3(0,Q(),0),Le=3e3;let T=0,Yt=0,tt=!1;const Ie=new n.Vector3,Qt=new n.Vector3;let vt=0,wt=0,bt=0,Jt=0,te=0,ee=0;x(St,()=>{Ie.copy(e.position),Qt.copy(a.target),T=T===0?1:0,Yt=performance.now(),tt=!0,x(nt,T===1),a.enabled=!1;const t=e.position.clone().sub(a.target);vt=t.length(),wt=Math.atan2(t.x,t.z),bt=Math.atan2(Math.sqrt(t.x*t.x+t.z*t.z),t.y);const o=T===1?J:Kt,i=T===1?gt:Xt,r=o.clone().sub(i);Jt=r.length(),te=Math.atan2(r.x,r.z),ee=Math.atan2(Math.sqrt(r.x*r.x+r.z*r.z),r.y)});let oe=0;const ze=d.uniforms.maxSize.value,ae=()=>{oe=requestAnimationFrame(ae);const t=performance.now()-Ce;if(t<$t){const l=t/$t;let u;if(l<Y){const v=l/Y,_=1-(1-v)*(1-v);u=Z+(dt-Z)*_}else{const v=(l-Y)/(1-Y),_=1-(1-v)*(1-v);u=dt+(ft-dt)*_}e.position.set(0,u,0),e.lookAt(0,0,0),d.uniforms.animTime.value=l}else ut||(ut=!0,e.position.set(0,ft,0),e.lookAt(0,0,0),d.uniforms.animTime.value=1,a.update(),a.enabled=!0);if(a.update(),tt){const l=Math.min(1,(performance.now()-Yt)/Le),u=l<.5?4*l*l*l:1-Math.pow(-2*l+2,3)/2,v=T===1?J:Kt,_=T===1?gt:Xt,O=T===1?0:1,N=T===1?1:0;d.uniforms.morphFactor.value=O+(N-O)*u,a.target.lerpVectors(Qt,_,u);const F=vt+(Jt-vt)*u,ie=bt+(ee-bt)*u;let U=te-wt;U>Math.PI&&(U-=2*Math.PI),U<-Math.PI&&(U+=2*Math.PI);const ce=wt+U*u,le=Math.sin(ie);e.position.set(a.target.x+F*le*Math.sin(ce),a.target.y+F*Math.cos(ie),a.target.z+F*le*Math.cos(ce)),e.lookAt(a.target),l>=1&&(tt=!1,d.uniforms.morphFactor.value=N,e.position.copy(v),a.target.copy(_),e.lookAt(_),a.enabled=!0)}if(ut&&!tt){const l=performance.now()-qt>ke;a.autoRotate=l,l?(d.uniforms.breathTime.value+=.016,d.uniforms.breathFade.value=Math.min(1,d.uniforms.breathFade.value+.008)):d.uniforms.breathFade.value=Math.max(0,d.uniforms.breathFade.value-.04)}const o=d.uniforms.morphFactor.value;{const l=e.position.distanceTo(a.target),u=175,v=130,_=n.MathUtils.clamp((l-v)/(u-v),0,1);x(L,m(L)+(_-m(L))*.06)}const i=Math.max(0,Math.min(1,(o-.5)*4));for(const l of k)l.material.opacity=i;p.render(P,e);const r=e.position.distanceTo(a.target),s=n.MathUtils.radToDeg(Math.acos(Math.max(-1,Math.min(1,e.position.clone().sub(a.target).normalize().y)))),h=e.position.clone().sub(a.target).normalize(),f=n.MathUtils.radToDeg(Math.atan2(h.x,h.z));x(yt,Math.round(r*10)/10),x(At,Math.round(s)),x(Tt,Math.round(f)),x(Et,Math.round(Math.min(Math.max(ze/r,2),8)*p.getPixelRatio()*10)/10)};ae();const D=new n.Spherical,E=new n.Vector3,_t=new n.Vector3,et=.05,Ve=.008,ne=.08,re=t=>{const o=t.target.tagName;if(!(o==="INPUT"||o==="TEXTAREA"||o==="SELECT"||!a.enabled||!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key))){if(t.preventDefault(),H(),t.metaKey||t.ctrlKey){if(t.key!=="ArrowUp"&&t.key!=="ArrowDown")return;E.copy(e.position).sub(a.target);const r=t.key==="ArrowUp"?1-ne:1+ne,s=E.length()*r,h=Math.max(a.minDistance,Math.min(a.maxDistance,s));E.setLength(h),e.position.copy(a.target).add(E);return}if(t.shiftKey){const s=e.position.distanceTo(a.target)*Ve;E.setFromMatrixColumn(e.matrix,0),_t.setFromMatrixColumn(e.matrix,1);const h=t.key==="ArrowLeft"?-s:t.key==="ArrowRight"?s:0,f=t.key==="ArrowUp"?s:t.key==="ArrowDown"?-s:0;e.position.addScaledVector(E,h),a.target.addScaledVector(E,h),e.position.addScaledVector(_t,f),a.target.addScaledVector(_t,f)}else E.copy(e.position).sub(a.target),D.setFromVector3(E),t.key==="ArrowLeft"&&(D.theta-=et),t.key==="ArrowRight"&&(D.theta+=et),t.key==="ArrowUp"&&(D.phi-=et),t.key==="ArrowDown"&&(D.phi+=et),D.phi=Math.max(.01,Math.min(Math.PI-.01,D.phi)),e.position.setFromSpherical(D).add(a.target),e.lookAt(a.target)}};window.addEventListener("keydown",re);const ot=()=>{if(!m(w))return;const t=m(w).clientWidth,o=m(w).clientHeight;if(t===0||o===0)return;e.aspect=t/o,e.updateProjectionMatrix(),p.setSize(t,o);const i=Bt();i!==M&&(M=i,jt(M),Gt(M),S.attributes.histPosition.needsUpdate=!0,J.setY(Q()),gt.setY(Q())),J.setZ(Zt())};window.addEventListener("resize",ot);const se=new ResizeObserver(ot);se.observe(m(w)),ot(),A=()=>{var t;cancelAnimationFrame(oe),window.removeEventListener("keydown",re),window.removeEventListener("resize",ot),p.domElement.removeEventListener("pointerdown",H),p.domElement.removeEventListener("wheel",H),se.disconnect(),a.dispose(),S.dispose(),d.dispose();for(const o of k)(t=o.material.map)==null||t.dispose(),o.material.dispose(),P.remove(o);p.dispose(),p.domElement.remove()}})().catch(n=>{console.error("3D turnout view failed",n),x(at,"Could not load the 3D view.")}),()=>{g=!0,A==null||A()}}),Xe();var rt=eo();$e("1jo6gb0",g=>{var A=Ye();Ue(26),Be(()=>{je.title="Voter Turnout in 3D — Bangladesh National Election 2026"}),B(g,A)});var Dt=j(rt);Ke(Dt,g=>x(w,g),()=>m(w));var st=W(Dt,2),it=W(j(st),2),be=j(it,!0);G(it);var _e=W(it,2);{var xe=g=>{var A=to(),n=W(We(A),4),ct=j(n);G(n);var C=W(n,2),Pt=j(C);{var c=e=>{var p=Qe();B(e,p)},P=e=>{var p=Je();B(e,p)};de(Pt,e=>{m(nt)?e(c):e(P,-1)})}G(C),he(e=>{pe(ct,`dist ${m(yt)??""} · tilt ${m(At)??""}° · rot ${m(Tt)??""}° · dot ${m(Et)??""}px`),fe(C,`transform:scale(${e??""})`),qe(C,"title",m(nt)?"Geographic view":"Frequency distribution")},[()=>(1+(1-m(L))*.1).toFixed(4)]),Ge("click",C,()=>{var e;return(e=m(St))==null?void 0:e()}),B(g,A)};de(_e,g=>{m(Mt)&&g(xe)})}G(st),G(rt),he(g=>{fe(st,`--hf:${g??""}`),pe(be,m(at))},[()=>m(L).toFixed(3)]),B(ge,rt),Ne()}export{uo as component};
