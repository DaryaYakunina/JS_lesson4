// Простой уровень

// Задача 1
function sumTo(n) {
    if (n<1) return -1;
    
    let sum = 0;
    for (let i=1; i<=n; i++)
    {
        sum+=i;
    }
    return sum;
}

console.log("Задача №1:");
const N = 5;
const summa = sumTo(N);
if (summa===-1)
    console.log("Ошибочно введено число N!");
if (summa!==-1)
    console.log(`Сумма чисел от 1 до ${N} равна ${summa}`);


// Задача 2
function pow(base, exponent) {
    let result=1;

    if (exponent>=1)
    {
        for (let i=1; i<=exponent; i++)
        {
            result = result*base;
        }
    }

    if (exponent<0)
    {
        for (let i=1; i<=(-exponent); i++)
        {
            result = result/base;
        }
    }
    
    return result;
}

console.log("Задача №2:");
const varBase = 5;
const varExponent = -2; 
const powerNumber = pow(varBase, varExponent);
console.log(`${varBase} в степени ${varExponent} равно ${powerNumber}`);


// Задача 3
function countEven(n) {
    if (n<1) return -1;
    
    let evenNumbersCount = 0;
    for (let i=1; i<=n; i++)
    {
        if (i%2 === 0) evenNumbersCount++;
    }
    return evenNumbersCount;
}

console.log("Задача №3:");
const varN = 10;
const evenCount = countEven(varN);
if (evenCount===-1)
    console.log("Ошибка! N<1!");
if (evenCount!==-1)
    console.log(`От 1 до ${varN} четных чисел: ${evenCount}`);


// Задача 4
factorial = (n) => {
    if (n<0) return -1;
    
    let result = 1;
    for (let i=1; i<=n; i++)
    {
        result = result*i;
    }
    return result;
}

console.log("Задача №4:");
const varNFactorial = 5;
const factorialResult = factorial(varNFactorial);
if (factorialResult===-1)
    console.log("Ошибка! N<0!");
if (factorialResult!==-1)
    console.log(`Факториал ${varNFactorial} равен ${factorialResult}`);


// Задача 5
repeatText = (text, count) => {   
    let resultStr = '';
    for (let i=0; i<count; i++)
    {
        resultStr = resultStr+text;
    }
    return resultStr;
}

console.log("Задача №5:");
const repeatCount = 3;
const repeatStr = 'Hi';
console.log(`Повторение ${repeatStr} ${repeatCount} раз(а) - "${repeatText(repeatStr,repeatCount)}"`);


