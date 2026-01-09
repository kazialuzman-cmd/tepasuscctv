// partial include + progressive year
document.addEventListener("DOMContentLoaded", function(){
  // include partials marked with data-include
  document.querySelectorAll('[data-include]').forEach(async function(el){
    var url = el.getAttribute('data-include');
    try {
      var res = await fetch(url);
      if(res.ok){
        el.innerHTML = await res.text();
      } else {
        console.warn('Include failed', url, res.status);
      }
    } catch(e){
      console.error('Include error', e);
    }
  });

  var y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();
});