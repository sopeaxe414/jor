// UI helpers for the static site: year, simple behaviors.

document.addEventListener('DOMContentLoaded', function(){
  // Update year
  const y = new Date().getFullYear();
  const years = document.querySelectorAll('#year');
  years.forEach(el => el.textContent = y);

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth'});
      }
    });
  });
});