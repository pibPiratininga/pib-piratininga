document.getElementById('yr').textContent=new Date().getFullYear();
document.querySelectorAll('.min').forEach(function(b){
 b.addEventListener('click',function(){
  var open=b.getAttribute('aria-expanded')==='true';
  document.querySelectorAll('.min').forEach(function(x){x.setAttribute('aria-expanded','false')});
  b.setAttribute('aria-expanded',open?'false':'true');
 });
});