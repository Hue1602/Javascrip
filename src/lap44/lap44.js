console.log("Video 44");

const sv1 = {
    username: "Phung Thi Hue",
    score: 9.6,
}

const sv2 = {
    username: "Phung Thi Mai",
    score: 7.6,
}

const sv3 = {
    username: "Phung Thi Bich",
    score: 8.5,
}

const sinhvien = [sv1, sv2, sv3];
console.log(">>> check sinhvien: ", sinhvien)

// sinhvien.forEach((item, index) => {
//     console.log("index: ", index, "username: ", item.username)
// })

//for in


const person = {
    name: "Hue",
    email: "abc@gmail.com",
    address: "Viet Nam"
}
for (let key in person) {
    console.log(key, person[key])
}

for (let value of Object.values(person)) {//Chi lay duoc array
    console.log(value);
}

for (let value of Object.entries(person)) {
    console.log(value);
}