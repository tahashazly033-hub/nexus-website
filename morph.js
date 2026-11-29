document.documentElement.classList.add('js');
(function(){
  var sel='.hero>*,.page-hero>*,.stat,.section-label,.section-title,.card,.work,.step,.story p,.sub-title,.filters,form,.info,.cta-section';
  var els=document.querySelectorAll(sel);
  els.forEach(function(el,k){
    el.classList.add('rv');
    var sib=Array.prototype.indexOf.call(el.parentNode.children,el);
    el.style.setProperty('--i',Math.min(sib,6));
  });
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(en){
    en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}});
  },{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  els.forEach(function(e){io.observe(e)});
})();