import{G as O,t as Q,r as X,d as K,b as Z}from"./siteSky-B9Ma01mN.js";import{T as q,S as N,M as k,D as E,G as B,V as P,a as J,C as $,I as ee,E as te,Q as oe,d as U,B as ae,F as j,b as ne,N as re,R as se,c as ie,e as ce,f as le}from"./index-CLnN_sQc.js";const fe=15,C=5,F=9,y=7,A=15,pe=e=>e<12?"Broadleaf "+(1+e%6)+(e<6?" · avenue":" · campus"):"Garden understory "+(e-11);function ue(e,c){const t=e>=12,w=t?2.4:14,p=t?.48:6,n=e%C,m=F-1-Math.floor(e/C)*3,u=[],f=[],h=[];function r(d,i,a,v,o,M){u.push(d,i,a),f.push((n+.5+v/w)/C,(M+.5+o/w)/F)}const s=w*.472,x=t?[[-.16,s],[1.12,s]]:[[-.5,.7],[2.35,s],[12.8,s]];for(let d=0;d<2;d++){const i=u.length/3;for(const[a,v]of x)for(const o of[-v,v])r(d?0:o,a,d?o:0,o,a-p,m-d);for(let a=i;a<i+2*(x.length-1);a+=2)h.push(a,a+1,a+2,a+2,a+1,a+3,a+2,a+1,a,a+3,a+1,a+2)}const g=d=>ne.clamp((d/(y-1)-.5)*w,-s,s);for(let d=0;d<y;d++)for(let i=0;i<y;i++){const a=g(i),v=g(d),o=u.length/3;r(a,c[d*y+i]*w/255,-v,a,v,m-2),i<y-1&&d<y-1&&h.push(o,o+1,o+y,o+y,o+1,o+y+1)}const b=new ae;return b.setAttribute("position",new j(u,3)),b.setAttribute("uv",new j(f,2)),b.setIndex(h),b}async function de(e){const c=await fetch(e);if(!c.ok)throw new Error("校园绿植载入失败 HTTP "+c.status);const t=await c.arrayBuffer(),w=new DataView(t);if(t.byteLength<4||w.getUint32(0)!==1347694641)throw new Error("校园绿植数据版本错误");const p=[];let n=4;for(let m=0;m<fe;m++){if(n+2+y*y>t.byteLength)throw new Error("校园树冠数据缺失");const u=w.getUint16(n,!0),f=new Uint8Array(t,n+2,y*y);if(n+=2+y*y,!u||n+u*A>t.byteLength)throw new Error("校园绿植分布不完整");p.push({id:m,crown:f,count:u,records:new DataView(t,n,u*A)}),n+=u*A}if(n!==t.byteLength)throw new Error("校园绿植数据长度错误");return p}async function me(e){const c=g=>e("/data/maps/polyu/cinematic/trees."+g),[t,w]=await Promise.allSettled([de(c("bin")),new q().loadAsync(c("webp"))]);if(w.status==="rejected")throw w.reason;const p=w.value;if(t.status==="rejected")throw p.dispose(),t.reason;p.colorSpace=N,p.anisotropy=2;const n=new k({map:p,alphaTest:.38,toneMapped:!1,shadowSide:E});n.onBeforeCompile=g=>{g.fragmentShader=g.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      diffuseColor.rgb = diffuseColor.rgb * vec3(.85,.96,1.2) + vec3(.005,.009,.013);
    `)};const m=new B;m.name="PolyU | campus planting and VA terraces";const u=new P,f=new P,h=new J,r=new $,s=new oe,x=new te(0,0,0,"YZX");try{for(const{id:g,crown:b,count:d,records:i}of t.value){const a=new ee(ue(g,b),n,d);a.name=pe(g),a.castShadow=!0,m.add(a);for(let v=0;v<d;v++){const o=v*A;u.set(i.getInt16(o,!0)/100,i.getInt16(o+4,!0)/100,-i.getInt16(o+2,!0)/100),x.set(i.getInt8(o+6)/2048,i.getUint8(o+8)*Math.PI/128,-i.getInt8(o+7)/2048),f.set(i.getUint8(o+9)/128,i.getUint8(o+11)/128,i.getUint8(o+10)/128),r.setRGB(i.getUint8(o+12)/128,i.getUint8(o+13)/128,i.getUint8(o+14)/128),a.setMatrixAt(v,h.compose(u,s.setFromEuler(x),f)),a.setColorAt(v,r)}}return m}catch(g){throw U([m]),m.children.length||(n.dispose(),p.dispose()),g}}async function ge(e){const c=await fetch(e("/data/maps/polyu/cinematic/kowloon.glb.gz"));if(!c.ok)throw new Error("九龙远景未载入 HTTP "+c.status);const t=await c.arrayBuffer(),p=new Uint8Array(t)[0]===31?await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():t,{scene:n,userData:m}=await new O().parseAsync(p,"");try{return n.name="PolyU | Kowloon and Victoria Harbour",n.traverse(u=>{if(!u.isMesh)return;const f=u.material;if(f.map){f.map.colorSpace=re;const h=f.map.image;f.map.addEventListener("dispose",()=>h.close?.())}f.name==="Harbour"&&(f.defines={...f.defines,HARBOUR_WATER:1}),f.color.multiplyScalar(m.lightingGain),f.toneMapped=f.fog=!1,f.onBeforeCompile=we}),n}catch(u){throw U([n]),u}}function we(e){e.vertexShader=`varying vec3 vHarbour;
`+e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vHarbour = (modelMatrix * vec4(position, 1.)).xyz;`),e.fragmentShader=`varying vec3 vHarbour;
`+e.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 ray = vHarbour - cameraPosition;
      float d = length(ray);
      #ifdef HARBOUR_WATER
        // Wind streaks in world space stay registered when orbiting the site.
        vec2 w = vHarbour.xz * vec2(.117,.616);
        float chop = sin(w.y + sin(w.x*1.73) + 1.8*sin(w.y*.5+w.x*.66));
        float swell = sin(.143*w.y+sin(w.x*.67)) * sin(.97*w.x+.31*w.y);
        vec3 n = normalize(vec3(.037*swell,1.,.043*chop));
        vec3 refl = reflect(ray/d, n);
        float shine = pow(max(dot(refl, normalize(vec3(-417.,261.,-202.))),0.),64.);
        float fresnel = pow(1.-abs(dot(n, ray/d)),4.);
        diffuseColor.rgb *= 1. + .17*swell + .13*chop;
        diffuseColor.rgb += vec3(.05,.096,.14)*fresnel + vec3(.52,.41,.26)*shine;
      #endif
      float mist = 1. - exp(-d * (.000168 + d * .000000036));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.552, .664, .795), mist);`)}function Y(e){e.vertexShader=`varying vec3 sitePoint;
`+e.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      sitePoint = cameraPosition + (vec4(mvPosition.xyz,0.) * viewMatrix).xyz;`),e.fragmentShader=`varying vec3 sitePoint;
`+e.fragmentShader}function he(e){const c=new le({map:e,flatShading:!0,side:E,roughness:.69,metalness:.02});return c.onBeforeCompile=t=>{Y(t),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec3 c=diffuseColor.rgb;
      float windowMix=smoothstep(.002,.064,c.b-c.r);
      c = pow(max(vec3(0.),mix(vec3(dot(c,vec3(.22,.69,.09))),c,1.20)*1.29),vec3(.84));
      if (sitePoint.x > -46. && sitePoint.x < 48. && sitePoint.z < -4. &&
          sitePoint.z > -89. && sitePoint.y > 21.3) {
        windowMix=1.-smoothstep(.195,.408,dot(diffuseColor.rgb,vec3(.22,.69,.09)));
        c *= mix(vec3(1.),vec3(.33,.51,.56),windowMix);
        float bay=dot(sitePoint, vec3(.772,.026,-.41));
        float jamb=abs(fract(bay)-.5);
        float edge=1.-smoothstep(.014,.015+fwidth(bay),jamb);
        c=mix(c,vec3(.27,.34,.38),windowMix*edge*.63);
      }
      diffuseColor.rgb=c;
    `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(.69,.18,windowMix);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 metalnessFactor=mix(.02,.42,windowMix);`)},c}function ve(e,c,t,w,p){const{centreWGS84:n,fallback:m,buildings:u}=e.userData;if(!t?.every((r,s)=>r===n?.[s])||!u?.length||!m?.every(r=>c.realBuildings[r]))throw new Error("校园模型与底图版本不匹配");e.scene.traverse(r=>{if(!r.isMesh)return;const s=r.material.map;if(!s?.image)throw new Error("建筑纹理解码失败");s.anisotropy=p,s.addEventListener("dispose",()=>s.image.close?.()),r.material.dispose(),r.material=he(s),r.castShadow=r.receiveShadow=!0});const f=ce({...c,realBuildings:m.map(r=>c.realBuildings[r]),campusLabels:[],campusFeatures:{}}),h=new k({map:w,toneMapped:!1});for(const r of f.children){if(!Array.isArray(r.material))continue;const{position:s,uv:x}=r.geometry.attributes;for(let g=0;g<x.count;g++)x.setXY(g,.5+s.getX(g)/600,.5-s.getY(g)/600);r.material[0]=h}e.scene.add(f)}function ye(e,c){e.defines={...e.defines,USE_UV:""},e.onBeforeCompile=t=>{t.uniforms.clockSeconds=c,t.fragmentShader=`uniform float clockSeconds;
`+t.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 p=(vUv-.5)*vec2(19.,50.);
        float a=sin(p.x*4.2+p.y*2.81+clockSeconds*1.86+sin(p.x*2.1-p.y*1.14));
        float b=sin(p.y*8.37-p.x*3.92-clockSeconds*2.41+.94*a);
        float c=sin(p.x*11.4+p.y*6.21+b*2.+clockSeconds);
        float lane=abs(fract((p.x+.035*(a+b))/2.25)-.5);
        float mark=1.-smoothstep(.045,.078,lane);
        float endLine=1.-smoothstep(.09,.18,abs(abs(p.y)-23.));
        mark=max(mark*(1.-smoothstep(23.,23.1,abs(p.y))),endLine*(1.-smoothstep(.25,.29,lane)));
        diffuseColor.rgb=mix(vec3(.017,.265,.347),vec3(.009,.065,.119),mark);
        diffuseColor.rgb*=.95+.12*a+.09*b+.067*c;
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        normal=normalize(normal+mat3(viewMatrix)*vec3(.062*(a+b),0.,.047*(b+c)));
      `)}}function xe(e,c,t,w,p){p&&(e.defines={...e.defines,VA_GLASS:1},e.envMapIntensity=.14),e.onBeforeCompile=n=>{Y(n),Object.assign(n.uniforms,{wing:c,drone:t,axis:w}),p&&(n.uniforms.terrace={value:p}),n.fragmentShader=`uniform vec3 wing,drone; uniform vec2 axis; uniform sampler2D terrace;
`+n.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 xy=sitePoint.xz;
        float wear=sin(8.1*xy.y+sin(11.*xy.x))+sin(17.2*xy.x+sin(9.*xy.y));
        diffuseColor.rgb*=1.+wear*.027;
      `).replace("#include <opaque_fragment>",`
        float height=max(0.,wing.y-sitePoint.y);
        vec2 q=sitePoint.xz-wing.xz+height*vec2(-417.,-202.)/261.;
        float crossSpan=dot(q,axis);
        float depth=dot(q,vec2(-axis.y,axis.x))+.14*crossSpan*crossSpan;
        float d=length(vec2(crossSpan/1.53,depth/.66));
        float penumbra=.14+.044*height;
        float shade=(1.-smoothstep(.94-penumbra,1.03+penumbra,d))*(1.-smoothstep(4.,22.,height));
        float h=max(0.,drone.y-sitePoint.y);
        float contact=length(sitePoint.xz-drone.xz+h*vec2(-417.,-202.)/261.);
        float shadow=(1.-smoothstep(.07,.17+.1*h,contact))*(1.-smoothstep(.1,1.6,h));
        outgoingLight*=1.-.55*max(shade,shadow);
        #ifdef VA_GLASS
          vec3 r=normalize(sitePoint-cameraPosition);
          r.y=abs(r.y);
          float fresnel=pow(1.-r.y,4.);
          vec2 probeUV=vec2(atan(r.x,-r.z),asin(r.y)*2.)*.159155+.5;
          vec3 tint=texture2D(terrace,probeUV,.95+.22*wear).rgb;
          // The probe contains only static architecture. Reflect a softened
          // silhouette of the wing where the ray crosses its moving plane.
          vec2 delta=sitePoint.xz+r.xz*height/max(.015,r.y)-wing.xz;
          vec2 hit=vec2(dot(delta,axis),dot(delta,vec2(-axis.y,axis.x)));
          float sail=1.-smoothstep(.45,1.5,length(hit/vec2(1.53,.72)));
          tint=mix(tint,vec3(.39,.049,.013),sail*.63);
          outgoingLight=mix(outgoingLight*.86,tint*.73,.68*fresnel);
        #endif
        #include <opaque_fragment>
      `)}}async function Me(e,c,t,w){const p=S=>c("/data/maps/polyu/"+S),n=new O,m=new q,u=await Promise.allSettled([n.loadAsync(p("polyu-buildings.glb")),m.loadAsync(p("polyu_orthophoto.webp")),n.loadAsync(p("cinematic/accents.glb")),m.loadAsync(p("cinematic/ground.webp")),m.loadAsync(p("cinematic/sky.webp")),me(c),ge(c),m.loadAsync(p("cinematic/terrace.webp"))]),[f,h,r,s,x,g,b,d]=u.map(S=>S.value),i=new B,a=new B,v=Q(t);let o,M,_,L=!1;function G(){U([i,a,f?.scene,r?.scene,g,b,o?.lines,o?.canopy,o?.payload]),v.dispose(),M?.dispose(),_?.dispose(),s?.dispose(),d?.dispose(),i.children.length||x?.dispose(),L||h?.dispose()}try{const S=u.find(l=>l.status==="rejected");if(S)throw S.reason;const R=Math.min(4,t.capabilities.getMaxAnisotropy());for(const l of[h,s,x,d])l.colorSpace=N;h.anisotropy=s.anisotropy=R,h.flipY=s.flipY=!1,s.repeat.setScalar(600/599),s.offset.setScalar(-.5/599),x.wrapS=d.wrapS=se,_=X(x),M=new k({map:s,side:E,toneMapped:!1}),ve(f,e.terrain,w,h,R),L=!0;const V={value:0},T={value:new P},D={value:new P},H={value:new ie},z=new P;if(!r.scene.getObjectByName("VARoofGlass")||!r.scene.getObjectByName("PoolWater"))throw new Error("校园近景资源与场地不匹配");return r.scene.traverse(l=>{l.isMesh&&(l.castShadow=l.name!=="PoolWater"&&l.name!=="VASedum",l.receiveShadow=!0,l.name==="PoolWater"&&ye(l.material,V),l.name==="HTerracotta"&&l.material.color.multiplyScalar(.76),/^VA(RoofGlass|Metal|Stone|Garden|Sedum)/.test(l.name)&&xe(l.material,T,D,H,l.name==="VARoofGlass"?d:null))}),i.add(K(x),b),a.add(f.scene,r.scene,g),o=Z(e),o.canopy.traverse(l=>{l.castShadow=!1}),o.payload.traverse(l=>{l.castShadow=!1}),{landscape:i,structures:a,vehicle:o,ground:M,environment:_,focus:v,dispose:G,setStructures(l){a.visible=l,M.map=l?s:h},update(l,I,W){o.updateLines(l,I,W),V.value=e.time[W],T.value.copy(l.position),D.value.copy(I.position),z.set(1,0,0).applyQuaternion(l.quaternion),H.value.set(z.x,z.z).normalize()}}}catch(S){throw G(),S}}export{Me as loadCampusDetail};
