// Средний уровень

// Задача 6
function printRange(start, end) {
    if ((isNaN(Number(start)))||(isNaN(Number(end)))) return "Задайте числовые параметры!";
    if (start>end) return "Первый параметр больше второго!"; 

    let resultStr = '';
    for (let i=start; i<=end; i++)
    {
        resultStr += String(i)+' ';
    }
    return resultStr;
}

console.log("Задача №6:");
const startVar = 3;
const endVar = 7;
let masStr = printRange(startVar, endVar);
console.log(masStr);


// Задача 7
function countDigits(num) {
    if (isNaN(Number(num))) return -1;

    const onlyNumbers = String(num).replace(/\D/g, '');

    return onlyNumbers.length;
}

console.log("Задача №7:");
const numberVar = '-22.2';
const countDigitsResult = countDigits(numberVar);
if (countDigitsResult===-1)
    console.log("Задайте числовой параметр!");
if (countDigitsResult!==-1)
    console.log(`В числе "${numberVar}" ${countDigitsResult} цифр(ы)`);


// Задача 8
function sumDigits(num) {
    if (isNaN(Number(num))) return -1;

    let sum = 0;
    let onlyNumbers = String(num).replace(/\D/g, '');

    while (onlyNumbers > 0) {
        sum += onlyNumbers % 10;
        // Отбрасываем последнюю цифру
        onlyNumbers = Math.floor(onlyNumbers / 10);
    }
    return sum;
}

console.log("Задача №8:");
const numVar = '1123';
const sumDigitsResult = sumDigits(numVar);
if (sumDigitsResult===-1)
    console.log("Задайте числовой параметр!");
if (sumDigitsResult!==-1)
    console.log(`Сумма всех цифр числа"${numVar}": ${sumDigitsResult}`);


// Задача 9
multiplicationTable = (n) => {
    for (let i=1; i<=10; i++)
    {
        console.log (`${n} x ${i} = ` + n*i);
    }
}

console.log("Задача №9:");
const N = 7;
multiplicationTable (N);


// Задача 10
function countdown(from) {
    if (from<1) return "Введите параметр больше 1!";

    let resultString = '';
    while (from>=1)
    {
        resultString = resultString + from + ' '
        from--;
    }

    return resultString;
}

console.log("Задача №10:");
const fromVar = 10;
console.log(countdown(fromVar));
