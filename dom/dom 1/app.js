// document

// window

// console.log(document);

const title = document.getElementById("title"); // id bilan olib oqish

const text = document.querySelector(".text"); // class boyichia olib otish

function updateText() {
  title.textContent = "Salom";

  text.textContent = "salom nima  yangiliklar";

  document.body.style.background = "red";
}