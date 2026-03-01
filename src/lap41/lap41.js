
console.log("Video 41");

const ages = [10, 20, 30, 25, 12, 19];

const agex2 = ages.map((value, index) => {
    return value * 2;
})

console.log(agex2);

const ageGreatThan18 = ages.filter((item, index) => {
    return item > 18;
})

console.log(ageGreatThan18)