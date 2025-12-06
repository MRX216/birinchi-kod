// https://jsonplaceholder.typicode.com/posts

const container = document.getElementById("container")

fetch(" https://jsonplaceholder.typicode.com/posts")
.then ((res) => res.json())
.then ((data) => {
    data.forEach(element => {
        const card = document.createElement("div")
        const title = document.createElement("h2")
        const body = document.createElement("p")
        title.textContent = element.title;
        body.textContent = element.body;
        card.append(title);
        card.append(body);
        container.append(card);
    });
});         
