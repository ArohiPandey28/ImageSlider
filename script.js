const left = document.querySelector('.left');
const right = document.querySelector('.right');
const slider = document.querySelector('.slider');
const images = document.querySelectorAll('.slider .image');

let slideNumber = 0; 

function updateSlidePosition() {
  const frameWidth = document.querySelector('.frame').clientWidth;
  slider.style.transform = `translateX(-${slideNumber * frameWidth}px)`; //Checks the size of image based on it moves to that side
}
right.addEventListener('click', () => {
  slideNumber = (slideNumber + 1) % images.length; //Increases slide number by 1 on click
  updateSlidePosition(); //Updates slide position base

});

left.addEventListener('click', () => {
  slideNumber = (slideNumber - 1 + images.length) % images.length;
  updateSlidePosition();
});
window.addEventListener('resize', updateSlidePosition);
