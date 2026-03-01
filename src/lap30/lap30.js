

const sum = (a, b, c) => {
    if (typeof a !== 'number') {
        return;
    }
    return a + b + c;
    console.log("run after");
}

console.log(sum('2', 3, 4))


let globalVar = 'Toi laf bien toan cuc';

function show() {
    console.log(globalVar);
}

show();
console.log(globalVar);

