/* Là function không có tên
- Được sử dụng khi function chỉ dùng 1 lần hoặc làm callback
*/
// Named function (có tên)
function namedFunction() {
  console.log("I have a name!");
}
namedFunction();

/*
// Anonymous function (không tên)
function() { // SyntaxError! Không thể đứng một mình
  console.log("I'm anonymous!");
}
  */

// Anonymous function phải được sử dụng ngay
// 1. Gán cho biến
const anonymousFunc = function() {
  console.log("I'm anonymous but stored in a variable!");
};

// 2. Dùng làm callback
setTimeout(function() {
  console.log("Anonymous callback!");
}, 1000);