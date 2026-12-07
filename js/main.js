{const t=document.getElementById('tline');const go=d=>{const w=t.querySelector('.ti').offsetWidth;t.scrollBy({left:d*w,behavior:'smooth'})};document.getElementById('tlPrev').addEventListener('click',()=>go(-1));document.getElementById('tlNext').addEventListener('click',()=>go(1));t.tabIndex=0;t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}})}

{const b=document.getElementById('copyMail');b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('annajung227@snu.ac.kr');b.textContent='Copied ✓'}catch(e){b.textContent='annajung227@snu.ac.kr'}setTimeout(()=>{b.textContent='Copy email address'},2200)})}

{const t=document.getElementById('tline');const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;let hold=false;
t.addEventListener('mouseenter',()=>hold=true);t.addEventListener('mouseleave',()=>hold=false);t.addEventListener('focusin',()=>hold=true);t.addEventListener('focusout',()=>hold=false);t.addEventListener('touchstart',()=>{hold=true;setTimeout(()=>hold=false,6000)},{passive:true});
if(!rm)setInterval(()=>{if(hold||document.hidden)return;const w=t.querySelector('.ti').offsetWidth;if(t.scrollLeft+t.clientWidth>=t.scrollWidth-4){t.scrollTo({left:0,behavior:'smooth'})}else{t.scrollBy({left:w,behavior:'smooth'})}},2600)}
