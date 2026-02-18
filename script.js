let tg = window.Telegram.WebApp;

// Инициализация приложения
tg.ready();
tg.expand(); // Растягиваем на весь экран

// Получаем элементы
const wheel = document.getElementById('wheel');
const spinBtn = document.getElementById('spinBtn');
const resultMessage = document.getElementById('resultMessage');

// Переменные для вращения
let isSpinning = false;
let currentRotation = 0;

// Призы (соответствуют секторам)
const prizes = [
    { name: 'Мишка 🐻', emoji: '🐻', type: 'nft' },
    { name: 'Сердечко ❤️', emoji: '❤️', type: 'nft' },
    { name: '100 монет 🪙', emoji: '🪙', type: 'coin' },
    { name: 'Мишка 🐻', emoji: '🐻', type: 'nft' },
    { name: 'Сердечко ❤️', emoji: '❤️', type: 'nft' },
    { name: '50 монет 🪙', emoji: '🪙', type: 'coin' },
    { name: 'Мишка 🐻', emoji: '🐻', type: 'nft' },
    { name: 'Сердечко ❤️', emoji: '❤️', type: 'nft' }
];

// Функция вращения
function spinWheel() {
    if (isSpinning) return;

    isSpinning = true;
    spinBtn.disabled = true;
    resultMessage.textContent = '';

    // Генерируем случайный сектор (от 0 до 7)
    const randomSector = Math.floor(Math.random() * 8);
    
    // Вычисляем угол, чтобы этот сектор оказался под стрелкой
    // Угол поворота = текущий угол + 360 * 5 (5 оборотов) + смещение
    const sectorAngle = 45; // 360 / 8
    const targetSectorAngle = randomSector * sectorAngle;
    
    // Чтобы сектор оказался строго внизу (где стрелка), нам нужно довернуть колесо
    // Стрелка сверху (0 градусов). Нам нужно, чтобы сектор смотрел на стрелку.
    // Допустим, сектор 0 (Мишка) изначально смотрит вверх. Чтобы он смотрел на стрелку (вверх), нужно 0 градусов.
    // Но у нас колесо вращается по часовой стрелке. Проще добавить большой случайный поворот.
    
    // Упрощенный вариант: крутим рандомно и просто смотрим, что выпало.
    // Более точный расчет:
    // 1. Мы хотим, чтобы сектор randomSector остановился напротив стрелки (вверху).
    // 2. Изначально сектор 1 (Мишка) находится на 0 градусов (вверху).
    // 3. Чтобы сектор N оказался вверху, нужно повернуть колесо на -N * 45 градусов.
    
    // Делаем 5 полных оборотов + смещение
    const spins = 360 * 5; // 5 оборотов
    const extraAngle = 360 - (randomSector * 45); // Угол, чтобы нужный сектор встал вверх
    const newRotation = currentRotation + spins + extraAngle;
    
    // Применяем вращение
    wheel.style.transform = `rotate(${newRotation}deg)`;
    
    // Сохраняем текущий угол (для следующего вращения)
    currentRotation = newRotation;

    // Показываем результат через время анимации (3 секунды)
    setTimeout(() => {
        const prize = prizes[randomSector];
        resultMessage.textContent = `🎉 Вы выиграли: ${prize.name}!`;
        
        // Отправляем данные обратно в бота
        tg.sendData(JSON.stringify({
            action: 'win',
            prize: prize.name,
            type: prize.type,
            sector: randomSector
        }));
        
        // Альтернатива: показать всплывающее окно
        tg.showAlert(`Поздравляем! Вы выиграли ${prize.name}!`);
        
        isSpinning = false;
        spinBtn.disabled = false;
    }, 3000); // Время анимации в CSS (3s)
}

// Слушаем кнопку
spinBtn.addEventListener('click', spinWheel);

// Настройка главной кнопки Telegram (если нужно)
tg.MainButton.setText('Крутить!');
tg.MainButton.onClick(spinWheel);
// tg.MainButton.show(); // Раскомментируй, если хочешь использовать кнопку внизу вместо своей

// Приветственное сообщение
tg.showPopup({
    title: 'Добро пожаловать!',
    message: 'Крути колесо и выигрывай NFT-подарки: мишки и сердечки!',
    buttons: [{type: 'ok'}]
});

console.log('Mini App готов к работе!');