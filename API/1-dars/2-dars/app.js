const container = document.getElementById("container")

fetch("http://65.108.159.44:5000/getTask")
.then((res) => res.json())
.then((data)=>{
    data.forEach(element => {
    const card = document.createElement("div")  
    const title = document.createElement("h2")
    title.textContent = element.task;
    
    const deleteBtn = document.createElement("button")
    deleteBtn.texContent = "Delete"

    deleteBtn.onClick = () => {
        deleteFunction(element.id);
    };
    card.append(title);
    card.append(deleteBtn);
    container.append(card)
    });
})