// Переключение пароля
document.querySelector('.password-toggle').addEventListener('click', () => {
  const passwordInput = document.getElementById('passwordInput');
  const toggleBtn = document.querySelector('.password-toggle');
  if (passwordInput.type === 'password') {
    passwordInput.type = 'text';
    toggleBtn.textContent = '🙈';
  } else {
    passwordInput.type = 'password';
    toggleBtn.textContent = '👁';
  }
});

// Обработка формы
document.querySelector('.login-btn').addEventListener('click', (e) => {
  e.preventDefault();
  alert('Вход в систему (демо)');
});
