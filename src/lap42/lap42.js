console.log("Video 41");

const sv1 = {
    score: 10,
    name: "Hue",
    address: {
        city: "Nam Dinh",
        country: "Viet Name"
    }
}
const sv2 = {
    score: 10,
    name: "Hue",
    address: {
        city: "Nam Dinh",
        country: "Viet Name"
    }
}

const sinhvien = [sv1, sv2]
console.log(sinhvien);

const person = {
    name: "Phung Thi Hue",
    age: 21,
}

person.address = "Nam Dinh";
console.log(person.age);
console.log(person["address"])

delete person.name;
console.log(person)