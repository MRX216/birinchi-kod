const H1 = document.createElement("h1")
H1.textContent = "HELLO WORLD";
document.body.append(H1);
console.log(H1)

const DIV = document.createElement("div")
DIV.append(H1)
console.log(DIV)

document.body.append(DIV)


const btn = document.createElement("button")
console.log(btn)

let arr = [
    {name: "AZIZBEK"},
    {name: "SANJARBEK"},
    {name: "KAMRONBEK"},
]

arr.forEach((item) => {
    const user = document.createElement("h2")
    user.textContent = item.name
    document.body.append(user)
})
