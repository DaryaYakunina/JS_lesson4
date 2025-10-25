// Задачи со звездочкой

// Задача 16
function getSumOfOddNumbers(start, end) {
    let sum = 0;
    for (let i=start; i<=end; i++) 
    {
        if ((i%2)!==0) 
            sum += i;
    }

    return sum;
}

console.log("Задача №16:");
const startVar = 1;
const endVar = 99;
console.log(`Сумма нечетных чисел от ${startVar} до ${endVar} равна `+ getSumOfOddNumbers(startVar, endVar));


// Задача 17
function getNumberOfZeros(num) {
    const strNumber = String(num);
    let zerosCount = 0;

    for (let i=0; i<strNumber.length; i++) 
    {
        if (strNumber[i]==='0') 
            zerosCount++;
    }

    return zerosCount;
}

console.log("Задача №17:");
const numberVar = 10020;
console.log(`Количество нулей в числе ${numberVar} равно `+ getNumberOfZeros(numberVar));


// // Задача 18
function getFirstDigitOfNumber(num) {
    const strNumber = String(num);
    return strNumber[0];
}

console.log("Задача №18:");
const numberForDigit = 9876;
console.log(`Первая цифра числа ${numberForDigit}: `+ getFirstDigitOfNumber(numberForDigit));


// Задача 19
function countDivisions(num) {
    let currentNumber = num;
    let countDiv = 0;

    while (currentNumber%2 === 0)
    {
        currentNumber = currentNumber/2;
        countDiv++;
    }

    return countDiv;
}

console.log("Задача №19:");
const numForCountDiv = 40;
console.log(`Число ${numForCountDiv} делится на 2, пока не станет нечетным `+ countDivisions(numForCountDiv) + ' раз(а)');


// Задача 20
function createCounter() { 
  let count = 0; 
  return function(arg) { 
    if (arg==='reset') {
        count=0;
    }
        
    count++; 

    if (arg==='get') {
        console.log(`Текущее значение счетчика: ${count}`); 
    }

    console.log(`Вызов №${count}`); 
  }; 
} 

const counter = createCounter();

console.log("Задача №20:");
counter();
counter();
counter();
counter('reset');
counter();
counter();
counter('get');
counter();


