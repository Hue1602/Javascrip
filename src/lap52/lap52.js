console.log("Video 52")

const myBtnElement = document.getElementById("myBtn")

const myTextElement = document.getElementById("myText");

myBtnElement.addEventListener("click", () => {
    console.log("my click my button");
    myTextElement.innerHTML = "just the content with Hue"
})

const backBtnElement = document.getElementById("backBtn");
backBtnElement.addEventListener("click", () => {
    console.log("You click a back Text");
    myTextElement.innerHTML = "<strong>Xin chao, </strong><em>ban da tro lai</em>";
})