const title = document.getElementById("title");
const input = document.getElementById("input");
const open = document.getElementById("open");
const close = document.getElementById("close");

title.setAttribute("class", "card");

open.onclick = () => {
    input.type = "text";
};

close.onclick = () => {
    input.type = "password";
};

input.setAttribute("disabled", "disabled");

console.log(input);

const images = document.getElementById("images");

console.log(images);

document.addEventListener("keydown", (param) => {
    if (param.key == "a") {
        images.setAttribute(
            "scr", "https://www.google.com/imgres?q=usa%20img%204k&imgurl=https%3A%2F%2Fimages.pexels.com%2Fphotos%2F37646%2Fnew-york-skyline-new-york-city-city-37646.jpeg%3Fcs%3Dsrgb%26dl%3Dpexels-pixabay-37646.jpg%26fm%3Djpg&imgrefurl=https%3A%2F%2Fwww.pexels.com%2Fsearch%2Fusa%2F&docid=CAReyW981j3ujM&tbnid=v8CrimSQRXE0qM&vet=12ahUKEwjMyb3CtNiQAxUsHhAIHRbVO_gQM3oECBkQAA..i&w=5184&h=3456&hcb=2&ved=2ahUKEwjMyb3CtNiQAxUsHhAIHRbVO_gQM3oECBkQAA"

        );

    }
    const H1 = document.createElement("h1");
    H1.textContent = "Js dan yaralgan h1";

    H1.setAttribute("id", "jsh1");
    H1.className = "SSSS";

    document.body.append(H1);

    console.log(H1);

})