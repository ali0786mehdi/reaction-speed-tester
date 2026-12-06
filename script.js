var start = new Date().getTime();

function getRandomColor() {
  var letters = '0123456789ABCDEF';
  var color = '#';
  for (var i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

function move() {
  var headerBottom = document.querySelector('p').getBoundingClientRect().bottom + window.scrollY;
  var availableHeight = Math.max(0, window.innerHeight - headerBottom);
  var wh = Math.min(Math.random() * 400 + 100, window.innerWidth, availableHeight);
  var left = Math.random() * (window.innerWidth - wh);
  var top = headerBottom + Math.random() * (availableHeight - wh);

  var shape = document.getElementById("shape");
  shape.style.width = wh + "px";
  shape.style.height = wh + "px";
  shape.style.left = left + "px";
  shape.style.top = top + "px";
  shape.style.backgroundColor = getRandomColor();
  shape.style.display = "block";

  start = new Date().getTime();
}

move();
window.addEventListener('resize', move);

document.getElementById("shape").onclick = function () {
  this.style.display = "none";
  var end = new Date().getTime();
  var timeTaken = (end - start) / 1000;
  alert(timeTaken+" second");
  move();
};
