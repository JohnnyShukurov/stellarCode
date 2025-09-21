// Переключение языков
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
  });
});

// Анимация при загрузке
window.addEventListener('load', () => {
  document.querySelector('.auth-container').style.opacity = '0';
  document.querySelector('.info-panel').style.opacity = '0';
  
  setTimeout(() => {
    document.querySelector('.auth-container').style.transition = 'opacity 0.8s ease';
    document.querySelector('.auth-container').style.opacity = '1';
  }, 200);
  
  setTimeout(() => {
    document.querySelector('.info-panel').style.transition = 'opacity 0.8s ease';
    document.querySelector('.info-panel').style.opacity = '1';
  }, 400);
});
