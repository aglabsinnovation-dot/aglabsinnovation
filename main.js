document.querySelectorAll('#year').forEach(e=>e.textContent=new Date().getFullYear());
(function(){
  var f=document.getElementById('enquiryForm'); if(!f) return;
  var msg=document.getElementById('formMsg');
  var q=new URLSearchParams(location.search).get('service');
  if(q && f.service.querySelector('option[value="'+q+'"]')) f.service.value=q;
  function build(){
    var g=function(n){return (f[n].value||'').trim();};
    var svc=f.service.options[f.service.selectedIndex].text;
    return 'Project Enquiry - AG Labs Innovation\n\n'+
      'Name: '+g('name')+'\nEmail: '+g('email')+'\nPhone: '+(g('phone')||'-')+'\n'+
      'Customer type: '+g('ctype')+'\nService: '+svc+'\nTimeline: '+(g('timeline')||'Not decided')+'\n\n'+
      'Project details:\n'+g('details');
  }
  function ok(){
    if(f.checkValidity()) return true;
    f.reportValidity(); msg.textContent='Please fill in the required fields.'; return false;
  }
  f.addEventListener('submit',function(e){
    e.preventDefault(); if(!ok()) return;
    location.href='mailto:aglabsinnovation@gmail.com?subject='+encodeURIComponent('Project Enquiry - '+f.name.value.trim())+'&body='+encodeURIComponent(build());
    msg.textContent='Your email app should open with the enquiry ready to send.';
  });
  document.getElementById('waBtn').addEventListener('click',function(){
    if(!ok()) return;
    window.open('https://wa.me/919292713513?text='+encodeURIComponent(build()),'_blank','noopener');
  });
})();
