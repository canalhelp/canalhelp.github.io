import*as l from"./vendor/three/three.module.js";const V=document.querySelector(".mais-visto"),Ue=V.querySelector(".preso"),$e=document.getElementById("particulas"),D=V.querySelector(".mv-titulo"),F=matchMedia("(prefers-reduced-motion: reduce)").matches,qe=matchMedia("(max-width: 48rem), (pointer: coarse)").matches,fe=matchMedia("(hover: hover) and (pointer: fine)").matches,U=a=>Math.min(1,Math.max(0,a)),Ee=(a,i,p)=>{const c=U((p-a)/(i-a));return c*c*(3-2*c)},re=[];{D.setAttribute("aria-label",D.textContent.replace(/\s+/g," ").trim());let a=0;const i=P=>(Math.random()*2-1)*P,p=(P,y)=>{for(const $ of[...P.childNodes])if($.nodeType===3)$.textContent.split(/(\s+)/).forEach(T=>{if(!T)return;if(/^\s+$/.test(T)){y.appendChild(document.createTextNode(" "));return}const b=document.createElement("span");b.className="palavra";for(const _ of T){const q=document.createElement("span");q.className="mv-letra";const n=document.createElement("span");n.className="l",n.textContent=_,q.appendChild(n),b.appendChild(q),q.style.setProperty("--de",`translate3d(${i(160)}px, ${50+i(110)}px, ${-260+i(180)}px) rotateX(${i(100)}deg) rotateY(${i(80)}deg) rotateZ(${i(35)}deg)`),q.style.setProperty("--atraso",`${.05+a*.022}s`),a++,re.push({el:n,fora:q,ox:0,oy:0,f:0,ty:0,s:1,rx:0,ry:0})}y.appendChild(b)});else if($.nodeType===1){const T=$.cloneNode(!1);y.appendChild(T),p($,T)}},c=document.createElement("span");p(D,c),D.textContent="";const I=document.createElement("span");for(I.setAttribute("aria-hidden","true");c.firstChild;)I.appendChild(c.firstChild);D.appendChild(I)}V.classList.add("mv-js");let j=!1,he=0;const de=V.querySelector("[data-conta]");function se(a){if(a!==j&&(j=a,V.classList.toggle("montado",a),a&&(he=performance.now()+(.05+re.length*.022+1.2)*1e3,de&&!F))){const i=+de.dataset.conta,p=performance.now(),c=I=>{const P=U((I-p-500)/1300);de.textContent=Math.round(i*(1-Math.pow(1-P,3))),P<1&&j&&requestAnimationFrame(c)};requestAnimationFrame(c)}}function Ve(){const a=D.getBoundingClientRect();for(const i of re){const p=i.fora.getBoundingClientRect();i.ox=p.left+p.width/2-a.left,i.oy=p.top+p.height/2-a.top}}const z=V.querySelector(".mv-tela");fe&&!F&&(z.addEventListener("pointermove",a=>{const i=z.getBoundingClientRect(),p=(a.clientX-i.left)/i.width,c=(a.clientY-i.top)/i.height;z.style.setProperty("--ry",`${((p-.5)*14).toFixed(2)}deg`),z.style.setProperty("--rx",`${((.5-c)*10).toFixed(2)}deg`),z.style.setProperty("--lx",`${(p*100).toFixed(0)}%`),z.style.setProperty("--ly",`${(c*100).toFixed(0)}%`)}),z.addEventListener("pointerleave",()=>{z.style.setProperty("--rx","0deg"),z.style.setProperty("--ry","0deg")}));async function je(){let a;try{a=new l.WebGLRenderer({canvas:$e,antialias:!1,alpha:!1,powerPreference:"high-performance"})}catch{se(!0);return}const i=Math.min(devicePixelRatio,qe?1.5:2);a.setPixelRatio(i),a.setClearColor(0,1);const p=await fetch("rosto/rosto.bin").then(e=>e.arrayBuffer()),c=new DataView(p),I=p.byteLength/8,P=32767/.75,y=Math.min(I,qe?15e3:32e3),$=e=>[c.getInt16(e*8,!0)/P,c.getInt16(e*8+2,!0)/P,c.getInt16(e*8+4,!0)/P,c.getUint8(e*8+6)/255,c.getUint8(e*8+7)],T=[];for(let e=0;e<I;e++)c.getUint8(e*8+7)===2&&T.push(e);const b=window.canalPonte||await new Promise(e=>{addEventListener("canal-logos",()=>e(window.canalPonte),{once:!0}),setTimeout(()=>e(null),8e3)}),_=b?b.nomes:["claude"],q=await fetch("logos/logos.json").then(e=>e.json()),n=96,pe={};await Promise.all([...new Set(_)].map(async e=>{const u=document.createElement("canvas");u.width=u.height=n;const o=u.getContext("2d",{willReadFrequently:!0}),h=new Path2D;for(const r of q[e].formas)for(const d of r){h.moveTo(d[0]*n,(1-d[1])*n);for(let A=2;A<d.length;A+=2)h.lineTo(d[A]*n,(1-d[A+1])*n);h.closePath()}o.fillStyle="#fff",o.fill(h,"evenodd");const v=o.getImageData(0,0,n,n).data,C=[];for(let r=0;r<n*n;r++)v[r*4+3]>128&&C.push(r);const M=new Image;M.src=`logos/${e}.webp`,await M.decode().catch(()=>{}),o.clearRect(0,0,n,n);try{o.drawImage(M,0,0,n,n)}catch{}pe[e]={dentro:C,cor:o.getImageData(0,0,n,n).data}}));const ve=new Float32Array(y*3),xe=new Float32Array(y*4),ge=new Float32Array(y*2),ye=new Float32Array(y*3),Ne=.2,we=34,ke=Array.from({length:we},()=>T[Math.random()*T.length|0]);for(let e=0;e<y;e++){let[u,o,h,v,C]=$(e);if(e>=y*(1-Ne)&&T.length){const g=Math.random()*we|0;[u,o,h]=$(ke[g]),v=1,C=3+g/100}ve.set([u,o,h],e*3);const M=e%_.length,r=pe[_[M]],d=r.dentro.length?r.dentro[Math.random()*r.dentro.length|0]:0,A=d%n,ae=d/n|0;ge.set([(A+Math.random())/n-.5,.5-(ae+Math.random())/n],e*2);const ne=[r.cor[d*4]/255,r.cor[d*4+1]/255,r.cor[d*4+2]/255].map(g=>Math.max(.16,g));ye.set(ne,e*3),xe.set([v,C,Math.random(),M],e*4)}const Y=document.querySelector(".novos"),ee=Y?[...Y.querySelectorAll(".nv-tela")]:[],R=Math.max(1,ee.length),be=new Float32Array(y*4),Me=new Float32Array(y*3).fill(.5),De=await Promise.all(ee.map(async e=>{const u=e.querySelector("img"),o=new Image;o.src=(u.getAttribute("src")||"").replace("-1280.","-640."),await o.decode().catch(()=>{});const h=document.createElement("canvas");h.width=160,h.height=90;const v=h.getContext("2d",{willReadFrequently:!0});try{v.drawImage(o,0,0,160,90)}catch{}return v.getImageData(0,0,160,90).data}));for(let e=0;e<R;e++){const u=Math.ceil((y-e)/R),o=Math.max(1,Math.round(Math.sqrt(u*16/9))),h=Math.max(1,Math.floor(u/o));for(let v=0,C=e;C<y;v++,C+=R){let M,r;v<o*h?(M=(v%o+.5+(Math.random()-.5)*.35)/o,r=((v/o|0)+.5+(Math.random()-.5)*.35)/h):(M=Math.random(),r=Math.random()),be.set([e,M,r,1/o],C*4);const d=De[e];if(d){const A=(Math.min(89,r*90|0)*160+Math.min(159,M*160|0))*4;Me.set([d[A]/255,d[A+1]/255,d[A+2]/255],C*3)}}}const N=new l.BufferGeometry;N.setAttribute("aVideo",new l.BufferAttribute(be,4)),N.setAttribute("aCorVideo",new l.BufferAttribute(Me,3)),N.setAttribute("position",new l.BufferAttribute(ve,3)),N.setAttribute("aInfo",new l.BufferAttribute(xe,4)),N.setAttribute("aLogo",new l.BufferAttribute(ge,2)),N.setAttribute("aCorLogo",new l.BufferAttribute(ye,3));const te=24,O=16,Ae=.9,Ce=220,f={uLogos:{value:Array.from({length:te},()=>new l.Vector4(-999,-999,1,0))},uMorph:{value:0},uDissolve:{value:0},uTempo:{value:0},uPR:{value:i},uEscalaPonto:{value:1},uFluxo:{value:1},uTela:{value:new l.Vector2(innerWidth,innerHeight)},uRosto:{value:new l.Vector4(0,0,600,0)},uGiro:{value:new l.Vector2},uControle:{value:new l.Vector2},uTrilha:{value:Array.from({length:O},()=>new l.Vector4(-9999,-9999,0,0))},uSolta:{value:0},uNuvem:{value:new l.Vector3(0,0,400)},uTelas:{value:Array.from({length:R},()=>new l.Vector4(-9999,-9999,1,1))},uMonta:{value:new Array(R).fill(0)},uSome:{value:new Array(R).fill(0)}},Ye=new l.ShaderMaterial({uniforms:f,transparent:!0,depthTest:!1,depthWrite:!1,blending:l.AdditiveBlending,vertexShader:`
      uniform vec4 uLogos[${te}];
      uniform float uMorph, uDissolve, uTempo, uPR, uEscalaPonto, uFluxo;
      uniform vec2 uTela, uGiro, uControle;
      uniform vec4 uRosto;
      uniform vec4 uTrilha[${O}];
      uniform float uSolta; uniform vec3 uNuvem;
      uniform vec4 uTelas[${R}]; uniform float uMonta[${R}]; uniform float uSome[${R}];
      attribute vec4 aInfo; attribute vec2 aLogo; attribute vec3 aCorLogo;
      attribute vec4 aVideo; attribute vec3 aCorVideo;
      varying vec3 vCor; varying float vAlfa;
      float h(float n) { return fract(sin(n) * 43758.5453123); }
      void main() {
        float brilho = aInfo.x, tipo = aInfo.y, s = aInfo.z;
        vec4 L = uLogos[int(aInfo.w + 0.5)];
        float cr = cos(L.w), sr = sin(L.w);
        vec2 o = vec2(cr * aLogo.x - sr * aLogo.y, sr * aLogo.x + cr * aLogo.y);
        vec2 inicio = L.xy + vec2(o.x, -o.y) * L.z;
        vec3 p = position;
        float alfaFluxo = 1.0, tamFluxo = 1.0, tf = 0.0;
        if (tipo > 2.5) {
          float k = floor((tipo - 3.0) * 100.0 + 0.5);
          float a1 = h(k * 12.9898 + 1.0), a2 = h(k * 78.233 + 2.0), a3 = h(k * 3.71 + 3.0);
          tf = fract(uTempo * (0.03 + 0.02 * a2) + s);
          float x = tf * (0.55 + 0.65 * a1), ang = (a3 - 0.42) * 0.95;
          p.x += x * cos(ang);
          p.y += x * sin(ang) + 0.16 * x * x + 0.05 * sin(x * (3.0 + 3.0 * a2) + a1 * 6.28 - uTempo * 0.9) * (0.3 + x);
          p.z += 0.12 * sin(x * 3.0 + a3 * 6.28) * x;
          p.y += (h(s * 31.0) - 0.5) * 0.01 * (1.0 + 5.0 * tf);
          p.x += (h(s * 17.0) - 0.5) * 0.008;
          alfaFluxo = smoothstep(0.0, 0.04, tf) * pow(1.0 - tf, 1.2) * uFluxo;
          tamFluxo = 1.0 - 0.45 * tf;
        } else {
          p += 0.0022 * vec3(sin(uTempo * 1.3 + s * 60.0), cos(uTempo * 1.1 + s * 47.0), sin(uTempo * 0.9 + s * 33.0));
        }
        float cy = cos(uGiro.x), sy = sin(uGiro.x), cp = cos(uGiro.y), sp = sin(uGiro.y);
        p = vec3(cy * p.x + sy * p.z, p.y, -sy * p.x + cy * p.z);
        p = vec3(p.x, cp * p.y - sp * p.z, sp * p.y + cp * p.z);
        float persp = 1.0 / (1.0 - p.z * 0.45);
        vec2 fim = uRosto.xy + vec2(p.x, -p.y) * persp * uRosto.z;
        float f = clamp(uMorph * 1.5 - s * 0.5, 0.0, 1.0);
        float e = f * f * (3.0 - 2.0 * f);
        float meio = sin(e * 3.14159), u = 1.0 - e;
        vec2 pos = u * u * u * inicio + 3.0 * u * e * uControle + e * e * e * fim;
        float giro = meio * (1.5 + 0.5 * h(s * 7.7));
        vec2 v = pos - uControle;
        pos = uControle + vec2(cos(giro) * v.x - sin(giro) * v.y, sin(giro) * v.x + cos(giro) * v.y);
        pos += vec2(sin(s * 80.0 + uTempo * 2.0), cos(s * 60.0 + uTempo * 1.7)) * meio * 10.0;
        float sa = clamp(uSolta * 1.35 - s * 0.35, 0.0, 1.0);
        float ea = sa * sa * (3.0 - 2.0 * sa);
        float rr = pow(h(s * 13.13), 0.8);
        float an = h(s * 91.7) * 6.2832 + rr * 2.6 + uTempo * (0.04 + 0.05 * (1.0 - rr));
        vec2 neb = uNuvem.xy + vec2(cos(an), sin(an) * 0.72) * rr * uNuvem.z;
        neb += vec2(sin(uTempo * 0.31 + s * 40.0), cos(uTempo * 0.27 + s * 31.0)) * 7.0;
        vec2 cA = mix(pos, neb, 0.5) + vec2(h(s * 4.1) - 0.5, h(s * 6.7) - 0.2) * uNuvem.z * 0.7;
        float ua = 1.0 - ea;
        pos = ua * ua * pos + 2.0 * ua * ea * cA + ea * ea * neb;
        float mexe = 0.0, treme = 0.0; vec2 lado = vec2(0.0), rumo = vec2(0.0);
        for (int i = 0; i < ${O-1}; i++) {
          vec4 A = uTrilha[i], B = uTrilha[i + 1];
          vec2 ab = A.xy - B.xy;
          float t = clamp(dot(pos - B.xy, ab) / max(dot(ab, ab), 0.01), 0.0, 1.0);
          vec2 dq = pos - (B.xy + ab * t);
          float r = 15.0 + 9.0 * mix(B.w, A.w, t);
          float zi = mix(B.z, A.z, t), d2 = dot(dq, dq), wi = zi * exp(-d2 / (r * r));
          treme = max(treme, zi * exp(-d2 / 1600.0));
          if (wi > mexe) { mexe = wi; lado = dq / max(length(dq), 0.01); rumo = ab / max(length(ab), 0.01); }
        }
        mexe *= max(e, ea); treme *= max(e, ea);
        float tr = uTempo * 44.0 + s * 97.0, hl = h(s * 2.9), hr = h(s * 8.3);
        vec2 gira = vec2(-lado.y, lado.x) * (hr - 0.5);
        pos += (lado * (10.0 + 20.0 * hl) + rumo * (hr * 22.0 - 4.0) + gira * 18.0) * mexe;
        pos += vec2(sin(tr), cos(tr * 1.13 + s * 13.0)) * treme * 5.0;
        int k = int(aVideo.x + 0.5);
        vec4 T = uTelas[k];
        float sb = clamp(uMonta[k] * 1.4 - h(s * 5.31) * 0.4, 0.0, 1.0);
        float eb = sb * sb * (3.0 - 2.0 * sb);
        vec2 alvo = T.xy + aVideo.yz * T.zw, dv = alvo - pos;
        vec2 cB = pos + dv * 0.5 + vec2(-dv.y, dv.x) * (h(s * 3.37) - 0.5) * 0.7;
        float ub = 1.0 - eb;
        pos = ub * ub * pos + 2.0 * ub * eb * cB + eb * eb * alvo;
        vec3 cor = mix(vec3(0.36, 0.56, 0.95), vec3(0.93, 0.97, 1.0), brilho) * (0.55 + 0.9 * brilho);
        if (tipo > 0.5 && tipo < 1.5) cor = vec3(0.16, 0.82, 1.0) * 1.6;
        if (tipo > 2.5) cor = mix(vec3(0.75, 0.92, 1.0), vec3(1.0, 0.55, 0.16), smoothstep(0.08, 0.6, tf)) * 1.15;
        cor *= 0.84 + 0.16 * sin(uTempo * 2.0 + s * 30.0);
        vCor = mix(aCorLogo, cor, smoothstep(0.2, 0.85, e));
        vCor = mix(vCor, cor * 0.8, ea);
        vCor = mix(vCor, vec3(1.0, 0.8, 0.6), 0.25 * mexe) * (1.0 + 0.45 * treme);
        vCor = mix(vCor, aCorVideo * 1.05, smoothstep(0.35, 0.95, eb));
        vAlfa = uDissolve * mix(1.0, alfaFluxo, e) * (1.0 - 0.45 * meio);
        vAlfa = mix(mix(vAlfa, 0.62, ea), 0.92, eb) * (1.0 - uSome[k]);
        float tam = mix(2.7, (1.1 + 1.8 * brilho) * tamFluxo * uEscalaPonto, e);
        tam = mix(mix(tam, (1.6 + 1.0 * brilho) * uEscalaPonto, ea), T.z * aVideo.w * 1.1, eb);
        gl_PointSize = tam * uPR;
        gl_Position = vec4(pos.x / uTela.x * 2.0 - 1.0, 1.0 - pos.y / uTela.y * 2.0, 0.0, 1.0);
      }`,fragmentShader:`
      varying vec3 vCor; varying float vAlfa;
      void main() {
        float a = smoothstep(0.5, 0.12, length(gl_PointCoord - 0.5)) * vAlfa;
        if (a < 0.004) discard;
        gl_FragColor = vec4(vCor, a);
      }`}),Te=new l.Points(N,Ye);Te.frustumCulled=!1;const Le=new l.Scene;Le.add(Te);const Ge=new l.Camera;let oe=0,Fe=0,Pe=0;function ie(){a.setSize(innerWidth,innerHeight,!1),f.uTela.value.set(innerWidth,innerHeight),oe=V.getBoundingClientRect().top+scrollY,Fe=V.offsetHeight,Pe=Y?Y.getBoundingClientRect().bottom+scrollY:oe+Fe,j&&setTimeout(Ve,50)}ie(),addEventListener("resize",ie),addEventListener("load",ie);const E={x:-9999,y:-9999},G={x:0,y:0},x=[];let le=0;addEventListener("pointermove",e=>{const u=performance.now()/1e3,o=x[x.length-1];o&&(le+=(Math.min(3e3,Math.hypot(e.clientX-o.x,e.clientY-o.y)/Math.max(.001,u-o.t))-le)*.25),E.x=e.clientX,E.y=e.clientY,x.push({x:e.clientX,y:e.clientY,t:u,v:Math.min(1,le/1300)}),x.length>400&&x.shift()},{passive:!0});let B=0,Re=performance.now(),ce=0,ue=!1;function Be(e){requestAnimationFrame(Be);const u=Math.min(1/30,(e-Re)/1e3);Re=e;const o=innerHeight,h=scrollY,v=oe-o*.88,C=oe+o*.2,M=F?h>v?1:0:U((h-v)/(C-v));B+=(M-B)*(F?1:1-Math.exp(-u*6));const r=window.canalNovos,d=Y?Y.getBoundingClientRect().top:1e9,A=F?1:U((o*.8-d)/(o*.55));let ae=A<.999;for(let t=0;t<R;t++){const s=r?r.monta[t]:0,w=r?r.some[t]:0;f.uMonta.value[t]=s,f.uSome.value[t]=w,w<.999&&(ae=!0)}const ne=h>v-20&&h<Pe;if($e.style.visibility=ne&&B>.001&&ae?"visible":"hidden",b&&(b.dissolve=F?0:Ee(0,.13,B)),B>.6?se(!0):B<.25&&se(!1),!ne||document.hidden)return;ce+=F?0:u;const g=Ue.getBoundingClientRect(),H=g.width/g.height>1.15,me=H?Math.min(g.height*.86,g.width*.5/.75):Math.min(g.height*.38,g.width*.88/.75);f.uRosto.value.set(g.left+g.width*(H?.7:.5),g.top+g.height*(H?.52:.245),me,0),f.uEscalaPonto.value=Math.min(1.35,Math.max(.75,me/700)),f.uMorph.value=F?1:U((B-.08)/.92),f.uDissolve.value=F?1:Ee(0,.13,B),f.uTempo.value=ce,f.uSolta.value=A,f.uNuvem.value.set(innerWidth*(H?.6:.5),o*.5,innerWidth*(H?.42:.62));for(let t=0;t<ee.length;t++){const s=ee[t].getBoundingClientRect();f.uTelas.value[t].set(s.left,s.top,s.width,s.height)}if(b&&B<.14)for(let t=0;t<b.nomes.length&&t<te;t++)f.uLogos.value[t].fromArray(b.dados,t*4);{const t=b?Math.min(b.nomes.length,te):1;let s=0,w=0;for(let L=0;L<t;L++)s+=f.uLogos.value[L].x,w+=f.uLogos.value[L].y;s/=t,w/=t;const S=f.uRosto.value;f.uControle.value.set(s+(S.x-s)*.5-(H?me*.32:0),w+(S.y-w)*.55)}const Se=e/1e3;for(;x.length&&Se-x[0].t>Ae;)x.shift();let K=x.length-1;const W=[0];for(;K>0&&W[W.length-1]<Ce;){const t=x[K],s=x[K-1];W.push(W[W.length-1]+Math.hypot(t.x-s.x,t.y-s.y)),K--}for(let t=0,s=x.length-K;t<O;t++){const w=f.uTrilha.value[t];if(!x.length||F){w.set(-9999,-9999,0,0);continue}const S=Math.round(t*(s-1)/(O-1)),L=x[x.length-1-S],m=Math.max(0,1-(Se-L.t)/Ae),k=Math.max(0,1-W[S]/Ce);w.set(L.x,L.y,m*(.35+.65*k),L.v)}const He=E.x>-999?E.x/innerWidth-.5:0,We=E.y>-999?E.y/innerHeight-.5:0;if(G.x+=(He-G.x)*(1-Math.exp(-u*3)),G.y+=(We-G.y)*(1-Math.exp(-u*3)),f.uGiro.value.set(G.x*.45+Math.sin(ce*.4)*.05,G.y*.2),a.render(Le,Ge),j&&e>he&&!F){ue||(Ve(),ue=!0);const t=D.getBoundingClientRect(),s=fe?170:Math.min(170,innerWidth*.32);let w=E.x,S=E.y;if(!fe){const m=(e-he)/1e3%6.5,k=1.9;if(m<k){const X=m/k,Q=X*X*(3-2*X);w=t.left-s*.5+(t.width+s)*Q,S=t.top+t.height*(.25+.5*Q)}else w=S=-9999}const L=1-Math.exp(-u*12);for(const m of re){const k=w-(t.left+m.ox),X=S-(t.top+m.oy),Q=Math.hypot(k,X),Z=Q<s?Math.pow(1-Q/s,2):0,Xe={f:Z,ty:-Z*14,s:1+Z*.2,rx:X/s*Z*-50,ry:k/s*Z*50};let ze=!1;for(const J of["f","ty","s","rx","ry"]){const Ie=m[J]+(Xe[J]-m[J])*L;Math.abs(Ie-m[J])>5e-4&&(ze=!0),m[J]=Ie}ze&&(m.el.style.transform=`translateY(${m.ty.toFixed(2)}px) scale(${m.s.toFixed(3)}) rotateX(${m.rx.toFixed(1)}deg) rotateY(${m.ry.toFixed(1)}deg)`,m.el.style.setProperty("--f",m.f.toFixed(3)),m.el.style.setProperty("--c",U((m.f-.08)*3).toFixed(3)))}}else j||(ue=!1)}requestAnimationFrame(Be)}je().catch(a=>{console.error(a),se(!0)});
