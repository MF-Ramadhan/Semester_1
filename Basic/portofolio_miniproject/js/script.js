// Animasi fade-in saat scroll
const faders = document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {
  const triggerBottom = window.innerHeight * 0.85;
  
  faders.forEach(fader => {
    const rect = fader.getBoundingClientRect().top;
    if(rect < triggerBottom){
      fader.classList.add('show');
    }
  });
});
