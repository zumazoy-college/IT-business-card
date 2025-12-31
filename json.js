// Переключение темы
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-theme');
    if (body.classList.contains('light-theme')) {
        themeToggle.textContent = 'Тёмная тема';
    } else {
        themeToggle.textContent = 'Светлая тема';
    }
});

// Интерактивные элементы
const askBtn = document.getElementById('askBtn');
const hideBtn = document.getElementById('hideBtn');
const response = document.getElementById('response');

const moroiResponses = [
    "Я чувствую твой страх... он питает меня.",
    "Ты будешь следующим. Я уже выбрал тебя.",
    "Свет не спасёт тебя на этот раз.",
    "Я становлюсь сильнее с каждой душой...",
    "Ты слышишь эти шаги? Они становятся ближе.",
    "Беги... это сделает охоту интереснее.",
    "Твои устройства не помогут тебя найти меня.",
    "Я был здесь до тебя... и останусь после."
];

const hideResponses = [
    "Где ты? Я найду тебя...",
    "Ты думаешь, что можешь спрятаться от меня?",
    "Я знаю все твои укрытия...",
    "Ш-ш-ш... не дыши так громко.",
    "Ты только отсрочиваешь неизбежное.",
    "Я найду тебя по твоему дыханию...",
    "Даже в шкафу ты не в безопасности.",
    "Ты не первый, кто пытается спрятаться..."
];

askBtn.addEventListener('click', () => {
    response.textContent = moroiResponses[Math.floor(Math.random() * moroiResponses.length)];
    response.classList.remove('hidden');
    
    // Анимация мерцания страницы
    document.body.style.animation = 'none';
    void document.body.offsetWidth; // Trigger reflow
    document.body.style.animation = 'flicker 0.3s 2';
});

hideBtn.addEventListener('click', () => {
    response.textContent = hideResponses[Math.floor(Math.random() * hideResponses.length)];
    response.classList.remove('hidden');
    
    // Эффект затемнения
    document.body.style.filter = 'brightness(70%)';
    setTimeout(() => {
        document.body.style.filter = 'brightness(100%)';
    }, 500);
});
