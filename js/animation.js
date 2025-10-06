// Fade out the intro animation after 2 seconds
window.onload = function() {
  setTimeout(function() {
    var intro = document.querySelector('.intro-animation');
    if (intro) intro.style.display = 'none';
  }, 2000);
};