(function(){
  var reduce=false;try{reduce=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
  var root=document.documentElement;
  var hasIO='IntersectionObserver' in window;
  if(hasIO)root.classList.add('js');

  /* share the portrait with the profile card */
  var hp=document.getElementById('heroPhoto'),cp=document.getElementById('cardPhoto');
  if(hp&&cp)cp.src=hp.src;

  /* loader counter */
  var loader=document.getElementById('loader'),pct=document.getElementById('pct'),fill=document.getElementById('barfill');
  if(loader&&!reduce){
    var t0=performance.now(),dur=1500;
    (function tick(now){
      var p=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-p,3),v=Math.round(e*100);
      pct.textContent=v;fill.style.width=v+'%';
      if(p<1)requestAnimationFrame(tick);else setTimeout(function(){loader.classList.add('done')},250);
    })(t0);
  }

  /* rotating headline words */
  var words=[].slice.call(document.querySelectorAll('.word')),wi=0;
  if(words.length>1&&!reduce){
    setInterval(function(){
      var cur=words[wi];wi=(wi+1)%words.length;var nxt=words[wi];
      cur.classList.remove('on');cur.classList.add('out');
      nxt.classList.remove('out');nxt.classList.add('on');
      setTimeout(function(){cur.classList.remove('out')},750);
    },2800);
  }

  /* reveal on scroll */
  var rvs=[].slice.call(document.querySelectorAll('.rv'));
  function showAll(){rvs.forEach(function(r){r.classList.add('in')})}
  if(hasIO&&!reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});
    rvs.forEach(function(r){io.observe(r)});
    setTimeout(showAll,6000);
  }else showAll();

  /* scroll-linked journey timeline */
  var list=document.getElementById('journeyList'),steps=[].slice.call(document.querySelectorAll('.step'));
  function onScroll(){
    if(!list)return;
    var r=list.getBoundingClientRect(),vh=innerHeight||800;
    var line=vh*.62;
    var p=Math.max(0,Math.min(1,(line-r.top)/r.height));
    list.style.setProperty('--p',p.toFixed(3));
    steps.forEach(function(s){var sr=s.getBoundingClientRect();s.classList.toggle('on',sr.top<line)});
  }
  if(hasIO){addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll()}

  /* tilt on the profile card */
  var card=document.getElementById('idCard');
  if(card&&!reduce){
    var stage=card.parentNode;
    stage.addEventListener('pointermove',function(e){
      if(e.pointerType==='touch'||innerWidth<=820)return;
      var b=stage.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;
      card.style.transform='rotateY('+(x*22)+'deg) rotateX('+(-y*16)+'deg)';
    });
    stage.addEventListener('pointerleave',function(){card.style.transform=''});
  }

  /* spotlight on project cards */
  [].slice.call(document.querySelectorAll('.proj')).forEach(function(c){
    c.addEventListener('pointermove',function(e){
      var b=c.getBoundingClientRect();
      c.style.setProperty('--mx',(e.clientX-b.left)+'px');c.style.setProperty('--my',(e.clientY-b.top)+'px');
    });
  });

  /* copy buttons */
  [].slice.call(document.querySelectorAll('.copy')).forEach(function(b){
    b.addEventListener('click',function(){
      var text=b.getAttribute('data-copy'),node=b.previousElementSibling;
      function done(){var o=b.textContent;b.textContent='Copied';setTimeout(function(){b.textContent=o},1400)}
      function fallback(){try{var r=document.createRange();r.selectNodeContents(node);var s=getSelection();s.removeAllRanges();s.addRange(r)}catch(e){}}
      try{navigator.clipboard.writeText(text).then(done,fallback)}catch(e){fallback()}
    });
  });
})();
