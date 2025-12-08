const clicked = document.querySelectorAll(button);

function subscribe() {
  const btnElement = document.querySelector(".btn");
  if (btnElement.innerHTML === "off") {
    btnElement.innerHTML = "on";
    btnElement.classList.add("btn-clicked");
  } else {
    btnElement.innerHTML = "on";
    btnElement.classList.remove("btn-clicked");
    btnElement.innerHTML = "off";
  }
}
