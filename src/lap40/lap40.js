console.log('Video 40');

const score = [10, 8, 3, 7, 5];

// score.forEach((value, index) => {
//     console.log(value, index);
// })


//modify data
const scorex2 = score.map((value, index) => {
    return value * 2;
})

//Cach 2
const otherScorex2 = score.map((value, index) => value * 2);

console.log(scorex2)
console.log(otherScorex2)

