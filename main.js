document.addEventListener('DOMContentLoaded', function(){
  // Lightbox
  document.querySelectorAll('.gallery-item a').forEach(a=>{
    a.addEventListener('click', function(e){
      e.preventDefault();
      const src = this.href;
      const lb = document.getElementById('lightbox');
      lb.querySelector('img').src = src;
      lb.classList.add('show');
    });
  });
  document.getElementById('lightbox').addEventListener('click', function(){ this.classList.remove('show'); });
  // dummy forms
  document.querySelectorAll('.simulate-submit').forEach(f=>{
    f.addEventListener('submit', function(e){
      e.preventDefault();
      alert('Thanks! This is a demo form. For a working form, integrate a backend or service like Formspree.');
      f.reset();
    });
  });
});
