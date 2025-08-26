function changeColor() {
  const randomColor = "#" + Math.floor(Math.random()*16777215).toString(16);
  document.body.style.background = randomColor;
  document.getElementById("colorCode").innerText = randomColor;
}

// Event Listener for button
document.getElementById("btn").addEventListener("click", changeColor);
