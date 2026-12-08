{
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);
    e.target.querySelectorAll('.num').forEach(n=>{const to=+n.dataset.to,t0=performance.now(),d=1400;
      const step=t=>{const k=Math.min(1,(t-t0)/d);n.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)};
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches){n.textContent='0';requestAnimationFrame(step)}})}),{threshold:.15});
  document.querySelectorAll('.rv').forEach((el,i)=>{if(el.classList.contains('card'))el.style.setProperty('--d',(i%5)*0.06+'s');io.observe(el)});
  const b=document.querySelectorAll('.filters button'),c=document.querySelectorAll('.card');
  b.forEach(x=>x.addEventListener('click',()=>{b.forEach(y=>y.classList.toggle('on',y===x));const f=x.dataset.f;c.forEach(k=>k.hidden=!(f==='all'||k.dataset.cat===f))}));
}
