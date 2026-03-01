console.log("Video 53")

const myBtnElement = document.getElementById("myBtn");
const backBtnElement = document.getElementById("backBtn");
const myTextElement = document.getElementById("myText");


myBtnElement.addEventListener("click", () => {
    console.log("click me");
    myTextElement.style.backgroundColor = "red";
    myTextElement.classList.add("Hue");
})

backBtnElement.addEventListener("click", () => {
    console.log("back me");
    myTextElement.style.color = "black";
    myTextElement.style.backgroundColor = "unset";
    myTextElement.classList.remove("Hue");
})