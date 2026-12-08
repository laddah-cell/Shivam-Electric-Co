const form=document.getElementById('quote');
if(form){form.addEventListener('submit',e=>{
 e.preventDefault();
 const d=new FormData(form);
 const msg=['Quote request for Shivam Electric Co.','Name: '+d.get('name'),'Company: '+d.get('company'),'Phone: '+d.get('phone'),'Products and quantity: '+d.get('items')].join('\n');
 document.getElementById('status').textContent='Opening WhatsApp. Press send there to finish your request.';
 window.open('https://wa.me/919998387083?text='+encodeURIComponent(msg),'_blank','noopener');
});}
