// Keep brand logos visible even if a remote asset temporarily fails.
document.querySelectorAll('.tag img').forEach(function(img){
  img.addEventListener('error', function(){
    const fallback=document.createElement('span');
    fallback.className='skill-logo-fallback';
    const alt=(img.alt||'').replace(/ logo/i,'');
    fallback.textContent=alt==='Fonnte'?'F':alt==='Canva'?'C':alt==='n8n'?'n8n':alt.slice(0,2).toUpperCase();
    img.replaceWith(fallback);
  }, {once:true});
});