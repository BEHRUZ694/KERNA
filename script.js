// Language content object - contains both Uzbek and Russian translations
const languageContent = {
    uz: {
        // Site title
        'site-title': 'Sayyohlik Sayyohi',
        
        // Navigation
        'nav-home': 'Bosh sahifa',
        'nav-about': 'Biz haqimizda',
        'nav-services': 'Xizmatlar',
        'nav-contact': 'Aloqa',
        
        // Hero section
        'hero-title': 'Salom Dunyo!',
        'hero-desc': 'Bu biznesingizni kengaytirish uchun eng yaxshi platforma',
        'cta-button': 'Batafsil',
        
        // About section
        'about-title': 'Biz haqimizda',
        'about-text': 'Kompaniyamiz mijozlarimizga eng sifatli xizmatlarni taqdim etish uchun 2010-yildan beri faoliyat yuritmoqda. Bizning jamoamiz professional mutaxassislardan iborat bo\'lib, har bir loyiha uchun yuqori sifatli yechimlar taklif qiladi.',
        
        // Services section
        'services-title': 'Xizmatlar',
        'service1-title': 'Veb-sayt yaratish',
        'service1-desc': 'Zamonaviy va responsiv veb-saytlar yaratish xizmati',
        'service2-title': 'Grafik dizayn',
        'service2-desc': 'Brendingiz uchun professional dizayn yechimlari',
        'service3-title': 'Marketing',
        'service3-desc': 'Onlayn marketing hamda reklama xizmatlari',
        
        // Contact section
        'contact-title': 'Bog\'lanish',
        'name-label': 'Ismingiz',
        'email-label': 'Elektron pochta',
        'message-label': 'Xabar',
        'submit-btn': 'Yuborish',
        
        // Footer
        'footer-text': '&copy; 2023 Sayyohlik Sayyohi. Barcha huquqlar himoyalangan.',
        
        // Language button
        'lang-text': 'O\'zbek'
    },
    ru: {
        // Site title
        'site-title': 'Путешественник',
        
        // Navigation
        'nav-home': 'Главная',
        'nav-about': 'О нас',
        'nav-services': 'Услуги',
        'nav-contact': 'Контакты',
        
        // Hero section
        'hero-title': 'Привет Мир!',
        'hero-desc': 'Это лучшая платформа для расширения вашего бизнеса',
        'cta-button': 'Подробнее',
        
        // About section
        'about-title': 'О нас',
        'about-text': 'Наша компания работает с 2010 года, предоставляя нашим клиентам качественные услуги. Наша команда состоит из профессиональных специалистов, которые предлагают высококачественные решения для каждого проекта.',
        
        // Services section
        'services-title': 'Услуги',
        'service1-title': 'Создание веб-сайтов',
        'service1-desc': 'Создание современных и адаптивных веб-сайтов',
        'service2-title': 'Графический дизайн',
        'service2-desc': 'Профессиональные дизайнерские решения для вашего бренда',
        'service3-title': 'Маркетинг',
        'service3-desc': 'Онлайн-маркетинг и рекламные услуги',
        
        // Contact section
        'contact-title': 'Контакт',
        'name-label': 'Ваше имя',
        'email-label': 'Электронная почта',
        'message-label': 'Сообщение',
        'submit-btn': 'Отправить',
        
        // Footer
        'footer-text': '&copy; 2023 Путешественник. Все права защищены.',
        
        // Language button
        'lang-text': 'Русский'
    }
};

// Current language state
let currentLanguage = 'uz';

/**
 * Toggle between Uzbek and Russian languages
 */
function toggleLanguage() {
    // Switch language
    currentLanguage = currentLanguage === 'uz' ? 'ru' : 'uz';
    
    // Update HTML lang attribute
    document.documentElement.lang = currentLanguage;
    
    // Update all translatable elements
    updateLanguageContent();
    
    // Update language button text
    document.getElementById('lang-text').textContent = languageContent[currentLanguage]['lang-text'];
}

/**
 * Update all elements with translatable content
 */
function updateLanguageContent() {
    // Get all elements that have an id that corresponds to a translation key
    Object.keys(languageContent[currentLanguage]).forEach(key => {
        const element = document.getElementById(key);
        if (element) {
            // For paragraph and div elements, update textContent
            // For button elements, update innerText
            if (element.tagName.toLowerCase() === 'p' || 
                element.tagName.toLowerCase() === 'h1' || 
                element.tagName.toLowerCase() === 'h2' || 
                element.tagName.toLowerCase() === 'h3' ||
                element.tagName.toLowerCase() === 'label') {
                element.textContent = languageContent[currentLanguage][key];
            } else if (element.tagName.toLowerCase() === 'a' || 
                      element.tagName.toLowerCase() === 'button') {
                element.innerText = languageContent[currentLanguage][key];
            } else {
                // For other elements, try to update innerHTML if it contains HTML entities
                element.innerHTML = languageContent[currentLanguage][key];
            }
        }
    });
}

/**
 * Toggle mobile menu visibility
 */
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
    
    // Animate hamburger icon
    const menuToggle = document.querySelector('.menu-toggle');
    menuToggle.classList.toggle('active');
}

/**
 * Handle form submission
 */
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Simple validation
    if (name && email && message) {
        // In a real application, you would send the data to a server here
        alert(currentLanguage === 'uz' 
            ? 'Xabaringiz muvaffaqiyatli yuborildi!' 
            : 'Ваше сообщение успешно отправлено!');
        
        // Reset form
        this.reset();
    } else {
        alert(currentLanguage === 'uz' 
            ? 'Iltimos, barcha maydonchalarni to\'ldiring!' 
            : 'Пожалуйста, заполните все поля!');
    }
});

/**
 * Smooth scrolling for navigation links
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            const navMenu = document.querySelector('.nav-menu');
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        }
    });
});

/**
 * Add scroll effect for header
 */
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.background = 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)';
    } else {
        header.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }
});

/**
 * Initialize the page with current language
 */
document.addEventListener('DOMContentLoaded', function() {
    // Set initial language
    updateLanguageContent();
    
    // Set initial language button text
    document.getElementById('lang-text').textContent = languageContent[currentLanguage]['lang-text'];
    
    // Add click event to language button
    document.getElementById('lang-btn').addEventListener('click', toggleLanguage);
});