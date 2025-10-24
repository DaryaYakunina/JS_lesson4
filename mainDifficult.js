// Сложный уровень

// Задача 11
function fibonacci(n) {
  let a = 1;
  let b = 1;
  for (let i = 3; i <= n; i++) {
    let c = a + b;
    a = b;
    b = c;
  }
  return b;
}

console.log("Задача №11:");
const nFib = 7;
console.log(`${nFib}-е число Фибоначчи: `+ fibonacci(nFib));


// Задача 12
function reverseNumber(num) {
    const strNumber = String(Math.abs(num));
    let strResult = '';

    for (i=strNumber.length-1; i>=0; i--)
    {
        strResult += strNumber[i];
    }

    return strResult;
}

console.log("Задача №12:");
const numberVar = '-123.12jhj468';
if (isNaN(Number(numberVar))) 
    console.log('Некорректное значение параметра');
else
    console.log(`Число ${numberVar} в обратном порядке выглядит так:` + reverseNumber(numberVar));


// Задача 13
function isPalindrome(num) {
    if (num<0) return false;

    let strResult = reverseNumber(num);

    if (strResult === String(num))
        return true;
    else return false;
}

console.log("Задача №13:");
const polindrome = -12321;
console.log(`Число ${polindrome} является полиндромом - ` + isPalindrome(polindrome));


// Задача 14
function divisors(n) {
    let strResult = '';
    for (let i=1; i<=n; i++) 
    {
        if ((n%i)===0) 
            strResult += (i + ' ');
    }

    return strResult;
}

console.log("Задача №14:");
const divisorsFor = 12;
console.log(divisors(divisorsFor));


// Задача 15
function isPrime(n) {
    let divisorsCount = 0;
    for (let i=1; i<=n; i++) 
    {
        if ((n%i)===0) 
            divisorsCount++;
    }

    if (divisorsCount===2) 
        return true;
    else
        return false;
}

console.log("Задача №15:");
const primeNum = 1;
console.log(`Число ${primeNum} является простым - ` + isPrime(primeNum));
