const pf = document.getElementById("pf")
const btn = document.getElementById("btn")

btn.onclick = () => {
    console.log("bosldi")
    pf.textContent = "ishladi"
}

// 2-masala

const myinput = document.getElementById("myinput");
const ism = document.getElementById("ism");
const btn1 = document.getElementById("btn1");

btn1.onclick = () => {
  ism.textContent += myinput.value;
  document.body.style.background = myinput.value;

  realtext.className = "realText";
  myinput.value = "";
};

// 3-masala
const btns = document.querySelectorAll(".colorbtn");

btns.forEach((item) => {
  item.onclick = () => {
    document.body.style.background = item.textContent;
  };
});


// 4-masala
const realtext = document.getElementById("realtext");
const realinput = document.getElementById("realinput");
console.log(realtext);

realinput.oninput = (e) => {
  realtext.textContent = e.target.value;
};


// 5-masala
const minus = document.getElementById("minus");
const plus = document.getElementById("plus");
const count = document.getElementById("count");
const clear = document.getElementById("clear");
console.log(minus);
let maincount = 0;

minus.onclick = () => {
  maincount--;
  count.textContent = maincount;
};

plus.onclick = () => {
  maincount++;
  count.textContent = maincount;
};

clear.addEventListener("click", () => {
  maincount = 0;
  count.textContent = maincount;
}); 