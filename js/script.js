
const selectors = [
    ".hero-title",
    ".hero-description",
    ".hero-button",

    ".hero-title2",
    ".hero-description2",
    ".hero-button2",

    ".hero-title3",
    ".hero-description3",

    ".hero-title4",
    ".hero-description4"
];

const elements = selectors
    .map(selector => document.querySelector(selector))
    .filter(element => element !== null);

requestAnimationFrame(() => {
    requestAnimationFrame(() => {
        elements.forEach(element => {
            element.classList.add("show");
        });
    });
});





const contactForm = document.querySelector('#contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const name = document.querySelector('#name').value;
        const phone = document.querySelector('#contact').value;
        const message = document.querySelector('#message').value;

        try {
            const response = await fetch('http://localhost:3000/send', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name,
                    phone,
                    message
                })
            });

            if (!response.ok) {
                throw new Error('Ошибка отправки');
            }

            alert('Заявка успешно отправлена!');
            contactForm.reset();

        } catch (error) {
            alert('Не удалось отправить заявку. Попробуйте позже.');
            console.error(error);
        }
    });
}


