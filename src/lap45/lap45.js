console.log("Video 45");

let product1 = {
    name: "sp1",
    price: 100,
    inStock: false
}
let product2 = {
    name: "sp2",
    price: 200,
    inStock: false
}
let product3 = {
    name: "sp3",
    price: 500,
    inStock: true
}
let product4 = {
    name: "sp4",
    price: 600,
    inStock: false
}
let product5 = {
    name: "sp5",
    price: 200,
    inStock: true
}

let products = [product1, product2, product3, product4, product5];
//1
console.log(`1. name product1: ${products[0].name}`);

//2
product2.price = 150;
console.log("2. price product2:", products[1].price)

//3
let product6 = {
    name: "sp6",
    price: 200,
    inStock: true
}
products.push(product6);
console.log("3.", products);


//4
products.pop();

//5
console.log("5.")
products.forEach((item, index) => {
    console.log(item.name)

})

//6
let priceProducts = products.map((item, index) => {
    return item.price;
})

console.log("6. ", priceProducts)
//7
console.log("7.")
let inStockProducts = products.filter((item, index) => {
    return item.inStock === true
})
console.log(inStockProducts)

//8
for (let key in products[0]) {
    console.log(key, products[0][key]);
}