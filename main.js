import './style.css';

// Add subtle interactions for floating cards based on mouse movement
document.addEventListener('mousemove', (e) => {
  const cards = document.querySelectorAll('.main-card');
  const x = (window.innerWidth / 2 - e.pageX) / 50;
  const y = (window.innerHeight / 2 - e.pageY) / 50;
  
  cards.forEach(card => {
    // Only apply hover interactions if not on mobile
    if(window.innerWidth > 992) {
      card.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
    }
  });
});

console.log("Davant Landing Page Initialized. Ready for the future.");
