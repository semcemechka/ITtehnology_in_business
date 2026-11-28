document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Спасибо за сообщение! Это демонстрационная отправка.');
    this.reset();
});