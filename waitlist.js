(function(){
  var f=document.getElementById('waitlist'); if(!f) return;
  var m=document.getElementById('msg'), btn=f.querySelector('button');
  f.addEventListener('submit',function(e){
    e.preventDefault(); m.className='msg'; m.textContent='';
    var email=f.email.value.trim();
    if(f.company.value) return;                       // honeypot
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){m.className='msg err';m.textContent=f.dataset.bad;return;}
    var url=(window.ROTMUTE_WAITLIST_ENDPOINT||'').trim();
    if(!url){m.className='msg err';m.textContent=f.dataset.off;return;}
    btn.disabled=true;
    fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:email,lang:document.documentElement.lang,page:location.pathname})})
      .then(function(r){if(!r.ok)throw 0;m.className='msg ok';m.textContent=f.dataset.ok;f.email.value='';})
      .catch(function(){m.className='msg err';m.textContent=f.dataset.bad;})
      .then(function(){btn.disabled=false;});
  });
})();
