let header = document.querySelector("header");
console.log(header)
window.addEventListener("scroll",()=>{
    if (scrollY>50) {
        header.classList.add("active")
    } else {
        header.classList.remove("active")
        
    }
})
let boxs = document.querySelectorAll("#customer .container .box")
let next = document.getElementById("next")
let prev = document.getElementById("prev")
let current = 1 ;
function removeAndAdd(i){
    boxs.forEach((e)=>{
        e.classList.remove("active")
    })
    boxs[i].classList.add("active")
}
function nexts(){
    current++;
    if (current === boxs.length) {
        current = 0
    }
    
    removeAndAdd(current)
}
function prevs() {

    current--;
            if (current === -1) {
        current = boxs.length-1
    }
    removeAndAdd(current)
}
next.addEventListener("click",nexts)
prev.addEventListener("click",prevs)
setInterval(prevs,8000)
let bars = document.getElementById("bars")
let ul = document.getElementById("ul")
bars.addEventListener("click",()=>{
    ul.classList.toggle("active")
})
let links = document.querySelectorAll("nav ul li a")
links.forEach((e)=>{
    e.addEventListener("click",()=>{
        ul.classList.remove("active")
    })
})