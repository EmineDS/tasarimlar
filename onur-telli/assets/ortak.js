(function(){
  var sakin=matchMedia('(prefers-reduced-motion:reduce)').matches,d=document;
  if(!sakin&&'IntersectionObserver' in window){
    d.documentElement.classList.add('hareket');
    var g=new IntersectionObserver(function(l){l.forEach(function(e){if(e.isIntersecting){e.target.classList.add('gor');g.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    d.querySelectorAll('.gz').forEach(function(e){g.observe(e)});
  }
  d.querySelectorAll('.akis').forEach(function(a){
    var iz=d.createElement('div');iz.className='iz';while(a.firstChild)iz.appendChild(a.firstChild);
    var k=iz.innerHTML;iz.innerHTML='<div class="tur">'+k+'</div><div class="tur" aria-hidden="true">'+k+'</div>';a.appendChild(iz);
  });
  var m=d.querySelector('.menu-ac'),n=d.querySelector('nav');
  if(m)m.addEventListener('click',function(){var a=n.classList.toggle('acik');m.setAttribute('aria-expanded',a)});
  if(n)n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('acik');m.setAttribute('aria-expanded',false)}});
})();
