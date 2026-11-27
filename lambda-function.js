/* 
- Còn gọi là arrow function
- Là cách viết ngắn gọi hơn cho function 
- Sử dụng dấu =>
*/

// B1 
const hello = (name) => {
    return (`Hello ${name}`);
}
console.log(hello("Hiền"));

// B2
const value = (price, quantity, discount) => {
    return price * quantity - discount;
}
console.log(value(100, 5, 100));


/* Biến thể 1 
- Nếu chỉ có 1 dòng code => có thể rút gọn cặp ngoặc nhọn
*/
const add = (a, b) => a + b;
console.log(add(10, 20));

/* Biến thể 2
- Không có tham số
- Vẫn cần có cặp ngoặc tròn rỗng
*/
const greet = () => console.log("Hello!");
greet();

const getRandom = () => Math.random();
console.log(getRandom());

/* Biến thể 3
- Một tham số: Có thể bỏ dấu ngoặc tròn ở biến
*/
const double = x => x * 2;
console.log(double(3));
