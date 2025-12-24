// Скрипт для плавной прокрутки и активной навигации
document.addEventListener('DOMContentLoaded', function() {

    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('nav a');

    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });


    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {

            if (this.getAttribute('href').includes('.html')) {
                return true;
            }

            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Анимация при прокрутке для карточек проектов
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Анимация карточки проектов
    document.querySelectorAll('.project-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Анимация элементов хобби
    document.querySelectorAll('.hobby-item').forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = `opacity 0.6s ease ${index * 0.2}s, transform 0.6s ease ${index * 0.2}s`;

        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 300 + (index * 200));
    });

    // Эффект для фотографии при загрузке
    const profilePhoto = document.querySelector('.hero-image img');
    if (profilePhoto) {
        profilePhoto.style.opacity = '0';
        profilePhoto.style.transform = 'scale(0.8)';
        profilePhoto.style.transition = 'opacity 0.8s ease, transform 0.8s ease';

        setTimeout(() => {
            profilePhoto.style.opacity = '1';
            profilePhoto.style.transform = 'scale(1)';
        }, 300);
    }

    // Изменение навигации при скролле
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(44, 62, 80, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = '#2c3e50';
            header.style.backdropFilter = 'none';
        }
    });

    // Класс для текущей страницы
    navLinks.forEach(link => {
        if (link.href === window.location.href) {
            link.classList.add('current-page');
        }
    });

    // Обработка формы контактов
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            const formMessage = document.getElementById('formMessage');

            // Проверка валидности email
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!name || !email || !message) {
                showMessage('Пожалуйста, заполните все поля', 'error');
                return;
            }

            if (!emailPattern.test(email)) {
                showMessage('Пожалуйста, введите корректный email', 'error');
                return;
            }

            // Отправка
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;

            submitBtn.textContent = 'Отправка...';
            submitBtn.disabled = true;

            setTimeout(() => {

                showMessage('Спасибо! Ваше сообщение отправлено. Я свяжусь с вами в ближайшее время.', 'success');

                // Сброс формы
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });

        function showMessage(text, type) {
            const formMessage = document.getElementById('formMessage');
            formMessage.textContent = text;
            formMessage.className = 'form-message ' + type;
            formMessage.style.display = 'block';

            // Автоскрытие сообщения через 5 секунд
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }

        // Анимация появления формы
        const contactsSection = document.querySelector('.contacts-section');
        if (contactsSection) {
            contactsSection.style.opacity = '0';
            contactsSection.style.transform = 'translateY(30px)';
            contactsSection.style.transition = 'opacity 0.8s ease 0.5s, transform 0.8s ease 0.5s';

            setTimeout(() => {
                contactsSection.style.opacity = '1';
                contactsSection.style.transform = 'translateY(0)';
            }, 800);
        }
    }
});