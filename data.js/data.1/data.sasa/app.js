const images = [
  "https://wallpapers.com/images/high/black-car-hd-honda-snow-gfeyz50jjc9b312r.webp",
  "https://wallpapers.com/images/high/1960s-style-ford-mustang-hd-h464n9ug7uemi97a.webp",
  "https://wallpapers.com/images/high/brown-ford-mustang-muscle-car-4u0fnmlyusc3c8pj.webp",
  "https://wallpapers.com/images/high/1960s-style-ford-mustang-hd-h464n9ug7uemi97a.webp",
];
const container = document.querySelector(".container")
let index = 0;

setInterval(() => {
    if (index >= images.length -1){
     index = 0; 
    console.log(index);
    getImages();
    } else{
        index++;
        console.log(index);
        getImages()
    }
}, 2000);

function getImages () {
    container.innerHTML = "";
    const myimage = document.createElement("img");
    myimage.setAttribute("src", images[index]);
    container.append(myimage);
}


getImages();