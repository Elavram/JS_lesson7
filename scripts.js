/*
    Напишите программу, которая генерирует случайным образом новый пароль, состоящий из 8 чисел (параметром можно задавать длину) и возвращает результат. По желанию, доработайте функцию: сделайте генератор паролей из латинских символов, целых чисел и специальных символов: _-&*^$#@+; минимум один большой символ, одна цифра, один спец. символ.
*/

function makePassword(count) {
    if (count < 8) return 'Минимальная длина пароля: 8';

    let password = '';
    let numbers = '01234567890'
    let symbols = '_-&*^$#@+';
    let nsl = 'qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM01234567890_-&*^$#@+';
    let upLetters = 'QWERTYUIOPASDFGHJKLZXCVBNM';
    for (let i = 0; i < count - 3; i++) {
        password += nsl[Math.round(Math.random() * (nsl.length - 1))];
    }

    password = password.split('');

    password.splice([Math.round(Math.random() * (password.length - 1))], 0, numbers[Math.round(Math.random() * (numbers.length - 1))]);
    password.splice([Math.round(Math.random() * (password.length - 1))], 0, symbols[Math.round(Math.random() * (symbols.length - 1))]);
    password.splice([Math.round(Math.random() * (password.length - 1))], 0, upLetters[Math.round(Math.random() * (upLetters.length - 1))]);

    return password.join('');
}

console.log(makePassword(2));

/*
    Создайте функцию, которая создает произвольный HTML-элемент в <body> в виде круга/овала/квадрата/прямоугольника. Функция должна принимать параметры: width, height, radius, color; создавать запись "<div style="width: 200px; height: 100px, border-radius: 5px; background-color: red;"></div>". Данное значение добавляйте через document.write
    Доработать функцию так, чтобы она могла рисовать треугольники.
*/

function makeFigure(tr, width, height, radius, color = '') {

    if (width == 0 || isNaN(width)) width = Math.round(Math.random() * (500 - 200) + 200);
    if (height == 0 || isNaN(height)) height = Math.round(Math.random() * (500 - 200) + 200);
    if (radius == undefined || isNaN(radius)) radius = Math.round(Math.random() * 50);
    if (!color) {
        for (let i = 0; i < 6; i++) {
            color += Math.round(Math.random() * 9);
        }
    }

    if(tr == 'tringle') {
        document.write(`<div style="width: ${width}px; height: ${height}px; border-left: ${width/2}px solid transparent; border-right: ${width/2}px solid transparent; border-bottom: ${height}px solid #${color}; margin: 25px"></div>`);
        return
    }
 
    document.write(`<div style="width: ${width}px; height: ${height}px; border-radius: ${radius}%; background-color: #${color}; margin: 25px"></div>`);

    return;
}

makeFigure('tringle');
makeFigure('', 100, 256, 0);
makeFigure('tringle', 250, 100, 25, 221400);
makeFigure();
makeFigure('tringle', 200, 250, 12, 245671);