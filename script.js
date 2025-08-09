function createChild(num, cont) {
    document.documentElement.style.setProperty("--grid-size", num);

    for (let i = 0; i < num * num; i++) {
        let box = document.createElement("div");
        box.classList.add("box");

        box.addEventListener("mouseenter", () => {
            box.style.backgroundColor = "red";
        });

        cont.appendChild(box);
    }
}

function deleteChild(cont) {
    cont.innerHTML = "";
}

let cont = document.querySelector(".container");
createChild(16, cont);

let user = document.querySelector("#numInput");
let submit = document.querySelector("#submit");
let reset = document.querySelector("#reset");

function updateGrid() {
    deleteChild(cont);
    createChild(user.value, cont);
    user.value = "";
}

submit.addEventListener("click", updateGrid);

user.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        updateGrid();
    }
});

reset.addEventListener("click", () => {
    cont.querySelectorAll(".box").forEach(box => {
        box.style.backgroundColor = "#2c2c3a";
        box.style.boxShadow = "none";
    });
    user.value = "";
});
