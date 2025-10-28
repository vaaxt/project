const phoneInput = document.querySelector('#phone_input');
const phoneButton = document.querySelector('#phone_button');
const phoneSpan = document.querySelector('#phone_result');


const reqExp = /^\+996 [2579]\d{2} \d{2}-\d{2}-\d{2}$/

phoneButton.addEventListener('click', ()=>{
    if (reqExp.test(phoneInput.value)){
        phoneSpan.innerHTML = 'Этот номер существует';
        phoneSpan.style.color = 'green';
    }else {
        phoneSpan.innerHTML = 'Этот номер не существует';
        phoneSpan.style.color = 'red';
    }
})




// Получаем все элементы
const tabs = document.querySelectorAll('.tab_content_item');
const contents = document.querySelectorAll('.tab_content_block');

let current_Index = 0; // текущий активный слайд
const intervalTime = 3000; // интервал автослайдера в мс

// Функция для активации таба по индексу
function activateTab(index) {
    // Сначала удаляем классы active у всех
    tabs.forEach(tab => tab.classList.remove('tab_content_item_active'));
    contents.forEach(content => content.classList.remove('active'));

    // Добавляем класс active выбранным элементам
    tabs[index].classList.add('tab_content_item_active');
    contents[index].classList.add('active');

    current_Index = index; // обновляем текущий индекс
}

// Событие клика на таб
tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
        activateTab(index);
    });
});

// Автослайдер
setInterval(() => {
    let nextIndex = current_Index + 1;
    if (nextIndex >= tabs.length) nextIndex = 0; // если дошли до конца, возвращаемся к первому
    activateTab(nextIndex);
}, intervalTime);

























// //TAB SLIDER
// const tabsContentCards = document.querySelectorAll('.tab_content_block');
// const tabsItems = document.querySelectorAll('.tab_content_item');
// const tabsItemsParents =  document.querySelector('.tab_content_items');






// const hightTabsContentCards = () =>{
//     tabsContentCards.forEach((tabsContentCard)=>{
//         tabsContentCard.style.display = 'none'
//     })
//     tabsItems.forEach((tabItem)=>{
//         tabItem.classList.remove('tab_content_item_active')
//     })
// }

// const showTabsContentCards = (indexElement = 0)=>{
//     tabsContentCards[indexElement].style.display = 'block';
//     tabsItems[indexElement].classList.add('tab_content_item_active')
// }

// hightTabsContentCards();
// showTabsContentCards();


// tabsItemsParents.onclick = (event) => {
//     if (event.target.classList.contains('tab_content_item')){
//         tabsItems.forEach((tabItem, tabItemIndex)=>{
//             if(event.target === tabItem){
//                 hightTabsContentCards()
//                 showTabsContentCards(tabItemIndex)
//             }
//         })
//     }
// }

// let curretIndex = 0; // Первая вкладка
// let intervalId; //Переменная для хранения интервала

// //Ф-ция для автоматического переключения

// const startAuthoSlider = ()=>{
//     intervalId = setInterval(()=>{
//         hightTabsContentCards();
//         showTabsContentCards(curretIndex);
//         curretIndex = (curretIndex +1) % tabsItems.length;
//     }, 2000); // 2сек
// }
// //Запуск автослайдера
// startAuthoSlider();

// //Остановка слайдера при клике на вкладку

// tabsItemsParents.onclick = (event) => {
//     clearInterval(intervalId);
//     if (event.target.classList.contains('tab_content_item')){
//         tabsItems.forEach((tabItem, tabItemIndex) =>{
//             if(event.target === tabItem){
//                 hightTabsContentCards();
//                 showTabsContentCards(tabItemIndex);
//                 curretIndex = tabItemIndex;
//                 startAuthoSlider();
//             }
//         })
//     }
// }



// Находим элементы на странице
const card = document.querySelector('.card');
const btnPrev = document.querySelector('#btn-prev');
const btnNext = document.querySelector('#btn-next');

// Массив данных (тут прописываешь картинки и описания)
const cardsData = [
  {
    img: '',
    text: 'Seele Vollerei'
  },
  {
    img: '',
    text: 'Kiana  Kaslana'
  },
  {
    img: '',
    text: 'Bronya Zaychik'
  },
  {
    img: 'https://zilliongamer.com/uploads/honkai-star-rail/news/yayi-leak/yayi-model-2.jpg',
    text: 'Raiden Mei'
  }
  
];

// Индекс текущей карточки
let currentIndex = 0;

// Функция для отображения карточки
function showCard(index) {
  const data = cardsData[index];
  card.innerHTML = `
    <img src="${data.img}" alt="Фото ${index + 1}" style="width:100%; border-radius:10px;">
    <p style="text-align:center; margin-top:10px;">${data.text}</p>
  `;
}

// Изначально показываем первую карточку
showCard(currentIndex);

// Обработчик для кнопки "Next"
btnNext.addEventListener('click', () => {
  currentIndex++;
  if (currentIndex >= cardsData.length) {
    currentIndex = 0; // возвращаемся к первой
  }
  showCard(currentIndex);
});

// Обработчик для кнопки "Prev"
btnPrev.addEventListener('click', () => {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = cardsData.length - 1; // переходим к последней
  }
  showCard(currentIndex);
});















