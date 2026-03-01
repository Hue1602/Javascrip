console.log("Video 37");

const names = ["Hue", "Mai", "Bich", "Nam"];


names[2] = "yen";
// console.log(names[2]);

names.push("Luyen", "Mai");


names.unshift(null);

//xóa

names.pop();
names.shift();

//Duyet mang
for (let i = 0; i < names.length; i++) {
    console.log(names[i]);
}

//for each
names.forEach(function (x, y) {
    console.log("value = ", x, " index = ", y);
})

console.log("=======================")
names.forEach((value, index) => {
    console.log("value = ", value, " index = ", index);
})