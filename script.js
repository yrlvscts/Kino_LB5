// елементи сторінки
// знаходимо всі картки фільмів у каталозі
const movies = document.querySelectorAll('.movies .movie');
// знаходимо кнопки категорій
const buttons = document.querySelectorAll('.categories button');
const search = document.getElementById('search');// поле пошуку
// напис із кількістю знайдених фільмів
const count = document.getElementById('count');
// повідомлення, якщо нічого не знайдено
const empty = document.getElementById('empty');
const heading = document.getElementById('catalog-title');// заголовок над картками
// спочатку вибрана категорія з усіма фільмами
let category = 'all';

// для пошуку та вибору категорії
function showMovies() {
    const text=search.value.toLowerCase().trim();// робимо літери маленькими та прибираємо пробіли по краях
    let total=0;
    for (let i = 0; i <movies.length; i++) {
        const title = movies[i].querySelector('h3').textContent.toLowerCase();// беремо назву фільму з заголовка картки
        const genres=movies[i].getAttribute('data-genres');
        const rightCategory = category === 'all' || genres.includes(category);
        const rightTitle = title.includes(text);

        if (rightCategory && rightTitle) {
            movies[i].hidden = false;
            total++;
        } else {
            movies[i].hidden=true;}
    }
    heading.textContent = 'Добірка для твого вечора';
    // показуємо кількість знайдених фільмів
    count.textContent = 'Знайдено фільмів: ' + total;
    // приховуємо повідомлення, якщо знайдено хоча б один фільм
    empty.hidden = total !== 0;
}
for (let i = 0; i < buttons.length; i++) {// для кнопок категорій
    // виконується після натискання кнопки
    buttons[i].onclick = function () {
         // запам'ятовуємо вибрану категорію
        category = buttons[i].getAttribute('data-category');
        // очищаємо пошук
        search.value = '';
        for (let j = 0; j < buttons.length; j++) {
            // прибираємо виділення з усіх кнопок
            buttons[j].classList.remove('active');
            buttons[j].setAttribute('aria-pressed', 'false');}

        buttons[i].classList.add('active');
        // позначаємо кнопку як вибрану для програм читання з екрана
        buttons[i].setAttribute('aria-pressed', 'true');
        showMovies();};
}
search.oninput = showMovies;// для пошуку під час введення

//кнопка пошуку та клавіші enter
document.getElementById('search-form').onsubmit = function (event) {
    event.preventDefault();// не даємо формі перезавантажити сторінку
    showMovies();
};
document.getElementById('random-button').onclick = function () {// для випадкового фільму з усієї добірки
    // math.random дає число від 0 до 1 не включаючи 1
    // mathfloor округлює результат униз до цілого числа
    const number = Math.floor(Math.random() * movies.length);
    search.value = '';
    category = 'all';
  // виділяємо першу кнопку «усі»
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('active');
        buttons[i].setAttribute('aria-pressed', 'false');
    }
    buttons[0].classList.add('active');
    buttons[0].setAttribute('aria-pressed', 'true');
    // приховуємо всі картки крім випадково вибраної
    for (let i = 0; i < movies.length; i++) {// залишаємо тільки вибраний фільм
        movies[i].hidden = i !== number;}

    heading.textContent = 'Сьогодні дивимося…';
    count.textContent = 'Випадковий фільм з усієї добірки';
    empty.hidden = true;};
window.onpageshow = function () {// очищення пошуку після відкриття сторінки
    search.value = '';// очищаємо текст, який браузер міг запам'ятати
    buttons[0].click();// натискаємо кнопку усі, щоб повернути весь каталог
};
