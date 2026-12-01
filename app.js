'use strict';
(function(){
 const config=window.BRIDGES_CONFIG||{};
 const countries=window.BRIDGES_COUNTRIES||[];
 const form=document.getElementById('lead-form');
 const select=document.getElementById('country');
 for(const c of countries){const o=document.createElement('option');o.value=c.code;o.textContent=c.name;select.append(o)}
 document.getElementById('responsable').textContent=config.responsable||'Équipe du projet Bridges';
 const email=document.getElementById('privacy-email');
 const emailOk=typeof config.contactEmail==='string'&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.contactEmail);
 if(emailOk){email.textContent=config.contactEmail;email.href='mailto:'+config.contactEmail}
 const endpointOk=typeof config.googleScriptUrl==='string'&&/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(config.googleScriptUrl);
 const ready=emailOk&&endpointOk&&countries.length>=249;
 document.getElementById('setup-warning').hidden=ready;
 const button=document.getElementById('submit-button');button.disabled=!ready;
 if(ready)form.action=config.googleScriptUrl;
 function newId(){return crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)+'-'+Math.random().toString(36).slice(2)}
 document.getElementById('request-id').value=newId();
 form.addEventListener('submit',e=>{
  const err=document.getElementById('form-error');err.hidden=true;
  if(!ready){e.preventDefault();return}
  if(!form.querySelector('input[name="needs"]:checked')){e.preventDefault();err.textContent='Choisissez au moins un besoin.';err.hidden=false;return}
  document.getElementById('country-name').value=select.options[select.selectedIndex].textContent;
  button.disabled=true;button.textContent='Envoi vers Google…';
  // Envoi HTML natif : aucune lecture CORS, aucune confirmation simulée.
 });
 window.addEventListener('pageshow',()=>{button.disabled=!ready;button.textContent='Envoyer ma demande'});
})();
