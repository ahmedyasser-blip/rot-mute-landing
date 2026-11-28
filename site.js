(function(){
  // scroll reveals
  var els=[].slice.call(document.querySelectorAll('.rv'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
    els.forEach(function(el,i){el.style.transitionDelay=(i%4)*60+'ms';io.observe(el);});
  } else els.forEach(function(el){el.classList.add('in');});
  // demo
  var feed=document.getElementById('feed'); if(!feed) return;
  var chips=[].slice.call(document.querySelectorAll('.chip')), segs=[].slice.call(document.querySelectorAll('.seg')),
      posts=[].slice.call(feed.querySelectorAll('.post')), rules=document.getElementById('rules'), mode='dim';
  var note=document.createElement('div'); note.className='hidnote'; feed.appendChild(note);
  function label(){var s=document.querySelector('.seg.on');return s?s.textContent:mode;}
  function render(){
    var on={}, n=0, hid=0;
    chips.forEach(function(c){if(c.classList.contains('on'))on[c.dataset.tag]=c.textContent.replace('✓ ','');});
    posts.forEach(function(p){var t=p.dataset.tag;p.className='post'+(t&&on[t]?' m-'+mode:'');if(t&&on[t]&&mode==='hide')hid++;});
    rules.innerHTML='';
    Object.keys(on).forEach(function(k){n++;var li=document.createElement('li');li.innerHTML='<span></span><b></b>';li.firstChild.textContent='\u201C'+on[k]+'\u201D';li.lastChild.textContent=label();rules.appendChild(li);});
    if(!n){var li=document.createElement('li');li.className='none';li.textContent=feed.dataset.none;rules.appendChild(li);}
    note.textContent=hid?hid+' '+feed.dataset.hidden:'';
  }
  chips.forEach(function(c){c.addEventListener('click',function(){var on=c.classList.toggle('on');c.setAttribute('aria-pressed',on);render();});});
  segs.forEach(function(s){s.addEventListener('click',function(){segs.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false');});s.classList.add('on');s.setAttribute('aria-pressed','true');mode=s.dataset.mode;render();});});
  render();
})();
