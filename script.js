// Анимация при скролле
document.addEventListener("scroll", () => {
  const elements = document.querySelectorAll(".menu-item, .review-card, .about p, .contact p");
  elements.forEach(el => {
    const pos = el.getBoundingClientRect().top;
    const screen = window.innerHeight;
    if (pos < screen - 100) {
      el.classList.add("visible");
    }
  });
});

// Увеличение изображения по клику
document.querySelectorAll('.menu-item img').forEach(img => {
  img.addEventListener('click', () => {
    const overlay = document.createElement('div');
    overlay.classList.add('img-overlay');
    overlay.innerHTML = `<img src="${img.src}" alt="">`;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', () => overlay.remove());
  });
});

// Добавим стили для всплывающего окна
const style = document.createElement('style');
style.textContent = `
.img-overlay {
  position: fixed;
  top: 0; left: 0;
  width: 100vw; height: 100vh;
  background: rgba(0,0,0,0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
}
.img-overlay img {
  max-width: 90%;
  max-height: 90%;
  border-radius: 10px;
  transition: transform 0.3s ease;
}
`;
document.head.appendChild(style);
