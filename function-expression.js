// Định nghĩa function = cách gán cho nó 1 biến

// B1
const hello = function (name) {
    return (`Hello ${name}`);
}
console.log(hello("Hiền"));


// B2
const value = function (price, quantity, discount) {
    return price * quantity - discount
}
console.log(value(100, 5, 10))