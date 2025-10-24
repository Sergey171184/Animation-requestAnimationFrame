// Класс для управления анимацией
class AnimationManager {
    constructor(elementId, toggleBtnId, resetBtnId) {
        // Элементы DOM
        this.animatedElement = document.getElementById(elementId);
        this.toggleBtn = document.getElementById(toggleBtnId);
        this.resetBtn = document.getElementById(resetBtnId);

        // Параметры анимации
        this.animationId = null;
        this.isAnimating = true;
        this.position = 0;
        this.direction = 1;
        this.speed = 2;

        // Цвета для смены при отскоках
        this.colors = [
            'linear-gradient(45deg, #ff6b6b, #ffa726)',
            'linear-gradient(45deg, #26c6da, #7e57c2)',
            'linear-gradient(45deg, #66bb6a, #29b6f6)',
            'linear-gradient(45deg, #ab47bc, #ec407a)'
        ];
        this.currentColorIndex = 0;

        // Привязка контекста для обработчиков событий
        this.animate = this.animate.bind(this);
        this.toggleAnimation = this.toggleAnimation.bind(this);
        this.resetAnimation = this.resetAnimation.bind(this);

        // Инициализация
        this.init();
    }

    // Инициализация анимации
    init() {
        // Назначаем обработчики событий
        this.toggleBtn.addEventListener('click', this.toggleAnimation);
        this.resetBtn.addEventListener('click', this.resetAnimation);

        // Запускаем анимацию
        this.animate();
    }

    // Основная функция анимации
    animate() {
        // Обновляем позицию элемента
        this.position += this.speed * this.direction;

        // Получаем ширину контейнера и элемента
        const containerWidth = this.animatedElement.parentElement.offsetWidth;
        const elementWidth = this.animatedElement.offsetWidth;

        // Проверяем достижение границ
        if (this.position <= 0) {
            this.position = 0;
            this.direction = 1; // Движение вправо
            this.changeColor(); // Меняем цвет
        } else if (this.position >= containerWidth - elementWidth) {
            this.position = containerWidth - elementWidth;
            this.direction = -1; // Движение влево
            this.changeColor(); // Меняем цвет
        }

        // Применяем новую позицию к элементу
        this.animatedElement.style.left = `${this.position}px`;

        // Запрашиваем следующий кадр анимации, если анимация активна
        if (this.isAnimating) {
            this.animationId = requestAnimationFrame(this.animate);
        }
    }

    // Смена цвета элемента
    changeColor() {
        this.currentColorIndex = (this.currentColorIndex + 1) % this.colors.length;
        this.animatedElement.style.background = this.colors[this.currentColorIndex];
    }

    // Переключение состояния анимации (пауза/продолжение)
    toggleAnimation() {
        this.isAnimating = !this.isAnimating;

        // Меняем текст кнопки в зависимости от состояния
        this.toggleBtn.textContent = this.isAnimating ? 'Пауза' : 'Продолжить';

        if (this.isAnimating) {
            // Если анимация возобновляется, запускаем новый цикл
            this.animate();
        } else {
            // Если анимация ставится на паузу, отменяем текущий кадр
            cancelAnimationFrame(this.animationId);
        }
    }

    // Сброс анимации в начальное состояние
    resetAnimation() {
        // Отменяем текущую анимацию
        cancelAnimationFrame(this.animationId);

        // Сбрасываем параметры в начальное состояние
        this.position = 0;
        this.direction = 1;
        this.isAnimating = false;
        this.currentColorIndex = 0;

        // Сбрасываем стили элемента
        this.animatedElement.style.left = '0px';
        this.animatedElement.style.background = this.colors[0];

        // Обновляем текст кнопки
        this.toggleBtn.textContent = 'Продолжить';
    }
}

// Создаем экземпляр класса AnimationManager
const animationManager = new AnimationManager(
    'animatedElement',
    'toggleBtn',
    'resetBtn'
);