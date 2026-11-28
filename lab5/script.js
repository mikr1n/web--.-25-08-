const EPSILON = 1e-5;

function showResult(element, text, isError = false) {
  element.textContent = text;
  element.classList.toggle('error', isError);
}

function parseNumbers(text) {
  const trimmed = text.trim();
  if (!trimmed) return null;
  const parts = trimmed.split(/[\s,;]+/);
  const numbers = [];
  for (let i = 0; i < parts.length; i++) {
    const number = Number(parts[i]);
    if (!Number.isFinite(number)) return null;
    numbers[numbers.length] = number;
  }
  return numbers;
}

function isLeapYear(year) {
  return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
}

document.querySelector('#date-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const day = Number(document.querySelector('#day').value);
  const month = Number(document.querySelector('#month').value);
  const year = Number(document.querySelector('#year').value);
  const result = document.querySelector('#date-result');
  if (![day, month, year].every(Number.isInteger) || year < 1 || month < 1 || month > 12) {
    showResult(result, 'Введите целые числа: день, месяц и год.', true);
    return;
  }
  const daysInMonth = [31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (day < 1 || day > daysInMonth[month - 1]) {
    showResult(result, `Такой даты нет: в этом месяце ${daysInMonth[month - 1]} дн.`, true);
    return;
  }
  const yearType = isLeapYear(year) ? 'високосный, 366 дней' : 'невисокосный, 365 дней';
  showResult(result, `Дата ${String(day).padStart(2, '0')}.${String(month).padStart(2, '0')}.${year} корректна. Год ${yearType}.`);
});

document.querySelector('#sum-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const result = document.querySelector('#sum-result');
  const values = parseNumbers(document.querySelector('#sum-array').value);
  if (!values) {
    showResult(result, 'Введите массив действительных чисел.', true);
    return;
  }
  let first = -1;
  let last = -1;
  for (let i = 0; i < values.length; i++) {
    if (Math.abs(values[i] - Math.E) <= EPSILON) {
      if (first === -1) first = i;
      last = i;
    }
  }
  if (first === -1) {
    showResult(result, 'В массиве нет элементов, близких к e с точностью 10⁻⁵.', true);
    return;
  }
  let sum = 0;
  for (let i = first + 1; i < last; i++) sum += values[i];
  showResult(result, `Индексы граничных элементов: ${first + 1} и ${last + 1}. Сумма между ними: ${sum}.`);
});

function isPrime(number) {
  if (number < 2) return false;
  for (let divisor = 2; divisor * divisor <= number; divisor++) {
    if (number % divisor === 0) return false;
  }
  return true;
}

function hasPrimeDigitSum(value) {
  const integerPart = Math.floor(Math.abs(value));
  const digitSum = String(integerPart).split('').reduce((sum, digit) => sum + Number(digit), 0);
  return isPrime(digitSum);
}

document.querySelector('#filter-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const result = document.querySelector('#filter-result');
  const values = parseNumbers(document.querySelector('#filter-array').value);
  if (!values) {
    showResult(result, 'Введите массив действительных чисел.', true);
    return;
  }
  const removed = values.filter(hasPrimeDigitSum);
  const remaining = values.filter((value) => !hasPrimeDigitSum(value));
  showResult(result, `Удалены: [${removed.join(', ') || 'нет'}]. Остались: [${remaining.join(', ')}].`);
});

document.querySelector('#word-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const result = document.querySelector('#word-result');
  const sentence = document.querySelector('#sentence').value;
  const words = sentence.match(/[A-Za-zА-Яа-яЁё]+(?:[-’'][A-Za-zА-Яа-яЁё]+)*/g) || [];
  if (!words.length) {
    showResult(result, 'Введите предложение с буквами.', true);
    return;
  }
  const longestLength = words.reduce((max, word) => Math.max(max, word.length), 0);
  const longestWords = words.filter((word) => word.length === longestLength);
  showResult(result, `Самое длинное слово: ${longestWords.join(', ')} (${longestLength} букв${longestLength === 1 ? 'а' : longestLength < 5 ? 'ы' : ''}).`);
});