const input = document.getElementById('gmail_input');
const button = document.getElementById('gmail_button');
const result = document.getElementById('gmail_result');

const gmailRegExp = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;


button.addEventListener('click', ()=>{
    const value = input.value.trim();
    if (gmailRegExp.test(value)){
        result.textContent = 'Почта верна';
        result.style.color = 'green';
    }else{
         result.textContent = 'Почта не верна';
         result.style.color = 'red';
    }
});


const innRegExp = /^(\d{10}|\d{12})$/;

button.addEventListener('click', () => {
    const value = input.value.trim();

    if (innRegExp.test(value)) {
        result.textContent = 'ИНН верный по формату';
        result.style.color = 'green';
    } else {
        result.textContent = 'ИНН неверный (должно быть 10 или 12 цифр)';
        result.style.color = 'red';
    }
});

