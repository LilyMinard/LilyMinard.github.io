const taskLink = document.getElementById("tasklink");
const gameLink = document.getElementById("GameLink");

function addHoverClass(event) {
  event.currentTarget.classList.add("show-text");
}

function removeHoverClass(event) {
  event.currentTarget.classList.remove("show-text");
}

document.querySelectorAll(".project-card").forEach((card) => {
  card.querySelector(".slide-back").addEventListener("click", () => {
    card.classList.remove("show-text");
  });
});

taskLink.addEventListener("mouseenter", addHoverClass);
//taskLink.addEventListener("mouseleave", removeHoverClass)
;

gameLink.addEventListener("mouseenter", addHoverClass);
//gameLink.addEventListener("mouseleave", removeHoverClass);