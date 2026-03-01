console.log("Video 51")

const element = document.getElementById("myButton");

console.log(element)

const handleClickButton = () => {
    console.log("you click a button");
}

element.addEventListener("click", handleClickButton)