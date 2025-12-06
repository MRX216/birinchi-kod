document.getElementById("add-btn").addEventListener("click", function () {
    let input = document.getElementById("todo-input");
    let text = input.value.trim();

    if (text === "") return;

    let li = document.createElement("li");
    li.innerHTML = `
        ${text}
        <button class="delete-btn">X</button>
    `;

    document.getElementById("todo-list").appendChild(li);

    input.value = "";

    li.querySelector(".delete-btn").addEventListener("click", function () {
        li.remove();
    });
});
