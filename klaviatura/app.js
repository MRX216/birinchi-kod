const keys = document.querySelectorAll(".keys");

const inputvalue = document.getElementById("inputvalue");

document.addEventListener("keydown", ({ key }) => {
  console.log(key);
  if (key == "Backspace") {
    inputvalue.textContent = "";
  } else if (
    key !== "Enter" &&
    key !== "Control" &&
    key !== "Alt" &&
    key !== "Tab" &&
    key !== "Shift" &&
    key !== "CapsLock"
  ) {
    inputvalue.textContent += key;
  }
  keys.forEach((elemet) => {
    if (key == elemet.textContent) {
      elemet.style.transform = "translate(6px)";
      elemet.style.backgroundColor = "rgba(120, 125, 125)";
    } else {
      elemet.style.transform = "";
      elemet.style.backgroundColor = "";
    }
  });
});