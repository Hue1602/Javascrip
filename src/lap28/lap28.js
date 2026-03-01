console.log("Video 28")
for (let i = 0; i <= 5; i++) {
    console.log(`i = ${i}`)
}

function greeting() {
    console.log("say hi")
}

greeting();

//sum a + b;
function sum(a, b) {
    return a + b;
}
console.log(sum(6, 9));

(function () {
    console.log("say hi")
})();

const sum2 = (a, b) => {
    return a + b;
}
console.log(sum2(5, 6));