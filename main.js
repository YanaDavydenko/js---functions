//Створи функцію, яка буде виводити кількість переданих їй аргументів.

function countArgs() {
    console.log("Кількість аргументів:", arguments.length);
}

countArgs(1, 2, 3);    
countArgs("a", "b");      
countArgs();  

//Напиши функцію, яка приймає 2 числа і повертає :
//-1, якщо перше число менше, ніж друге; 
//1 - якщо перше число більше, ніж друге; 
//0 - якщо числа рівні.
function compareNumbers(a, b){
    if(a < b) return -1;
    else if (a > b) return 1;
    else return 0;
}
console.log(compareNumbers(5, 42));
console.log(compareNumbers (42, 5));
console.log(compareNumbers (5, 5));

//Напиши функцію, яка обчислює факторіал переданого їй числа.

function findFactorial(n){
    let res =1;
    for (let i = 2; i <= n; i++){
        res*=i;
    }
    return res;
}
console.log(findFactorial(5));

//Напиши функцію, яка приймає три окремі цифри і перетворює їх в одне число. 
// Наприклад: цифри 1, 4, 9 перетворяться в число 149.

function combineDigits(a, b, c){
    return Number("" + a + b + c );
}
console.log(combineDigits(4, 8, 3));

//Напиши функцію, яка приймає довжину і ширину прямокутника і обчислює його площу.
//  Якщо в функцію передали 1 параметр, то вона обчислює площу квадрата.

function calculareSquare(width, length){
    if (length === undefined) length = width;
    return width * length;
}
console.log(calculareSquare(3));
console.log(calculareSquare(3, 8));

//Напиши функцію, яка перевіряє, чи є передане їй число “досконалим числом”. 
// Досконале число - це число, яке дорівнює сумі всіх своїх дільників.

function isPerfectNumber(number){
    let res = 0;
    for (let i = 1; i < number; i++){
        if (number%i === 0)
            res+=i;
    }
    if (number===res)
        console.log( `${number} is a perfect number`);
    else
        console.log (`${number} is not a perfect number`);
    return res;
}
isPerfectNumber(3256);
isPerfectNumber(496);

//Напиши функцію, яка приймає мінімальне і максимальне значення для
//  діапазону, і виводить тільки ті числа з діапазону, які є досконалими.
//  Використовуй написану раніше функцію, щоб дізнатися, чи є це число досконалим.

function findPerfectNumbersInRange(min, max){
    for (let j = min; j <= max; j++){
        if(isPerfectNumber(j)) console.log(j);
    }
}
findPerfectNumbersInRange(0, 100);