/* Launcher'daki Sefer sahnesi, burada yalnız arka plan: gemi kendi kendine limandan limana gider. */
(async()=>{const cv=$('#sah');let s;try{s=await SeferSahne(cv,'dv/',30);}catch(e){console.warn('sefer',e);return;}
const R=[2,3,5,6,12,13,15,24,26,29];let n=0,gor=true;const koy=i=>{s.git(i);};
const w=s.w;s.git(R[0]);w.gx=w.he;w.kx=w.gx+3.6;setInterval(()=>{if(!gor||document.hidden||!GEMI())return;n=(n+1)%R.length;if(!n){s.git(R[0]);w.gx=w.he-14;w.kx=w.gx+3.6;}else koy(R[n]);},9000);
new IntersectionObserver(e=>{gor=e[e.length-1].isIntersecting;s.ac(gor&&GEMI());}).observe($('#giris'));
requestAnimationFrame(()=>requestAnimationFrame(()=>cv.classList.add('v')));window.SF=s;s.ac(GEMI());})();
