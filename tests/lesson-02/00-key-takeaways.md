# Key Takeaways Of Lesson 02
## JavaScript
1. **What is JavaScript**
    - **a programming language**
    - create in 1995 by **Brendan Eich**
2. **Advantages of JS**
    - Supported browser working well
3. **Important syntaxes in JavaScript**

    ***To run the JS codes in Git Bash: node parentPath/file.js***

    - **Printing something**
        ```javascript
        console.log("key-takeaways-lesson02");
        ```
    - **Variable and Constant**
        ```javascript
        //constant (hằng) - using const when the value which is assigned to the variable never changes (default value)
        const myName = "My Ha";
        //variable (biến) - using let when make sure need update/reassign new value for variable
        let myToeicScores = 675;
        myToeicScores = 790;
        ```
    - **Number**
        ```javascript
        //integer - số nguyên ex: 1, 2, 3...
        const pagesOfBook = 100;
        //double - sô thực (số thập phân) ex: 1.2, 0.5
        const myScore = 9.5 ;
        //Infinity: âm hay dương vô cực, khi két quả phép tính vượt quá giới hạn
        const ininityNum = 100/0;
        console.log(ininityNum);
        //NaN - Not a number: giá trị của phép toán ko hợp lệ. Ex: số * ký tự
        const myNan = 100 * 'a';
        console.log(myNan);
        ```
    - **String**
        ```javascript
        //Có 3 cách trình bày:
        const no = "Ha"; // Dùng nháy kép
        const nor = 'Haa'; // Dùng nháy đơn
        const norway = `Haaland`; // Dùng “backtick”
        ```
    - **Boolean**
        ```javascript
        //Including 2 values: true and false
        const isRich = false;
        const fullTask = true;
        ```
    - **Comparison**
        ```javascript
        //chia làm ba nhóm
        const a = 10;
        const b = 20;
        const c = 20;
        //1. so sáng lớn/ nhỏ hơn
        console.log(a < b); // true
        console.log(a > b); // false
        console.log(a <= b); // true
        console.log(a >= b); // false

        //2. so sánh bằng
        console.log(a === b); // false
        console.log(b === c); // true

        //3. so sáng không bằng
        console.log(a !== b); // true
        console.log(b !== c); // false
        ```
    - **Unary Operator (Toán tử một ngôi)**
        ```javascript
        //áp dụng cho 1 toán hạng uy nhất
        //Prefix: đặt trc toán hạng, return giá trị sau khi thay đổi
        let a = 10;
        b = ++a; // a = 10, b = 11 => tâng lên 11 rồi trả về => b có giá trị 11

        //Postfix: đặt sau toán hạng, return giá trị trước khi thay đổi
        let c = 10;
        d = c++; // c = 11, d = 10 => trả về giá trị c trước khi tăng => d có giá trị 10
        ```
