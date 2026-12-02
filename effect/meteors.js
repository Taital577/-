// meteors.js

// === НАСТРОЙКИ КОМЕТ ===
const CONFIG = {
    tailAngle: 315,          // Угол поворота хвоста (180 = назад)
    tailOffsetX: 4,          // Смещение хвоста от головы (минус = за голову, плюс = вперед)
    tailLengthMin: 100,
    tailLengthMax: 200,
    tailThicknessMin: 4,
    tailThicknessMax: 10,
    headSize: 5,
    flyAngle: 30,            // Наклон полета
    flyDistance: 800,        // (Не используется в текущей анимации, но пусть будет)
    flyDurationMin: 1.5,
    flyDurationMax: 3.0,
    spawnInterval: 1500,
};

function createMeteor() {
    const meteor = document.createElement('div');
    meteor.className = 'meteor';
    meteor.style.transform = `rotate(${CONFIG.flyAngle}deg)`;

    const startX = Math.random() * 80 + 20; 
    const startY = Math.random() * 40 - 10; 
    meteor.style.left = startX + 'vw';
    meteor.style.top = startY + 'vh';

    const isBlue = Math.random() > 0.5;
    
    // --- ГОЛОВА ---
    const head = document.createElement('div');
    head.className = 'meteor-head';
    head.style.width = CONFIG.headSize + 'px';
    head.style.height = CONFIG.headSize + 'px';
    head.style.background = isBlue ? '#ffffff' : '#fff5e0';
    head.style.boxShadow = isBlue 
        ? '0 0 10px 2px #fff, 0 0 20px 5px #00d2ff, 0 0 40px 10px #0088ff' 
        : '0 0 10px 2px #fff, 0 0 20px 5px #ffaa00, 0 0 40px 10px #ff4400';
    
    // --- ХВОСТ (КОНТЕЙНЕР) ---
    const tailContainer = document.createElement('div');
    tailContainer.className = 'meteor-tail-container';
    
    const tailLength = Math.random() * (CONFIG.tailLengthMax - CONFIG.tailLengthMin) + CONFIG.tailLengthMin;
    const tailWidth = Math.random() * (CONFIG.tailThicknessMax - CONFIG.tailThicknessMin) + CONFIG.tailThicknessMin;
    tailContainer.style.width = tailLength + 'px';
    tailContainer.style.height = tailWidth + 'px';
    
    // Смещение хвоста
    tailContainer.style.left = CONFIG.tailOffsetX + 'px';

    // Угол и анимация
    tailContainer.style.setProperty('--tail-angle', CONFIG.tailAngle + 'deg');
    tailContainer.style.animation = `tail-pulse 1.5s infinite alternate ease-in-out`;

    // --- САМ ХВОСТ (ГРАДИЕНТ) ---
    const tail = document.createElement('div');
    tail.className = 'meteor-tail';
    
    if (isBlue) {
        tail.style.background = 'linear-gradient(90deg, rgba(0,210,255,0.9) 0%, rgba(0,136,255,0.5) 40%, rgba(0,0,0,0) 100%)';
    } else {
        tail.style.background = 'linear-gradient(90deg, rgba(255,170,0,0.9) 0%, rgba(255,68,0,0.5) 40%, rgba(0,0,0,0) 100%)';
    }

    // --- СБОРКА ---
    tailContainer.appendChild(tail);
    meteor.appendChild(tailContainer);
    meteor.appendChild(head);
    document.body.appendChild(meteor);

    // --- АНИМАЦИЯ ПОЛЕТА ---
    const duration = Math.random() * (CONFIG.flyDurationMax - CONFIG.flyDurationMin) + CONFIG.flyDurationMin;
    meteor.style.animation = `meteor-fly ${duration}s linear forwards`;

    // Удаление
    setTimeout(() => {
        meteor.remove();
    }, duration * 1000);
}

function startMeteorShower() {
    setInterval(() => {
        if ((window.innerHeight + window.scrollY) < document.body.offsetHeight - 50) return;
        createMeteor();
    }, CONFIG.spawnInterval); 
}