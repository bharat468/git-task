// let hedding = document.getElementById("hedding")
// let span = document.getElementsByTagName("span")
// let p = document.getElementById("hedding")
// let name1 = document.getElementById("name")


// hedding.addEventListener('click', function () {
//     span.style.display = none;
//     p.style.display = block;
//     name1.style.display = block;

// });


const main = document.querySelector(".main")
const plus = document.querySelector(".plus1")
const mains = document.querySelector(".mains")



main.addEventListener("click", () => {
    let para = document.querySelector(".para")

    para.classList.toggle("show")
    para.classList.toggle("hide")

    plus.classList.toggle("hide")
    mains.classList.toggle("show")



})

// let mains = document.querySelector(".mains")
// mains.addEventListener("click", () => {
// let plus1 = document.querySelector(".plus1")
     
// })

