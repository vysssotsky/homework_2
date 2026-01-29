"use strict";

/*
 
Автор: Высоцкий Владислав 
*/

// 1. Базовый вызов
function sayHello() {
  console.log("Hello, JS!");
}

sayHello();

// 2. Параметры
function greet(name) {
  console.log(`Hello, ${name}`);
}

greet("Alex");

// 3. Приветствие с проверкой
function greetWithCheck(name) {
  if (name === undefined) {
    return "Hello, stranger";
  }
  return `Hello, ${name}`;
}

console.log(greetWithCheck("John"));
console.log(greetWithCheck());

// 4. Возведение в квадрат
function square(x) {
  return x * x;
}

console.log(square(5)); // 25

// 5. Сумма массива
function sumArray(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }

  return sum;
}

console.log(sumArray([1, 2, 3, 4])); // 10
