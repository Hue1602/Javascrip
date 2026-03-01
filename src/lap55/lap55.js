console.log("Video 55")

const btn = document.getElementById("submitBtn");
const input = document.getElementById("name")

const preElement = document.getElementById("prev")
const prevName = localStorage.getItem("PhungHue");

if (prevName) {
    preElement.innerHTML = `<b>${prevName}</b>`;
}

btn.addEventListener("click", () => {
    // console.log(input.value);
    localStorage.setItem("PhungHue", input.value);
    document.getElementById("message").innerHTML = `<b>${input.value}</b>`
})

//convert: object-> String: JSON.stringify(Object)
//Nguoc lai: parse