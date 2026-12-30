let isOpen = false;

function toggleDoors() {
  const container = document.querySelector(".container");
  const btn = document.getElementById("doorBtn");

  if (!isOpen) {

    container.classList.add("open");
    container.classList.remove("closed");
    btn.innerText = "Close Doors";
    isOpen = true;
  } else {

    container.classList.remove("open");
    container.classList.add("closed");
    btn.innerText = "Open Doors";
    isOpen = false;
  }
}
