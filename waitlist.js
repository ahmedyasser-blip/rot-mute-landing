(function(){
 var f=document.getElementById("waitlist"); if(!f) return;
 var m=document.getElementById("msg"), btn=f.querySelector("button");
 f.addEventListener("submit",function(e){
 e.preventDefault(); m.className="msg"; m.textContent="";
 var email=f.email.value.trim();
 if(f.company.value) return; // honeypot
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){m.className="msg err";m.textContent=f.dataset.bad;return;}
 var url=(window.ROTMUTE_WAITLIST_ENDPOINT||"").trim();
 if(!url){m.className="msg err";m.textContent=f.dataset.off;return;}
 btn.disabled=true;
 fetch(url,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({access_key:window.ROTMUTE_WAITLIST_KEY||"",subject:"Rot Mute waitlist signup",from_name:"Rot Mute landing",email:email,lang:document.documentElement.lang,page:location.pathname})})
 .then(function(r){return r.json().then(function(j){if(!r.ok||j.success===false)throw 0;});})
 .then(function(){m.className="msg ok";m.textContent=f.dataset.ok;f.email.value="";})
 .catch(function(){m.className="msg err";m.textContent=f.dataset.bad;})
 .then(function(){btn.disabled=false;});
 });
})();
