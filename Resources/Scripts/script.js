const taskLink = document.getElementById("tasklink");
const gameLink = document.getElementById("GameLink");

function addHoverClass(event) {
  event.target.closest("a").classList.add("show-text");
}

function removeHoverClass(event) {
  event.target.closest("a").classList.remove("show-text");
}

taskLink.addEventListener("mouseenter", addHoverClass);
taskLink.addEventListener("mouseleave", removeHoverClass);

gameLink.addEventListener("mouseenter", addHoverClass);
gameLink.addEventListener("mouseleave", removeHoverClass);