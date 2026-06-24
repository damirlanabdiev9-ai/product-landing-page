document.addEventListener('DOMContentLoaded', () => {
    const buyButtons = document.querySelectorAll('.buy-btn');

    buyButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const card = event.target.closest('.product-card');
            const productName = card.querySelector('h3').innerText;

            // Колдонуучуга эскертме чыгаруу
            alert(`${productName} корзинага ийгиликтүү кошулду!`);

            // Баскычты өзгөртүү
            button.innerText = 'Кошулду';
            button.style.backgroundColor = '#7f8c8d';
            button.disabled = true;
        });
    });
}); 
