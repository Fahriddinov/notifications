const btn = document.getElementById("succes");
const note = document.getElementById("notification");
const btn2 = document.getElementById("error");
const note2 = document.getElementById("notification2");
const btn3 = document.getElementById("warning");
const note3 = document.getElementById("notification3");
const btn4 = document.getElementById("info");
const note4 = document.getElementById("notification4");


btn.addEventListener("click", () => {
    note.classList.remove("translate-x-[200%]")
    note.classList.add("translate-x-[0%]")

    setTimeout(() => {
        note.classList.add("translate-x-[200%]")
        note.classList.remove("translate-x-[0%]")
    }, 1500)
})

btn2.addEventListener("click", () => {
    note2.classList.remove("translate-x-[200%]")
    note2.classList.add("translate-x-[0%]")

    setTimeout(() => {
        note2.classList.add("translate-x-[200%]")
        note2.classList.remove("translate-x-[0%]")
    }, 1500)
})

btn3.addEventListener("click", () => {
    note3.classList.remove("translate-x-[200%]")
    note3.classList.add("translate-x-[0%]")

    setTimeout(() => {
        note3.classList.add("translate-x-[200%]")
        note3.classList.remove("translate-x-[0%]")
    }, 1500)
})

btn4.addEventListener("click", () => {
    note4.classList.remove("translate-x-[200%]")
    note4.classList.add("translate-x-[0%]")

    setTimeout(() => {
        note4.classList.add("translate-x-[-200%]")
        note4.classList.remove("translate-x-[0%]")
    }, 1500)
})