document.addEventListener("DOMContentLoaded", () => {

  const track = document.querySelector('.carousel-track');
  const nextBtn = document.querySelector('.next');
  const prevBtn = document.querySelector('.prev');

  const cards = document.querySelectorAll('.review-card');

  let index = 0;

  function getCardWidth() {
    return cards[0].offsetWidth + 30; // largura + margem
  }

  nextBtn.addEventListener('click', () => {
    if (index < cards.length - 3) {
      index++;
      track.style.transform = `translateX(-${index * getCardWidth()}px)`;
    }
  });

  prevBtn.addEventListener('click', () => {
    if (index > 0) {
      index--;
      track.style.transform = `translateX(-${index * getCardWidth()}px)`;
    }
  });

});