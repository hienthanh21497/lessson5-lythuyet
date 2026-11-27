
## 1. Website có các khối
- Text
- Hình ảnh
- Liên kết
- Textbox

## 2. Cấu trúc trong tab Element (F12) được gọi là DOM (Document Object Model)
- Các phần tử nhỏ trong trang web được gọi là Node  
- VD:
``` 
<option value="usa">United States</option>    
```
`<option` là thẻ mở  
`</option>` là thẻ đóng    
`United States` là text  
`value` là thuộc tính  
`"usa"` là giá trị của thuộc tinh

- Trên thực tế có nhiều thẻ khác nhau
    - Thẻ tiêu chuẩn: thẻ do tổ chức uy tín mozilla định nghĩa
        - Thẻ cấu trúc cơ bản:
            - `<html>` - Thẻ gốc của trang
            - `<head>` - Chưa metadata: Tiêu đề website, hiển thị google 
            - `<body>` - Nội dung của website hiển thị 
            - `<div>` - Khối/container chung 
            - `<span>` - Inline container 
            - `<header>` - Phần đầu trang
            - `<footer>` - Phần chân trang 
            - `<nav>` - Menu điều hướng 
            - `<section>` - Nội dung chính 
        - Thẻ nội dung:
            - `<h1> đến <h6>` - Tiêu đề cấp 1 đến cấp 6
            - `<p>` - Định nghĩa đoạn văn bản
            - `<a>` - Tạo liên kết đến trang khác, file, email hoặc vị trí trong trang
            - `img` - Thẻ hình ảnh, img là thẻ tự động
            - `<ul>` - Tạo danh sách không thứ tự
            - `<ol>` - Tạo danh sách có thứ tự
            - `<li>` - Định nghĩa mục trong danh sách `<ol>`
            - `<table>` - Tạo bảng dữ liệu. `<thead>` - Chứa phần đầu của bảng. `<tbody>` - Chưa nội dung chính. `<tfoot>` - Chứa phần chân bảng. `<tr>` - Tạo hàng. `<th>` - Tạo ô tiêu đề. `<td>` - Tạo ô dữ liệu
        - Thẻ Form (Quan trọng cho testing)
            - `<form>` - Tạo biểu mẫu để thu thập dữ liệu từ user. Bên trong thẻ form sẽ chứa các loại thẻ khác như label, input, button,...
            - `<input>` - Ô input, có nhiều dạng input
            - `<button>` - nút bấm
            - `<select>` và `<option>`: dropdown. `<select>` -  để tạo danh sách thả xuống, `<option>` để định nghĩa các lựa chọn
            - `<textarea>` - Dùng để tạo vùng nhập văn bản nhiều dòng
    - Thẻ tự định nghĩa: do dev/website tự định nghĩa

- Demo các thẻ: https://material.playwrightvn.com/035-DOM-elements.html

## 3. Selector
 3 loại selector thường dùng
 - Xpath
    - Dùng được trong hầu hết các trường hợp
    - Đa dạng, có khả năn tìm phần tử khó
    - Hơi dài
    - VD: `//button[normalize-space() = 'Add to cart'`
 - CSS selector
    - Ngắn gọn
    - Dùng cho các trường hợp dễ tìm
    - Không linh hoạt = Xpath
    - VD: `.add-to-cart`
 - Playwright selector
    - Chỉ dùng riêng cho playwright
    - Cú pháp ngắn gọn, không phụ thuộc vào cấu trúc DOM
    - VD: `page.getByText("Add to cart")`

 ### 3.1 Xpath
 Có 2 loại
 - Tuyệt đối: đi dọc theo cây DOM, bắt đầu bởi 1 `/`
 - Tương đối: tìm dựa vào đặc tính, bắt đầu bởi 2 ``//``
    - VD: `//tênthẻ[@thuộctính="giátrị"]`
 Nên dùng Xpath tương đối

 ## 4. Playwright basic syntax
 - Automation = tương tác + verify
 - `test`: Đơn vị cơ bản để khai báo 1 test
    - VD: 
 ```
 import { test } from '@playwright/test';

test('<tên test>', async ({ page }) => {
  // Code của test
});
 ```
 - `step`: Đơn vị nhỏ hơn test, dùng để khai báo từng step của testcase
    - Lưu ý: step nên được map 1-1 với test case để dễ dàng maintain.
    - VD: 
 ```
await test.step('Tên step', async () => {
  // Code here
});

------

test('<tên test>', async ({ page }) => {
  await test.step('Tên step', async () => {
    // Code here
  });
});
 ```

 - Navigate tới page:
 ```
 await page.goto('https://material.playwrightvn.com/')
 ```

 - Click
    - Single click:
    ```
    await page.locator("//button).click()
    ```
    - Double click
    ```
    await page.locator("//button").dblclick();
    ```
    - Click chuột phải   
    ```
    page.locator("//button").click({
    button: 'right'
    })
    ```
    - Click chuột kèm bấm phím khác   
    ```
    page.locator("").click({
    modifiers: ['Shift'],
    })
    ```
- Input
    - Fill: Giống việc bạn paste content vào một ô input
        ```
        page.locator("//input").fill('Playwright Viet Nam');
        ```
    - pressSequentially: Giống việc bạn gõ từng chữ cái vào ô input
        ```
        page.locator("//input").pressSequentially('Playwright Viet Nam', {
        delay: 100,
        });
        ```
- Radio/checkbox:
    - Lấy giá trị hiện tại đang là check hay không:
    ```
    const isChecked =
    page.locator("//input").isChecked();
    ```
    - Check/ uncheck
    ```
    page.locator("//input").check();
    page.locator("//input").setChecked(false);
    ```
- Select
    ```
    await page.locator('//select[@id="country"]')
    .selectOption({ label: 'USA' })
    ```
- Upload file
    ```
    await page.locator("//input[@id='profile']").setInputFiles("<file-path>");
    ```

## 5. Dialog
- Dialog cần được handle trước khi thực hiện action mà dialog sẽ xuất hiện
```
page.on('dialog', async dialog => dialog.accept())
await page.click("//button[text()='Delete']");
```