const lists = document.querySelectorAll(".list");
const cards = document.querySelectorAll(".card");
const addItem = document.querySelectorAll(".addBtn");

for(const card of cards){
    card.addEventListener("dragstart",dragStart);
    card.addEventListener("dragend", dragEnd);
}

for(const list of lists){
    list.addEventListener("dragenter", dragEnter);
    list.addEventListener("dragleave", dragLeave);
    list.addEventListener("drop", dragDrop);
    list.addEventListener("dragover", dragOver);
}

function dragStart(e){
    e.dataTransfer.setData("text/plain",e.target.id);
}

function dragEnd(){
    console.log("Drag ended");
}

function dragOver(e){
    e.preventDefault()
}

function dragEnter(e){
    e.preventDefault()
    e.currentTarget.classList.add("over");
}

function dragLeave(e){
    e.currentTarget.classList.remove("over");
}

function dragDrop(e){
    const id = e.dataTransfer.getData("text/plain");
    const card = document.getElementById(id);
    e.currentTarget.appendChild(card);
    e.currentTarget.classList.remove("over");
}