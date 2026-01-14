// Hila Website - Main JavaScript

// Language translations
const translations = {
    en: {
        // Navigation
        home: "Home",
        portfolio: "Portfolio",
        services: "Services",
        beforeAfter: "Before & After",
        about: "About",
        contact: "Contact",
        login: "Login",
        register: "Register",
        
        // Hero section
        heroTitle: "Transform Your Space with Hila Design",
        heroSubtitle: "Professional interior design services for residential, commercial, office and hotel projects. Creating beautiful, functional spaces that reflect your vision.",
        getStarted: "Get Started",
        viewPortfolio: "View Portfolio",
        
        // Services
        servicesTitle: "Our Services",
        servicesSubtitle: "We specialize in creating exceptional interior designs across various sectors",
        residentialDesign: "Residential Design",
        residentialDesc: "Complete interior design for homes and apartments with personalized touch",
        commercialDesign: "Commercial Design",
        commercialDesc: "Professional interior design for retail and commercial spaces",
        officeDesign: "Office Design",
        officeDesc: "Modern and functional office space design for productivity",
        hotelDesign: "Hotel Design",
        hotelDesc: "Luxury hotel and hospitality interior design experiences",
        
        // Portfolio
        portfolioTitle: "Our Portfolio",
        portfolioSubtitle: "Explore our completed projects and see the transformation",
        viewProject: "View Project",
        
        // Before/After
        beforeAfterTitle: "Before & After Transformations",
        beforeAfterSubtitle: "See the dramatic transformations we've achieved",
        before: "Before",
        after: "After",
        
        // Contact
        contactTitle: "Get In Touch",
        contactSubtitle: "Ready to transform your space? Contact us today",
        name: "Name",
        email: "Email",
        phone: "Phone",
        subject: "Subject",
        message: "Message",
        serviceType: "Service Type",
        selectService: "Select a service",
        sendMessage: "Send Message",
        
        // Chat
        chatTitle: "Live Chat",
        chatPlaceholder: "Type your message...",
        send: "Send",
        chatWelcome: "Welcome to Hila Design! How can we help you today?",
        chatResponse1: "Thank you for your message! How can we help you with your interior design needs?",
        chatResponse2: "I'd be happy to discuss your project. What type of space are you looking to design?",
        chatResponse3: "Our team will get back to you shortly. In the meantime, feel free to browse our portfolio!",
        clearHistoryConfirm: "Are you sure you want to clear chat history?",
        clearHistorySuccess: "Chat history cleared.",
        backendEnabled: "Connect to AI backend",
        backendUrlPlaceholder: "Backend URL (https://example.com/api/chat)",
        apiKeyPlaceholder: "API Key (optional)",
        startDesignerButton: "Start AI Designer",
        submitConfirmation: "Type 'yes' to submit the collected project to the design team.",
        submissionSuccess: "Submitted successfully. Our team will contact you shortly.",
        submissionFailed: "Submission failed. Please check your backend settings.",
        design_ai_prefix: "Design AI:",
        
        // WhatsApp and handoff templates
        wa_contact_message: "Hello, I'd like to get in touch regarding: {text}",
        wa_contact_label: "Chat on WhatsApp",
        wa_contact_admin_text: "For faster contact you can reach us on WhatsApp:",
        wa_design_summary_pre: "Summary:\n{summary}\n\nAI Notes:\n{notes}\n\nAttachments: {attachments}",
        wa_design_admin_text: "For further coordination and final steps, you can continue via WhatsApp:",
        wa_attachments_label: "Attachments:",
        
        // Footer
        footerAbout: "About Hila",
        footerAboutText: "Professional interior design company specializing in residential, commercial, office and hotel projects.",
        quickLinks: "Quick Links",
        contactInfo: "Contact Info",
        followUs: "Follow Us",
        allRightsReserved: "All rights reserved.",
        
        // Forms
        firstName: "First Name",
        lastName: "Last Name",
        password: "Password",
        confirmPassword: "Confirm Password",
        loginTitle: "Login to Your Account",
        registerTitle: "Create New Account",
        forgotPassword: "Forgot Password?",
        dontHaveAccount: "Don't have an account?",
        alreadyHaveAccount: "Already have an account?",
        
        // Payment
        paymentTitle: "Payment Options",
        paymentSubtitle: "Choose your preferred payment method",
        creditCard: "Credit Card",
        paypal: "PayPal",
        cryptocurrency: "Cryptocurrency",
        
        // Success messages
        messageSent: "Message sent successfully!",
        registrationSuccess: "Registration successful!",
        loginSuccess: "Login successful!",
        paymentSuccess: "Payment completed successfully!",
        
        // Error messages
        errorOccurred: "An error occurred. Please try again.",
        invalidEmail: "Please enter a valid email address.",
        passwordMismatch: "Passwords do not match.",
        requiredField: "This field is required."
    },
    ar: {
        // Navigation
        home: "الرئيسية",
        portfolio: "المعرض",
        services: "الخدمات",
        beforeAfter: "قبل وبعد",
        about: "من نحن",
        contact: "اتصل بنا",
        login: "تسجيل الدخول",
        register: "إنشاء حساب",
        
        // Hero section
        heroTitle: "حول مساحتك مع تصاميم هيلا",
        heroSubtitle: "خدمات التصميم الداخلي المهنية للمشاريع السكنية والتجارية والمكتبية والفندقية. إنشاء مساحات جميلة وعملية تعكس رؤيتك.",
        getStarted: "ابدأ الآن",
        viewPortfolio: "عرض المعرض",
        
        // Services
        servicesTitle: "خدماتنا",
        servicesSubtitle: "نحن متخصصون في إنشاء تصاميم داخلية استثنائية عبر قطاعات مختلفة",
        residentialDesign: "التصميم السكني",
        residentialDesc: "تصميم داخلي كامل للمنازل والشقق بلمسة شخصية",
        commercialDesign: "التصميم التجاري",
        commercialDesc: "تصميم داخلي احترافي للمساحات التجارية والتجزئة",
        officeDesign: "تصميم المكاتب",
        officeDesc: "تصميم مساحات مكتبية حديثة وعملية للإنتاجية",
        hotelDesign: "تصميم الفنادق",
        hotelDesc: "تجارب التصميم الداخلي الفاخرة للفنادق والضيافة",
        
        // Portfolio
        portfolioTitle: "معرض أعمالنا",
        portfolioSubtitle: "استكشف مشاريعنا المكتملة وشاهد التحول",
        viewProject: "عرض المشروع",
        
        // Before/After
        beforeAfterTitle: "تحولات قبل وبعد",
        beforeAfterSubtitle: "شاهد التحولات الدراماتيكية التي حققناها",
        before: "قبل",
        after: "بعد",
        
        // Contact
        contactTitle: "تواصل معنا",
        contactSubtitle: "مستعد لتحويل مساحتك؟ اتصل بنا اليوم",
        name: "الاسم",
        email: "البريد الإلكتروني",
        phone: "الهاتف",
        subject: "الموضوع",
        message: "الرسالة",
        serviceType: "نوع الخدمة",
        selectService: "اختر خدمة",
        sendMessage: "إرسال الرسالة",
        
        // Chat
        chatTitle: "الدردشة المباشرة",
        chatPlaceholder: "اكتب رسالتك...",
        send: "إرسال",
        chatWelcome: "مرحبًا! كيف يمكننا مساعدتك اليوم؟",
        chatResponse1: "شكرًا لرسالتك! كيف يمكننا مساعدتك في مشروع التصميم الداخلي؟",
        chatResponse2: "يسعدنا مناقشة مشروعك، ما نوع المساحة التي تريد تصميمها؟",
        chatResponse3: "سيتواصل معك فريقنا قريبًا. در همین حین می‌توانید نمونه‌کارها را بررسی کنید!",
        design_ai_prefix: "Design AI:",
        
        // WhatsApp and handoff templates
        wa_contact_message: "مرحبًا، أود التواصل بخصوص: {text}",
        wa_contact_label: "الدردشة على واتساب",
        wa_contact_admin_text: "للتواصل السريع، يمكنك التواصل معنا على واتساب:",
        wa_design_summary_pre: "الملخص:\n{summary}\n\nملاحظات الذكاء الاصطناعي:\n{notes}\n\nالمرفقات: {attachments}",
        wa_design_admin_text: "لمتابعة التنسيق النهائي، يمكنك المتابعة عبر واتساب:",
        wa_attachments_label: "المرفقات:",
        
        // Footer
        footerAbout: "حول هيلا",
        footerAboutText: "شركة تصميم داخلي محترفة متخصصة في المشاريع السكنية والتجارية والمكتبية والفندقية.",
        quickLinks: "روابط سريعة",
        contactInfo: "معلومات الاتصال",
        followUs: "تابعنا",
        allRightsReserved: "جميع الحقوق محفوظة.",
        
        // Forms
        firstName: "الاسم الأول",
        lastName: "اسم العائلة",
        password: "كلمة المرور",
        confirmPassword: "تأكيد كلمة المرور",
        loginTitle: "تسجيل الدخول إلى حسابك",
        registerTitle: "إنشاء حساب جديد",
        forgotPassword: "نسيت كلمة المرور؟",
        dontHaveAccount: "ليس لديك حساب؟",
        alreadyHaveAccount: "لديك حساب بالفعل؟",
        
        // Payment
        paymentTitle: "خيارات الدفع",
        paymentSubtitle: "اختر طريقة الدفع المفضلة لديك",
        creditCard: "بطاقة ائتمان",
        paypal: "باي بال",
        cryptocurrency: "عملة رقمية",
        
        // Success messages
        messageSent: "تم إرسال الرسالة بنجاح!",
        registrationSuccess: "تم التسجيل بنجاح!",
        loginSuccess: "تم تسجيل الدخول بنجاح!",
        paymentSuccess: "تم الدفع بنجاح!",
        
        // Error messages
        errorOccurred: "حدث خطأ. يرجى المحاولة مرة أخرى.",
        invalidEmail: "يرجى إدخال عنوان بريد إلكتروني صحيح.",
        passwordMismatch: "كلمات المرور غير متطابقة.",
        requiredField: "هذا الحقل مطلوب."
    },
    fa: {
        // Chat
        chatTitle: "چت زنده",
        chatPlaceholder: "پیام خود را بنویسید...",
        chatWelcome: "خوش آمدید! چگونه می‌توانیم به شما کمک کنیم؟",
        chatResponse1: "از پیام شما ممنونیم! چگونه می‌توانیم در پروژه طراحی داخلی کمک کنیم؟",
        chatResponse2: "خوشحال می‌شوم درباره پروژه شما صحبت کنم. چه نوع فضایی مد نظر دارید؟",
        chatResponse3: "تیم ما به زودی با شما تماس خواهد گرفت. تا آن زمان می‌توانید نمونه‌کارها را ببینید.",
        design_ai_prefix: "Design AI:",
        // WhatsApp and handoff templates
        wa_contact_message: "Hello, I'd like to get in touch regarding: {text}",
        wa_contact_label: "Chat on WhatsApp",
        wa_contact_admin_text: "برای تماس سریع‌تر می‌توانید از واتس‌اپ استفاده کنید:",
        wa_design_summary_pre: "Summary:\n{summary}\n\nAI Notes:\n{notes}\n\nAttachments: {attachments}",
        wa_design_admin_text: "برای هماهنگی بیشتر می‌توانید از طریق واتس‌اپ ادامه دهید:",
        wa_attachments_label: "Attachments:",
    },
    de: {
        // Navigation
        home: "Startseite",
        portfolio: "Portfolio",
        services: "Dienstleistungen",
        beforeAfter: "Vorher & Nachher",
        about: "Über uns",
        contact: "Kontakt",
        login: "Anmelden",
        register: "Registrieren",
        
        // Hero section
        heroTitle: "Verwandeln Sie Ihren Raum mit Hila Design",
        heroSubtitle: "Professionelle Innenarchitektur-Dienstleistungen für Wohn-, Gewerbe-, Büro- und Hotelprojekte. Wir schaffen schöne, funktionale Räume, die Ihre Vision widerspiegeln.",
        getStarted: "Loslegen",
        viewPortfolio: "Portfolio ansehen",
        
        // Services
        servicesTitle: "Unsere Dienstleistungen",
        servicesSubtitle: "Wir spezialisieren uns auf außergewöhnliche Innenarchitektur in verschiedenen Bereichen",
        residentialDesign: "Wohndesign",
        residentialDesc: "Komplette Innenarchitektur für Häuser und Wohnungen mit persönlicher Note",
        commercialDesign: "Gewerbliches Design",
        commercialDesc: "Professionelle Innenarchitektur für Einzelhandels- und Gewerbeflächen",
        officeDesign: "Bürodesign",
        officeDesc: "Modernes und funktionales Büroraumdesign für Produktivität",
        hotelDesign: "Hoteldesign",
        hotelDesc: "Luxuriöse Hotel- und Gastgewerbe-Innenarchitektur-Erlebnisse",
        
        // Portfolio
        portfolioTitle: "Unser Portfolio",
        portfolioSubtitle: "Entdecken Sie unsere abgeschlossenen Projekte und sehen Sie die Transformation",
        viewProject: "Projekt ansehen",
        
        // Before/After
        beforeAfterTitle: "Vorher & Nachher Transformationen",
        beforeAfterSubtitle: "Sehen Sie die dramatischen Transformationen, die wir erreicht haben",
        before: "Vorher",
        after: "Nachher",
        
        // Contact
        contactTitle: "Kontakt aufnehmen",
        contactSubtitle: "Bereit, Ihren Raum zu verwandeln? Kontaktieren Sie uns heute",
        name: "Name",
        email: "E-Mail",
        phone: "Telefon",
        subject: "Betreff",
        message: "Nachricht",
        serviceType: "Service-Typ",
        selectService: "Service auswählen",
        sendMessage: "Nachricht senden",
        
        // Chat
        chatTitle: "Live-Chat",
        chatPlaceholder: "Geben Sie Ihre Nachricht ein...",
        send: "Senden",
        chatWelcome: "Willkommen bei Hila Design! Wie können wir Ihnen heute helfen?",
        chatResponse1: "Vielen Dank für Ihre Nachricht! Wie können wir Ihnen bei Ihrem Innenraumprojekt helfen?",
        chatResponse2: "Gerne bespreche ich Ihr Projekt. Welche Art von Raum möchten Sie gestalten?",
        chatResponse3: "Unser Team wird sich in Kürze bei Ihnen melden. Schauen Sie sich bis dahin gern unser Portfolio an!",
        design_ai_prefix: "Design AI:",
        
        // WhatsApp and handoff templates
        wa_contact_message: "Hello, I'd like to get in touch regarding: {text}",
        wa_contact_label: "Chat on WhatsApp",
        wa_contact_admin_text: "For faster contact you can reach us on WhatsApp:",
        wa_design_summary_pre: "Summary:\n{summary}\n\nAI Notes:\n{notes}\n\nAttachments: {attachments}",
        wa_design_admin_text: "For further coordination and final steps, you can continue via WhatsApp:",
        wa_attachments_label: "Attachments:",
        
        // Footer
        footerAbout: "Über Hila",
        footerAboutText: "Professionelles Innenarchitektur-Unternehmen, spezialisiert auf Wohn-, Gewerbe-, Büro- und Hotelprojekte.",
        quickLinks: "Schnelle Links",
        contactInfo: "Kontaktinformationen",
        followUs: "Folgen Sie uns",
        allRightsReserved: "Alle Rechte vorbehalten.",
        
        // Forms
        firstName: "Vorname",
        lastName: "Nachname",
        password: "Passwort",
        confirmPassword: "Passwort bestätigen",
        loginTitle: "In Ihr Konto einloggen",
        registerTitle: "Neues Konto erstellen",
        forgotPassword: "Passwort vergessen?",
        dontHaveAccount: "Haben Sie kein Konto?",
        alreadyHaveAccount: "Haben Sie bereits ein Konto?",
        
        // Payment
        paymentTitle: "Zahlungsoptionen",
        paymentSubtitle: "Wählen Sie Ihre bevorzugte Zahlungsmethode",
        creditCard: "Kreditkarte",
        paypal: "PayPal",
        cryptocurrency: "Kryptowährung",
        
        // Success messages
        messageSent: "Nachricht erfolgreich gesendet!",
        registrationSuccess: "Registrierung erfolgreich!",
        loginSuccess: "Anmeldung erfolgreich!",
        paymentSuccess: "Zahlung erfolgreich abgeschlossen!",
        
        // Error messages
        errorOccurred: "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.",
        invalidEmail: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
        passwordMismatch: "Passwörter stimmen nicht überein.",
        requiredField: "Dieses Feld ist erforderlich."
    }
};

// Current language (default: English)
let currentLanguage = 'en';

// WhatsApp contact number used for quick handoffs (use international format, no + or leading zeros)
// Default updated per user request to +905375568287 (store without the '+')
const CHAT_WA_NUMBER = '905375568287'; // replace with your number if needed

// DOM elements
let chatWidget, chatWindow, chatMessages, chatInput;
let mobileMenu, mobileMenuBtn;
let header; 

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initializeLanguage();
    initializeNavigation();
    initializeChat();
    initializeScrollEffects();
    initializeBeforeAfter();
    initializeForms();
    initializeAnimations();
    
    // Load initial content
    loadServices();
    loadPortfolio();
});

// Language functionality
function initializeLanguage() {
    // Check for saved language preference
    const savedLanguage = localStorage.getItem('hilaLanguage');
    if (savedLanguage && translations[savedLanguage]) {
        currentLanguage = savedLanguage;
    }
    
    // Set up language buttons
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            if (lang && translations[lang]) {
                switchLanguage(lang);
                // add visual focus for keyboard users
                btn.focus();
            }
        });
        // keyboard accessible
        btn.addEventListener('keyup', (e) => {
            if (e.key === 'Enter' || e.key === ' ') btn.click();
        });
    });
    
    // Apply initial language
    updateLanguage();
    updateDirection();
}

function switchLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('hilaLanguage', lang);
    
    // Update active language button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        const isActive = btn.dataset.lang === lang;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
    
    updateLanguage();
    updateDirection();
}

function updateLanguage() {
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
        const key = element.dataset.translate;
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            if (element.tagName === 'INPUT' && element.type !== 'submit') {
                element.placeholder = translations[currentLanguage][key];
            } else {
                element.textContent = translations[currentLanguage][key];
            }
        }
    });
}

function updateDirection() {
    document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLanguage;
}

function t(key) {
    return translations[currentLanguage] && translations[currentLanguage][key] 
        ? translations[currentLanguage][key] 
        : key;
}

// Navigation functionality
function initializeNavigation() {
    header = document.querySelector('.header');
    mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    mobileMenu = document.querySelector('.mobile-menu');
    
    // Mobile menu toggle
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                if (mobileMenu && mobileMenu.classList.contains('active')) {
                    toggleMobileMenu();
                }
            }
        });
    });
    
    // Active navigation highlighting
    window.addEventListener('scroll', updateActiveNavigation);
}

function toggleMobileMenu() {
    mobileMenu.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
}

function updateActiveNavigation() {
    // Add scrolled class to header
    if (header) {
        header.classList.toggle('scrolled', window.scrollY > 50);
    }
    
    // Update active navigation links
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Chat functionality
function initializeChat() {
    chatWidget = document.querySelector('.chat-widget');
    chatWindow = document.querySelector('.chat-window');
    chatMessages = document.querySelector('.chat-messages');
    chatInput = document.querySelector('.chat-input');
    
    if (!chatWidget) return;
    
    const chatToggle = chatWidget.querySelector('.chat-toggle');
    const chatSend = chatWidget.querySelector('.chat-send');
    
    if (chatToggle) {
        chatToggle.addEventListener('click', () => {
            toggleChat();
            // update aria-expanded
            const expanded = chatWindow && chatWindow.classList.contains('active');
            chatToggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
            if (chatWindow) chatWindow.setAttribute('aria-hidden', expanded ? 'false' : 'true');
        });
        // Make toggle keyboard accessible (space/enter handled on button by default)
    }
    
    if (chatSend) {
        // Ensure clicking the send button doesn't steal focus from the input.
        try { chatSend.setAttribute('type', 'button'); } catch(e) {}
        chatSend.addEventListener('mousedown', (e) => { e.preventDefault(); });
        chatSend.addEventListener('touchstart', (e) => { e.preventDefault(); }, { passive: false });
        chatSend.addEventListener('click', sendChatMessage);
    }
    
    if (chatInput) {
        chatInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendChatMessage();
            }
        });

        // Enable/disable send button depending on input
        if (chatSend) {
            const toggleSend = () => { chatSend.disabled = !chatInput.value.trim(); };
            chatInput.addEventListener('input', toggleSend);
            toggleSend();
        }
    }
    
    // Close chat on Escape
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && chatWindow && chatWindow.classList.contains('active')) {
            toggleChat();
            if (chatToggle) chatToggle.setAttribute('aria-expanded', 'false');
            chatWindow.setAttribute('aria-hidden', 'true');
        }
    });

    // Chat controls: clear history, settings, backend toggle, designer
    const chatClearBtn = chatWidget.querySelector('.chat-clear');
    const chatSettingsToggle = chatWidget.querySelector('.chat-settings-toggle');
    const chatSettingsEl = chatWidget.querySelector('.chat-settings');
    const backendCheckbox = chatWidget.querySelector('#chat-backend-enabled');
    const backendUrlInput = chatWidget.querySelector('#chat-backend-url');
    const backendApiKey = chatWidget.querySelector('#chat-api-key');
    const startDesignerBtn = chatWidget.querySelector('#chat-start-designer');
    const testBackendBtn = chatWidget.querySelector('#chat-test-backend');

    if (chatClearBtn) {
        chatClearBtn.addEventListener('click', () => {
            const ok = confirm(t('clearHistoryConfirm') || 'Clear chat history?');
            if (ok) clearChatHistory();
        });
    }

    if (chatSettingsToggle && chatSettingsEl) {
        chatSettingsToggle.addEventListener('click', () => {
            const shown = chatSettingsEl.getAttribute('aria-hidden') === 'false';
            chatSettingsEl.setAttribute('aria-hidden', shown ? 'true' : 'false');
            chatSettingsToggle.setAttribute('aria-pressed', shown ? 'false' : 'true');
        });
    }

    // Load saved settings
    const savedSettings = (() => {
        try { return JSON.parse(localStorage.getItem('chat_settings') || '{}'); } catch (e) { return {}; }
    })();
    if (backendCheckbox && typeof savedSettings.backendEnabled !== 'undefined') backendCheckbox.checked = !!savedSettings.backendEnabled;
    if (backendUrlInput && savedSettings.backendUrl) backendUrlInput.value = savedSettings.backendUrl;
    if (backendApiKey && savedSettings.apiKey) backendApiKey.value = savedSettings.apiKey;

    const chatWaInput = chatWidget.querySelector('#chat-wa-number');
    // Ensure there is a sensible default saved for WhatsApp number (do not override an explicit user setting)
    const DEFAULT_WA = CHAT_WA_NUMBER;
    if (!savedSettings.whatsappNumber || savedSettings.whatsappNumber === '15551234567') {
        try {
            savedSettings.whatsappNumber = DEFAULT_WA;
            localStorage.setItem('chat_settings', JSON.stringify(savedSettings));
        } catch (e) { console.error('failed to set default whatsapp number', e); }
    }
    if (chatWaInput && savedSettings.whatsappNumber) chatWaInput.value = savedSettings.whatsappNumber;
    if (chatWaInput) {
        chatWaInput.addEventListener('blur', () => {
            try {
                const s = JSON.parse(localStorage.getItem('chat_settings')||'{}');
                s.whatsappNumber = chatWaInput.value.trim();
                localStorage.setItem('chat_settings', JSON.stringify(s));
            } catch (e) {}
        });
    }

    if (startDesignerBtn) {
        startDesignerBtn.addEventListener('click', () => {
            designerFlow.start();
            // close settings for clarity
            if (chatSettingsEl) { chatSettingsEl.setAttribute('aria-hidden', 'true'); }
        });
    }

    if (testBackendBtn) {
        testBackendBtn.addEventListener('click', async () => {
            const url = backendUrlInput.value.trim();
            if (!url) return alert('Please enter backend URL');
            showNotification('Testing backend connection...', 'info');
            try {
                const resp = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-api-key': backendApiKey.value || '' }, body: JSON.stringify({ test: true }) });
                const txt = await resp.text();
                showNotification('Backend responded: ' + (txt ? txt.slice(0,120) : resp.status), 'success');
                // save settings (include whatsapp number)
                localStorage.setItem('chat_settings', JSON.stringify({ backendEnabled: !!backendCheckbox.checked, backendUrl: url, apiKey: backendApiKey.value || '', whatsappNumber: chatWaInput ? chatWaInput.value.trim() : '' }));
            } catch (err) {
                console.error(err);
                showNotification('Backend test failed: ' + err.message, 'error');
            }
        });
    }

    // Load chat history
    loadChatHistory();
}

function toggleChat() {
    if (chatWindow) {
        chatWindow.classList.toggle('active');
        if (chatWindow.classList.contains('active') && chatInput) {
            chatInput.focus();
        }
    }
}

function sendChatMessage() {
    if (!chatInput || !chatMessages) return;

    const message = chatInput.value.trim();
    if (!message) return;

    // If designer finished and waiting for submission confirmation (type 'yes')
    if (designerFlow.pendingSubmission && /^\s*yes\s*$/i.test(message)) {
        const settings = (() => { try { return JSON.parse(localStorage.getItem('chat_settings')||'{}'); } catch(e){return{}} })();
        if (settings.backendEnabled && settings.backendUrl) {
            addChatMessage('Submitting project to design team...', 'admin');
            addTypingIndicator();
            submitDesign(designerFlow.pendingSubmission.payload).then(resp => {
                removeTypingIndicator();
                addChatMessage('Submitted successfully. Our team will contact you shortly.', 'admin');
                saveChatMessage('Project submitted to backend', true, new Date().toISOString());
                designerFlow.pendingSubmission = null;
            }).catch(err => {
                removeTypingIndicator();
                addChatMessage('Submission failed: ' + err.message, 'admin');
            });
            chatInput.value = '';
            return;
        } else {
            addChatMessage('Backend not configured. Please enable backend in settings first.', 'admin');
            chatInput.value = '';
            return;
        }
    }

    const now = new Date().toISOString();
    // Common: add user message and save
    addChatMessage(message, 'user', now);
    chatInput.value = '';
    saveChatMessage(message, false, now);

    // Decide intent
    const intent = classifyMessageIntent(message);

    // If intent is contact — hand off to WhatsApp quickly
    if (intent === 'contact') {
        const encoded = encodeURIComponent(`سلام، من می‌خواهم درباره تماس صحبت کنم: ${message}`);
        const wa = getWhatsAppNumber();
        const waUrl = `https://wa.me/${wa}?text=${encoded}`;
        addChatMessage('برای تماس سریع‌تر می‌توانید از واتس‌اپ استفاده کنید. روی لینک زیر بزنید:', 'admin');
        addChatLink('برای چت در واتساپ کلیک کنید', waUrl, 'چت در واتساپ');
        return;
    }

    // If intent is design — start the Designer flow (or pass message into it)
    if (intent === 'design') {
        designerFlow.preContext = message;
        if (!designerFlow.enabled) {
            designerFlow.start();
        } else {
            // If flow already active, treat this as a direct answer
            designerFlow.receive(message);
        }
        return;
    }

    // Otherwise use backend if configured, else fallback simulated responses
    const settings = (() => { try { return JSON.parse(localStorage.getItem('chat_settings')||'{}'); } catch(e){return{}} })();
    if (settings.backendEnabled && settings.backendUrl) {
        addTypingIndicator();
        sendToBackend(message).then(res => {
            removeTypingIndicator();
            const reply = (res && (res.reply || res.text || res.message)) || 'Received response';
            addChatMessage(reply, 'admin');
            saveChatMessage(reply, true, new Date().toISOString());
        }).catch(err => {
            removeTypingIndicator();
            addChatMessage('Failed to reach backend: ' + err.message, 'admin');
        });
        return;
    }

    // Local simulated admin response
    addTypingIndicator();
    setTimeout(() => {
        removeTypingIndicator();
        const responses = [
            t('chatResponse1') || "Thank you for your message! How can we help you with your interior design needs?",
            t('chatResponse2') || "I'd be happy to discuss your project. What type of space are you looking to design?",
            t('chatResponse3') || "Our team will get back to you shortly. In the meantime, feel free to browse our portfolio!"
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        const respTime = new Date().toISOString();
        addChatMessage(randomResponse, 'admin', respTime);
        saveChatMessage(randomResponse, true, respTime);
    }, 900 + Math.floor(Math.random() * 800));
}  

function addChatMessage(message, sender, timestamp) {
    if (!chatMessages) return;

    const messageElement = document.createElement('div');
    messageElement.className = `chat-message ${sender}`;

    const timeEl = document.createElement('div');
    timeEl.className = 'chat-time';
    timeEl.textContent = formatTime(timestamp ? new Date(timestamp) : new Date());

    // Support file objects: { type: 'file', name, dataUrl }
    if (message && typeof message === 'object' && message.type === 'file') {
        const wrap = document.createElement('div');
        wrap.className = 'chat-file';

        const img = document.createElement('img');
        img.className = 'chat-image';
        img.src = message.dataUrl;
        img.alt = message.name || 'attachment';
        img.loading = 'lazy';

        const caption = document.createElement('div');
        caption.className = 'chat-text';
        caption.textContent = message.name || 'file';

        wrap.appendChild(img);
        wrap.appendChild(caption);

        messageElement.appendChild(wrap);
        messageElement.appendChild(timeEl);
    } else {
        const text = document.createElement('div');
        text.className = 'chat-text';
        text.textContent = typeof message === 'string' ? message : String(message);
        messageElement.appendChild(text);
        messageElement.appendChild(timeEl);
    }

    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Announce new message for screen readers
    messageElement.setAttribute('role', 'article');

    // keep focus on input so user can continue typing
    if (chatInput && typeof chatInput.focus === 'function') {
        // focus after a tiny timeout so focus isn't stolen when a button handler finishes
        setTimeout(() => { try { chatInput.focus(); } catch (e){} }, 10);
    }
} 

function loadChatHistory() {
    let sessionId = localStorage.getItem('chatSessionId');
    if (!sessionId) {
        // nothing saved yet — show welcome and action tip
        setTimeout(() => {
            addChatMessage(t('chatWelcome') || "Welcome to Hila Design! How can we help you today?", 'admin');
            addChatMessage('Tip: Click ⚙️ to open settings and enable "Connect to AI backend" or press "Start AI Designer" to let the assistant ask you about the project.', 'admin');
        }, 500);
        return;
    }

    const key = `chat_history_${sessionId}`;
    const raw = localStorage.getItem(key);
    if (!raw) {
        setTimeout(() => {
            addChatMessage(t('chatWelcome') || "Welcome to Hila Design! How can we help you today?", 'admin');
            addChatMessage('Tip: Click ⚙️ to open settings and enable "Connect to AI backend" or press "Start AI Designer" to let the assistant ask you about the project.', 'admin');
        }, 500);
        return;
    }

    try {
        const messages = JSON.parse(raw);
        if (Array.isArray(messages) && messages.length) {
            messages.forEach(m => {
                addChatMessage(m.message, m.sender === 'admin' ? 'admin' : 'user', m.timestamp);
            });
        } else {
            setTimeout(() => {
                addChatMessage(t('chatWelcome') || "Welcome to Hila Design! How can we help you today?", 'admin');
                addChatMessage('Tip: Click ⚙️ to open settings and enable "Connect to AI backend" or press "Start AI Designer" to let the assistant ask you about the project.', 'admin');
            }, 500);
        }
    } catch (err) {
        console.error('Failed to parse chat history:', err);
        setTimeout(() => {
            addChatMessage(t('chatWelcome') || "Welcome to Hila Design! How can we help you today?", 'admin');
            addChatMessage('Tip: Click ⚙️ to open settings and enable "Connect to AI backend" or press "Start AI Designer" to let the assistant ask you about the project.', 'admin');
        }, 500);
    }
} 

function saveChatMessage(message, isAdmin, timestamp) {
    try {
        // Save minimal session metadata as well
        const existing = JSON.parse(localStorage.getItem('chat_settings')||'{}');
        if (!existing.sessionCreatedAt) existing.sessionCreatedAt = new Date().toISOString();
        localStorage.setItem('chat_settings', JSON.stringify(existing));
    } catch (e) {}
    // Generate a session ID if not exists
    let sessionId = localStorage.getItem('chatSessionId');
    if (!sessionId) {
        sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('chatSessionId', sessionId);
    }

    const key = `chat_history_${sessionId}`;
    let history = [];
    try {
        const raw = localStorage.getItem(key);
        if (raw) history = JSON.parse(raw);
    } catch (err) {
        console.error('Error reading chat history:', err);
    }

    const entry = {
        message: message,
        sender: isAdmin ? 'admin' : 'user',
        timestamp: timestamp || new Date().toISOString()
    };

    history.push(entry);

    // Keep history bounded (avoid unlimited growth)
    const MAX_HISTORY = 200;
    if (history.length > MAX_HISTORY) history = history.slice(history.length - MAX_HISTORY);

    try {
        localStorage.setItem(key, JSON.stringify(history));
    } catch (err) {
        console.error('Failed to save chat history:', err);
    }

    console.log('Saved chat message to localStorage:', entry);
}

// Typing indicator helpers
function addTypingIndicator() {
    if (!chatMessages) return;
    if (chatMessages.querySelector('.chat-typing')) return; // already present
    const el = document.createElement('div');
    el.className = 'chat-typing';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
    chatMessages.appendChild(el);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
    if (!chatMessages) return;
    const el = chatMessages.querySelector('.chat-typing');
    if (el) el.remove();
}

// Render selectable options (radio-like). callback(choice) called on selection.
function renderOptions(options, callback) {
    console.log('renderOptions:', options);
    if (!chatMessages) return;
    removeOptions();
    const wrap = document.createElement('div');
    wrap.className = 'chat-options';
    wrap.setAttribute('role', 'list');

    options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option';
        btn.setAttribute('type', 'button');
        btn.setAttribute('role', 'listitem');
        btn.setAttribute('aria-label', String(opt));
        btn.innerHTML = `<span class="option-label">${escapeHtml(String(opt))}</span>`;
        btn.addEventListener('click', () => {
            try { callback(opt); } catch (e) { console.error(e); }
        });
        // keyboard support
        btn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); } });
        wrap.appendChild(btn);
    });

    // insert after last message
    chatMessages.appendChild(wrap);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // disable typing input and send button while options shown
    if (chatInput) {
        chatInput.disabled = true;
        chatInput.setAttribute('aria-disabled', 'true');
    }
    const sendBtn = document.querySelector('.chat-send');
    if (sendBtn) { sendBtn.disabled = true; sendBtn.setAttribute('aria-disabled','true'); }
}

function removeOptions() {
    if (!chatMessages) return;
    const el = chatMessages.querySelector('.chat-options');
    if (el) el.remove();
    if (chatInput) {
        chatInput.disabled = false;
        chatInput.removeAttribute('aria-disabled');
        setTimeout(()=>{ try{ chatInput.focus(); }catch(e){} }, 10);
    }
    const sendBtn = document.querySelector('.chat-send');
    if (sendBtn) { sendBtn.disabled = false; sendBtn.removeAttribute('aria-disabled'); }
}

function escapeHtml(s) {
    return s.replace(/[&<>\"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
}

function formatTime(d) {
    if (!(d instanceof Date)) d = new Date(d);
    return d.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});
}

// Very small, conservative intent classifier used to decide whether to hand off to WhatsApp or start Designer
function classifyMessageIntent(text) {
    if (!text) return 'other';
    const t = String(text).toLowerCase();

    const contactKeywords = ['تماس','واتساپ','whatsapp','تماس بگیر','تماس با','راه ارتباط','شماره','call','phone'];
    if (contactKeywords.some(k => t.includes(k))) return 'contact';

    const designKeywords = ['طراحی','دکور','دیزاین','فضا','سبک','معماری','بازسازی','بودجه','هزینه','پروژه','دکوراسیون','design','interior','decor'];
    if (designKeywords.some(k => t.includes(k))) return 'design';

    return 'other';
}

function getWhatsAppNumber() {
    try {
        const s = JSON.parse(localStorage.getItem('chat_settings') || '{}');
        if (s && s.whatsappNumber) return String(s.whatsappNumber).trim();
    } catch (e) {}
    return CHAT_WA_NUMBER;
} 

// Clear chat history (localStorage + DOM)
function clearChatHistory() {
    const sessionId = localStorage.getItem('chatSessionId');
    if (sessionId) {
        localStorage.removeItem(`chat_history_${sessionId}`);
        localStorage.removeItem('chatSessionId');
    }
    // clear DOM messages
    if (chatMessages) {
        chatMessages.innerHTML = '';
        setTimeout(() => addChatMessage(t('chatWelcome') || 'Welcome to Hila Design! How can we help you today?', 'admin'), 400);
    }
    showNotification('Chat history cleared', 'success');
}

// Designer flow: rule-based conversational assistant to collect project requirements
const designerFlow = {
    enabled: false,
    answers: {},
    queue: [],
    attachments: [],
    preContext: '',
    expectingKey: null,
    questions: [
        { key: 'project_type', q: 'What type of project is this?', options: ['Residential','Commercial','Office','Hotel','Other'], followups: { 'Other': [ { key: 'project_type_other', q: 'Please describe the project type (brief):' } ] } },
        { key: 'space', q: 'Which room(s) are we designing? (e.g., kitchen, living room, master bedroom)' },
        { key: 'area', q: 'Approximate area in square meters (if known)?' },
        { key: 'style', q: 'Preferred design style?', options: ['Modern','Minimalist','Classic','Eclectic','Industrial','Scandinavian','Other'] },
        { key: 'budget', q: 'Do you have a budget range?', options: ['< $5,000','$5,000 - $20,000','$20,000 - $50,000','> $50,000','Not sure'] },
        { key: 'timeline', q: 'What is your expected timeline for completion?', options: ['ASAP (0-1 months)','1-3 months','3-6 months','6+ months'] },
        { key: 'images', q: 'Do you have images or inspiration files to share? (optional)', type: 'file' },
        { key: 'contact', q: 'What is the best email or phone to reach you for follow-up?' }
    ],
    start() {
        console.log('designerFlow.start');
        this.enabled = true;
        this.queue = this.questions.slice();
        this.answers = {};
        this.attachments = [];
        this.expectingKey = null;
        addChatMessage('Starting project questionnaire. I will ask a few questions to understand your needs.', 'admin');
        setTimeout(() => this.askNext(), 600);
    },
    askNext() {
        console.log('designerFlow.askNext; queue:', this.queue.map(q => q.key));
        removeOptions();

        if (!this.enabled) return;
        if (this.queue.length === 0) return this.finish();

        const q = this.queue.shift();
        addChatMessage(q.q, 'admin');

        // (debug logs removed)
        // Note: previously logged DOM state for E2E debugging; removed for production.
        


        if (q.options && q.options.length) {
            console.log('rendering options for', q.key, q.options);
            const self = this;
            renderOptions(q.options, (choice) => {
                const now = new Date().toISOString();
                addChatMessage(choice, 'user', now);
                saveChatMessage(choice, false, now);
                self.answers[q.key] = choice;
                if (q.followups && q.followups[choice]) {
                    const f = q.followups[choice];
                    self.queue = f.concat(self.queue);
                }
                setTimeout(() => self.askNext(), 300);
            });
            return;
        }

        if (q.type === 'file') {
            this.renderFileInput(q);
            return;
        }

        this.expectingKey = q.key;
        if (chatInput) {
            chatInput.disabled = false;
            chatInput.removeAttribute('aria-disabled');
            setTimeout(()=>{ try{ chatInput.focus(); } catch(e){} }, 10);
        }
    },
    receive(answer) {
        console.log('designerFlow.receive', this.expectingKey, answer);
        if (!this.enabled) return false;
        if (this.expectingKey) {
            this.answers[this.expectingKey] = answer;
            this.expectingKey = null;
            setTimeout(() => this.askNext(), 300);
            return true;
        }
        return false;
    },
    finish() {
        console.log('designerFlow.finish; answers:', this.answers);
        this.enabled = false;

        if (q.type === 'file') {
            this.renderFileInput(q);
            return;
        }

        this.expectingKey = q.key;
        if (chatInput) {
            chatInput.disabled = false;
            chatInput.removeAttribute('aria-disabled');
            setTimeout(()=>{ try{ chatInput.focus(); } catch(e){} }, 10);
        }
    },
    renderFileInput(q) {
        if (!chatMessages) return;
        removeOptions();
        const wrap = document.createElement('div');
        wrap.className = 'chat-file-input';
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.multiple = true;
        input.addEventListener('change', (ev) => {
            const files = Array.from(input.files || []);
            if (!files.length) return;
            const now = new Date().toISOString();
            files.forEach(file => {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const dataUrl = e.target.result;
                    this.attachments.push({ name: file.name, dataUrl });
                    // Render the file inline in chat and save full object so it persists
                    addChatMessage({ type: 'file', name: file.name, dataUrl }, 'user', now);
                    saveChatMessage({ type: 'file', name: file.name, dataUrl }, false, now);
                };
                if (file.size > 2 * 1024 * 1024) {
                    addChatMessage(`File ${file.name} is too large and was skipped (limit 2MB).`, 'admin');
                } else {
                    reader.readAsDataURL(file);
                }
            });
            this.answers[q.key] = this.attachments.map(a => a.name);
            setTimeout(() => this.askNext(), 400);
            wrap.remove();
        });

        const note = document.createElement('div');
        note.className = 'chat-text';
        note.textContent = 'Please attach images (optional). Choose files and wait for them to upload.';
        wrap.appendChild(note);
        wrap.appendChild(input);
        chatMessages.appendChild(wrap);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    },
    receive(answer) {
        if (!this.enabled) return false;
        if (this.expectingKey) {
            this.answers[this.expectingKey] = answer;
            this.expectingKey = null;
            setTimeout(() => this.askNext(), 300);
            return true;
        }
        return false;
    },
    finish() {
        this.enabled = false;
        const summary = Object.entries(this.answers).map(([k,v]) => `${k}: ${v}`).join('\n');
        addChatMessage('Thank you! Here is a summary of your project requirements:\n' + summary, 'admin');

        const settings = (() => { try { return JSON.parse(localStorage.getItem('chat_settings')||'{}'); } catch(e){return{}} })();

        const payload = { summary, answers: this.answers, attachments: this.attachments, original: this.preContext || '' };

        if (settings.backendEnabled && settings.backendUrl) {
            addChatMessage('Sending project to design backend for analysis...', 'admin');
            addTypingIndicator();
            submitDesign(payload).then(resp => {
                removeTypingIndicator();
                const reply = (resp && (resp.reply || resp.text || resp.message)) || 'Design assistant completed the analysis.';
                addChatMessage(t('design_ai_prefix') + ' ' + reply, 'admin');
                saveChatMessage('Design assistant response: ' + reply, true, new Date().toISOString());

                const wa = getWhatsAppNumber();
                // include attachments names in the WhatsApp prefill (can't attach files automatically via wa.me)
                const attachmentsList = (payload && payload.attachments && payload.attachments.length) ? payload.attachments.map(a => a.name || a).join(', ') : t('wa_attachments_label') + ' None';
                const template = t('wa_design_summary_pre') || `Summary:\n{summary}\n\nAI Notes:\n{notes}\n\nAttachments: {attachments}`;
                const preText = template.replace('{summary}', summary).replace('{notes}', String(reply).slice(0,500)).replace('{attachments}', attachmentsList);
                const pre = encodeURIComponent(preText);
                const waUrl = `https://wa.me/${wa}?text=${pre}`;
                addChatMessage(t('wa_design_admin_text') || 'For further coordination and final steps, you can continue via WhatsApp:', 'admin');
                addChatLink(t('wa_contact_label') || 'Chat on WhatsApp', waUrl, t('wa_contact_label') || 'Chat on WhatsApp');
            }).catch(err => {
                removeTypingIndicator();
                addChatMessage('Submission failed: ' + err.message, 'admin');
                const wa = getWhatsAppNumber();
                const template = t('wa_design_summary_pre') || `Summary:\n{summary}`;
                const preText = template.replace('{summary}', summary).replace('{notes}', '').replace('{attachments}', '');
                const pre = encodeURIComponent(preText);
                const waUrl = `https://wa.me/${wa}?text=${pre}`;
                addChatMessage(t('wa_design_admin_text') || 'For further coordination and final steps, you can continue via WhatsApp:', 'admin');
                addChatLink(t('wa_contact_label') || 'Chat on WhatsApp', waUrl, t('wa_contact_label') || 'Chat on WhatsApp');
            });
        } else {
            addChatMessage(t('wa_design_admin_text') || 'Backend not configured. I will provide a WhatsApp link so you can continue with our team.', 'admin');
            const wa = getWhatsAppNumber();
            const template = t('wa_design_summary_pre') || `Summary:\n{summary}`;
            const preText = template.replace('{summary}', summary).replace('{notes}', '').replace('{attachments}', '');
            const pre = encodeURIComponent(preText);
            const waUrl = `https://wa.me/${wa}?text=${pre}`;
            addChatLink(t('wa_contact_label') || 'Chat on WhatsApp', waUrl, t('wa_contact_label') || 'Chat on WhatsApp');
        }
    }
};

// Send message to backend if configured
async function sendToBackend(message) {
    const settings = (() => { try { return JSON.parse(localStorage.getItem('chat_settings')||'{}'); } catch(e){return{}} })();
    if (!settings.backendEnabled || !settings.backendUrl) throw new Error('Backend not configured');

    const url = settings.backendUrl;
    const headers = { 'Content-Type': 'application/json' };
    if (settings.apiKey) headers['x-api-key'] = settings.apiKey;

    const resp = await fetch(url, { method: 'POST', headers, body: JSON.stringify({ message, language: currentLanguage }) });
    if (!resp.ok) throw new Error('Backend returned ' + resp.status);
    try { return await resp.json(); } catch (e) { return { text: await resp.text() }; }
}

// Submit a structured design payload to the configured backend endpoint
async function submitDesign(payload) {
    const settings = (() => { try { return JSON.parse(localStorage.getItem('chat_settings')||'{}'); } catch(e){return{}} })();
    if (!settings.backendEnabled || !settings.backendUrl) throw new Error('Backend not configured');

    const url = settings.backendUrl; // expect this to be the design endpoint (e.g., https://example.com/api/design)
    const headers = { 'Content-Type': 'application/json' };
    if (settings.apiKey) headers['x-api-key'] = settings.apiKey;

    // include language hint to help backend respond in the user's language
    payload.language = currentLanguage;
    const resp = await fetch(url, { method: 'POST', headers, body: JSON.stringify(payload) });
    if (!resp.ok) throw new Error('Backend returned ' + resp.status);
    try { return await resp.json(); } catch (e) { return { text: await resp.text() }; }
}

// Add a message with a clickable link (safe target)
function addChatLink(text, url, label) {
    if (!chatMessages) return;
    const messageElement = document.createElement('div');
    messageElement.className = 'chat-message admin';
    const textDiv = document.createElement('div');
    textDiv.className = 'chat-text';
    textDiv.textContent = text + ' ';
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = label || url;
    a.className = 'chat-link';
    textDiv.appendChild(a);

    const timeEl = document.createElement('div');
    timeEl.className = 'chat-time';
    timeEl.textContent = formatTime(new Date());

    messageElement.appendChild(textDiv);
    messageElement.appendChild(timeEl);

    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    messageElement.setAttribute('role', 'article');
    // focus back to input
    if (chatInput) setTimeout(()=>{ try{ chatInput.focus(); } catch(e){} }, 10);
}

// Handle user input during normal flow: check designer or backend
const originalSend = sendChatMessage;
function handleUserInputMessage(text) {
    // If designer flow active, route to it
    if (designerFlow.enabled) {
        designerFlow.receive(text);
        return;
    }

    const settings = (() => { try { return JSON.parse(localStorage.getItem('chat_settings')||'{}'); } catch(e){return{}} })();

    if (settings.backendEnabled && settings.backendUrl) {
        // send to backend and show typing indicator
        addTypingIndicator();
        sendToBackend(text).then(res => {
            removeTypingIndicator();
            const reply = (res && (res.reply || res.text || res.message)) || 'Received response';
            addChatMessage(t('design_ai_prefix') + ' ' + reply, 'admin');
            saveChatMessage(reply, true, new Date().toISOString());
        }).catch(err => {
            removeTypingIndicator();
            addChatMessage('Failed to reach backend: ' + err.message, 'admin');
        });
    } else {
        // fallback to local simulated responses
        originalSend();
    }
}

// Override sendChatMessage to route through handleUserInputMessage
const realSendChatMessage = sendChatMessage;
function sendChatMessage() {
    if (!chatInput) return;
    const text = chatInput.value.trim();
    if (!text) return;

    // If designer finished and waiting for submission confirmation
    if (designerFlow.pendingSubmission && /^\s*yes\s*$/i.test(text)) {
        // attempt submit
        const settings = (() => { try { return JSON.parse(localStorage.getItem('chat_settings')||'{}'); } catch(e){return{}} })();
        if (settings.backendEnabled && settings.backendUrl) {
            addChatMessage('Submitting project to design team...', 'admin');
            addTypingIndicator();
            sendToBackend({ submit_project: designerFlow.pendingSubmission.payload }).then(resp => {
                removeTypingIndicator();
                addChatMessage('Submitted successfully. Our team will contact you shortly.', 'admin');
                saveChatMessage('Project submitted to backend', true, new Date().toISOString());
                designerFlow.pendingSubmission = null;
            }).catch(err => {
                removeTypingIndicator();
                addChatMessage('Submission failed: ' + err.message, 'admin');
            });
            chatInput.value = '';
            return;
        } else {
            addChatMessage('Backend not configured. Please enable backend in settings first.', 'admin');
            chatInput.value = '';
            return;
        }
    }

    // Normal send
    // call previous behavior by invoking the saved original
    // but first add the input to the DOM and localStorage
    const now = new Date().toISOString();
    addChatMessage(text, 'user', now);
    chatInput.value = '';
    saveChatMessage(text, false, now);

    // Classify intent (ensure Enter/send path behaves like the original send logic)
    const intent = classifyMessageIntent(text);
    if (intent === 'contact') {
        // localized prefilled WhatsApp text
        const template = t('wa_contact_message') || "Hello, I'd like to get in touch regarding: {text}";
        const waText = template.replace('{text}', text);
        const encoded = encodeURIComponent(waText);
        const wa = getWhatsAppNumber();
        const waUrl = `https://wa.me/${wa}?text=${encoded}`;
        console.log('handle contact intent ->', waUrl);
        addChatMessage(t('wa_contact_admin_text') || 'For faster contact you can reach us on WhatsApp:', 'admin');
        addChatLink(t('wa_contact_label') || 'Chat on WhatsApp', waUrl, t('wa_contact_label') || 'Chat on WhatsApp');
        return;
    }

    if (intent === 'design') {
        designerFlow.preContext = text;
        if (!designerFlow.enabled) {
            designerFlow.start();
        } else {
            designerFlow.receive(text);
        }
        return;
    }

    // If designer not enabled and backend not enabled, use backend or simulated responses
    const settings = (() => { try { return JSON.parse(localStorage.getItem('chat_settings')||'{}'); } catch(e){return{}} })();
    if (designerFlow.enabled) {
        designerFlow.receive(text);
        return;
    } else if (settings.backendEnabled && settings.backendUrl) {
        addTypingIndicator();
        sendToBackend(text).then(res => {
            removeTypingIndicator();
            const reply = (res && (res.reply || res.text || res.message)) || 'Received response';
            addChatMessage(t('design_ai_prefix') + ' ' + reply, 'admin', new Date().toISOString());
            saveChatMessage(reply, true, new Date().toISOString());
        }).catch(err => {
            removeTypingIndicator();
            addChatMessage('Failed to reach backend: ' + err.message, 'admin');
        });
        return;
    } else {
        // old simulated admin response
        addTypingIndicator();
        setTimeout(() => {
            removeTypingIndicator();
            const responses = [
                t('chatResponse1') || "Thank you for your message! How can we help you with your interior design needs?",
                t('chatResponse2') || "I'd be happy to discuss your project. What type of space are you looking to design?",
                t('chatResponse3') || "Our team will get back to you shortly. In the meantime, feel free to browse our portfolio!"
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            const respTime = new Date().toISOString();
            addChatMessage(randomResponse, 'admin', respTime);
            saveChatMessage(randomResponse, true, respTime);
        }, 800 + Math.floor(Math.random() * 800));
    }
} 

// Scroll effects
function initializeScrollEffects() {
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.service-card, .portfolio-item, .card').forEach(el => {
        observer.observe(el);
    });
}

// Before/After comparison functionality
function initializeBeforeAfter() {
    const comparisonContainers = document.querySelectorAll('.comparison-container');
    
    comparisonContainers.forEach(container => {
        const handle = container.querySelector('.comparison-handle');
        const afterImage = container.querySelector('.comparison-after');
        
        if (!handle || !afterImage) return;
        
        let isDragging = false;
        let pendingPercentage = null;
        let rafId = null;
        
        handle.addEventListener('mousedown', startDrag);
        handle.addEventListener('touchstart', startDrag, { passive: false });
        
        function startDrag(e) {
            isDragging = true;
            e.preventDefault();
            container.classList.add('is-dragging');

            document.addEventListener('mousemove', drag, { passive: true });
            document.addEventListener('touchmove', drag, { passive: false });
            document.addEventListener('mouseup', stopDrag);
            document.addEventListener('touchend', stopDrag);
        }
        
        function drag(e) {
            if (!isDragging) return;

            const rect = container.getBoundingClientRect();
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const x = clientX - rect.left;
            const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));

            // batch visual updates with requestAnimationFrame
            pendingPercentage = percentage;
            if (!rafId) {
                rafId = requestAnimationFrame(applyDrag);
            }
        }

        function applyDrag() {
            rafId = null;
            if (pendingPercentage === null) return;
            const percentage = pendingPercentage;
            pendingPercentage = null;

            // update after image clipping
            afterImage.style.clipPath = `inset(0 ${100 - percentage}% 0 0)`;

            // move handle and line using transform (px-based for accuracy)
            const px = Math.round((percentage / 100) * container.clientWidth);

            handle.style.left = '0';
            handle.style.transform = `translate(${px}px, -50%)`;

            const line = container.querySelector('.comparison-line');
            if (line) {
                line.style.left = '0';
                line.style.transform = `translateX(${px}px)`;
            }
        }
        
        function stopDrag() {
            isDragging = false;
            container.classList.remove('is-dragging');
            document.removeEventListener('mousemove', drag);
            document.removeEventListener('touchmove', drag);
            document.removeEventListener('mouseup', stopDrag);
            document.removeEventListener('touchend', stopDrag);
            if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
            // apply final position and restore percent-based positioning
            if (pendingPercentage !== null) {
                const final = pendingPercentage;
                pendingPercentage = null;
                // set clip and restore handle/line left in percent so layout remains consistent
                afterImage.style.clipPath = `inset(0 ${100 - final}% 0 0)`;
                handle.style.transform = 'translate(-50%, -50%)';
                handle.style.left = `${final}%`;
                const line = container.querySelector('.comparison-line');
                if (line) {
                    line.style.transform = 'translateX(-50%)';
                    line.style.left = `${final}%`;
                }
            }
        }
    });
}

// Form handling
function initializeForms() {
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginForm);
    }
    
    // Register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegisterForm);
    }
    
    // Form validation
    document.querySelectorAll('.form-input').forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });
}

function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Validate form
    if (!validateContactForm(data)) {
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // In real implementation, send data to backend
        console.log('Contact form data:', data);
        
        // Show success message
        showNotification(t('messageSent'), 'success');
        
        // Reset form
        e.target.reset();
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

function handleLoginForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Validate form
    if (!validateLoginForm(data)) {
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Logging in...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // In real implementation, authenticate user
        console.log('Login data:', data);
        
        // Show success message
        showNotification(t('loginSuccess'), 'success');
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Redirect or update UI
        // window.location.href = '/dashboard';
    }, 1500);
}

function handleRegisterForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Validate form
    if (!validateRegisterForm(data)) {
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Creating account...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // In real implementation, create user account
        console.log('Register data:', data);
        
        // Show success message
        showNotification(t('registrationSuccess'), 'success');
        
        // Reset form
        e.target.reset();
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

function validateContactForm(data) {
    let isValid = true;
    
    if (!data.name || data.name.trim().length < 2) {
        showFieldError('name', t('requiredField'));
        isValid = false;
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        showFieldError('email', t('invalidEmail'));
        isValid = false;
    }
    
    if (!data.message || data.message.trim().length < 10) {
        showFieldError('message', 'Message must be at least 10 characters long');
        isValid = false;
    }
    
    return isValid;
}

function validateLoginForm(data) {
    let isValid = true;
    
    if (!data.email || !isValidEmail(data.email)) {
        showFieldError('email', t('invalidEmail'));
        isValid = false;
    }
    
    if (!data.password || data.password.length < 6) {
        showFieldError('password', 'Password must be at least 6 characters long');
        isValid = false;
    }
    
    return isValid;
}

function validateRegisterForm(data) {
    let isValid = true;
    
    if (!data.firstName || data.firstName.trim().length < 2) {
        showFieldError('firstName', t('requiredField'));
        isValid = false;
    }
    
    if (!data.lastName || data.lastName.trim().length < 2) {
        showFieldError('lastName', t('requiredField'));
        isValid = false;
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        showFieldError('email', t('invalidEmail'));
        isValid = false;
    }
    
    if (!data.password || data.password.length < 6) {
        showFieldError('password', 'Password must be at least 6 characters long');
        isValid = false;
    }
    
    if (data.password !== data.confirmPassword) {
        showFieldError('confirmPassword', t('passwordMismatch'));
        isValid = false;
    }
    
    return isValid;
}

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    
    clearFieldError(field.name);
    
    if (field.required && !value) {
        showFieldError(field.name, t('requiredField'));
        return false;
    }
    
    if (field.type === 'email' && value && !isValidEmail(value)) {
        showFieldError(field.name, t('invalidEmail'));
        return false;
    }
    
    return true;
}

function showFieldError(fieldName, message) {
    const field = document.querySelector(`[name="${fieldName}"]`);
    if (!field) return;
    
    field.classList.add('error');
    
    // Remove existing error message
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Add new error message
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.style.color = 'var(--primary-red)';
    errorElement.style.fontSize = '0.875rem';
    errorElement.style.marginTop = '0.25rem';
    
    field.parentNode.appendChild(errorElement);
}

function clearFieldError(fieldName) {
    const field = document.querySelector(`[name="${fieldName}"]`);
    if (!field) return;
    
    field.classList.remove('error');
    
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 1.5rem',
        borderRadius: 'var(--radius-md)',
        color: 'white',
        fontWeight: '500',
        zIndex: '9999',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease-in-out',
        maxWidth: '400px',
        wordWrap: 'break-word'
    });
    
    // Set background color based on type
    const colors = {
        success: 'var(--primary-blue)',
        error: 'var(--primary-red)',
        info: 'var(--gray-600)',
        warning: '#f59e0b'
    };
    notification.style.backgroundColor = colors[type] || colors.info;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Animation initialization
function initializeAnimations() {
    // Add animation classes to elements as they come into view
    const animatedElements = document.querySelectorAll('.service-card, .portfolio-item, .card');
    
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('slide-up');
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(element => {
        animationObserver.observe(element);
    });
}

// Load services from database
async function loadServices() {
    try {
        // In a real implementation, this would fetch from the API
        // For now, we'll use mock data
        const services = [
            {
                id: 1,
                name_en: "Residential Design",
                name_ar: "التصميم السكني",
                name_de: "Wohndesign",
                description_en: "Complete interior design for homes and apartments",
                description_ar: "تصميم داخلي كامل للمنازل والشقق",
                description_de: "Komplette Innenarchitektur für Häuser und Wohnungen",
                icon: "🏠",
                price_range: "$5,000 - $50,000"
            },
            {
                id: 2,
                name_en: "Commercial Design",
                name_ar: "التصميم التجاري",
                name_de: "Gewerbliches Design",
                description_en: "Professional interior design for retail and commercial spaces",
                description_ar: "تصميم داخلي احترافي للمساحات التجارية",
                description_de: "Professionelle Innenarchitektur für Gewerbeflächen",
                icon: "🏢",
                price_range: "$10,000 - $100,000"
            },
            {
                id: 3,
                name_en: "Office Design",
                name_ar: "تصميم المكاتب",
                name_de: "Bürodesign",
                description_en: "Modern and functional office space design",
                description_ar: "تصميم مساحات مكتبية حديثة وعملية",
                description_de: "Modernes und funktionales Büroraumdesign",
                icon: "💼",
                price_range: "$8,000 - $80,000"
            },
            {
                id: 4,
                name_en: "Hotel Design",
                name_ar: "تصميم الفنادق",
                name_de: "Hoteldesign",
                description_en: "Luxury hotel and hospitality interior design",
                description_ar: "تصميم داخلي فاخر للفنادق والضيافة",
                description_de: "Luxuriöse Hotel-Innenarchitektur",
                icon: "🏨",
                price_range: "$20,000 - $200,000"
            }
        ];
        
        renderServices(services);
    } catch (error) {
        console.error('Error loading services:', error);
    }
}

function renderServices(services) {
    const servicesContainer = document.querySelector('.services-grid');
    if (!servicesContainer) return;
    
    servicesContainer.innerHTML = services.map(service => `
        <div class="service-card">
            <div class="service-icon">${service.icon}</div>
            <h4>${service[`name_${currentLanguage}`] || service.name_en}</h4>
            <p>${service[`description_${currentLanguage}`] || service.description_en}</p>
            <div class="service-price">${service.price_range}</div>
            <button class="btn btn-outline" onclick="contactForService('${service.name_en}')">
                ${t('getStarted')}
            </button>
        </div>
    `).join('');
}

// Load portfolio from database
async function loadPortfolio() {
    try {
        // Mock portfolio data
        const projects = [
            {
                id: 1,
                title_en: "Modern Apartment Renovation",
                title_ar: "تجديد شقة حديثة",
                title_de: "Moderne Wohnungsrenovierung",
                category: "residential",
                before_image: "assets/images/header/optimized/01-opt.jpg",
                after_image: "assets/images/header/optimized/1-opt.jpg",
                description_en: "Complete transformation of a 120sqm apartment",
                description_ar: "تحويل كامل لشقة 120 متر مربع",
                description_de: "Komplette Transformation einer 120qm Wohnung"
            },
            {
                id: 2,
                title_en: "Luxury Hotel Lobby",
                title_ar: "لوبي فندق فاخر",
                title_de: "Luxus Hotel Lobby",
                category: "hotel",
                before_image: "assets/images/header/optimized/03-opt.jpg",
                after_image: "assets/images/header/optimized/04-opt.jpg",
                description_en: "Elegant hotel lobby design with modern touches",
                description_ar: "تصميم لوبي فندق أنيق بلمسات حديثة",
                description_de: "Elegantes Hotel-Lobby-Design mit modernen Akzenten"
            },
            {
                id: 3,
                title_en: "Corporate Office Space",
                title_ar: "مساحة مكتبية للشركات",
                title_de: "Büroräume für Unternehmen",
                category: "office",
                before_image: "assets/images/header/optimized/08-opt.jpg",
                after_image: "assets/images/header/optimized/11-opt.jpg",
                description_en: "Modern office design for productivity and collaboration",
                description_ar: "تصميم مكتب حديث للإنتاجية والتعاون",
                description_de: "Modernes Bürodesign für Produktivität und Zusammenarbeit"
            },
            {
                id: 4,
                title_en: "Cozy Residential Makeover",
                title_ar: "تجديد سكني مريح",
                title_de: "Gemütliche Wohnungsrenovierung",
                category: "residential",
                before_image: "assets/images/header/optimized/12-opt.jpg",
                after_image: "assets/images/header/optimized/108-opt.jpg",
                description_en: "Small apartment makeover with smart storage",
                description_ar: "تجديد شقة صغيرة مع حلول تخزين ذكية",
                description_de: "Kleine Wohnung mit intelligenten Stauraumlösungen"
            },
            {
                id: 5,
                title_en: "Restaurant Interior",
                title_ar: "تصميم داخلي لمطعم",
                title_de: "Restaurant Innenraum",
                category: "commercial",
                before_image: "assets/images/header/optimized/exterior04-opt.jpg",
                after_image: "assets/images/header/optimized/106-opt.jpg",
                description_en: "Warm and inviting restaurant layout",
                description_ar: "تصميم مطعم دافئ وجذاب",
                description_de: "Einladendes Restaurantdesign"
            },
            {
                id: 6,
                title_en: "Boutique Hotel Room",
                title_ar: "غرفة فندق بوتيك",
                title_de: "Boutique Hotelzimmer",
                category: "hotel",
                before_image: "assets/images/header/optimized/master 0000_Post-opt.jpg",
                after_image: "assets/images/header/optimized/01-opt.jpg",
                description_en: "Luxury boutique room with curated finishes",
                description_ar: "غرفة فندق بوتيك فاخرة مع لمسات مُختارة",
                description_de: "Luxuriöses Boutique-Zimmer"
            }
        ];
        
        renderPortfolio(projects);
        renderBeforeAfter(projects[0]); // Show first project in before/after section
    } catch (error) {
        console.error('Error loading portfolio:', error);
    }
}

function renderPortfolio(projects) {
    const portfolioContainer = document.querySelector('.portfolio-grid');
    if (!portfolioContainer) return;
    
    portfolioContainer.innerHTML = projects.map(project => `
        <div class="portfolio-item">
            <img src="${encodeURI(project.after_image)}" alt="${project[`title_${currentLanguage}`] || project.title_en}" class="portfolio-image" loading="lazy" onerror="this.src='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=='; this.classList.add('image-missing');">
            <div class="portfolio-overlay">
                <div>
                    <h4>${project[`title_${currentLanguage}`] || project.title_en}</h4>
                    <p>${project[`description_${currentLanguage}`] || project.description_en}</p>
                    <button class="btn btn-primary btn-sm" onclick="viewProject(${project.id})">
                        ${t('viewProject')}
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderBeforeAfter(project) {
    const beforeAfterContainer = document.querySelector('.comparison-container');
    if (!beforeAfterContainer || !project) return;
    
    beforeAfterContainer.innerHTML = `
        <div class="comparison-slider">
            <img src="${encodeURI(project.before_image)}" alt="${t('before')}" class="comparison-image comparison-before" loading="lazy" onerror="this.src='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=='; this.classList.add('image-missing');">
            <img src="${encodeURI(project.after_image)}" alt="${t('after')}" class="comparison-image comparison-after" loading="lazy" onerror="this.src='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=='; this.classList.add('image-missing');">
            <div class="comparison-line"></div>
            <div class="comparison-handle">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M18 8L22 12L18 16"></path>
                    <path d="M6 8L2 12L6 16"></path>
                </svg>
            </div>
        </div>
        <div class="comparison-labels">
            <span class="comparison-label comparison-before-label">${t('before')}</span>
            <span class="comparison-label comparison-after-label">${t('after')}</span>
        </div>
    `;
    
    // Reinitialize the before/after functionality for the new content
    initializeBeforeAfter();
}

// Utility functions
function contactForService(serviceName) {
    // Scroll to contact section and pre-fill service type
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
        
        // Pre-fill service type if form exists
        setTimeout(() => {
            const serviceSelect = document.querySelector('select[name="serviceType"]');
            if (serviceSelect) {
                serviceSelect.value = serviceName;
            }
        }, 500);
    }
}

function viewProject(projectId) {
    // In a real implementation, this would open a project detail modal or page
    console.log('Viewing project:', projectId);
    showNotification('Project details would open here', 'info');
}

// Small header slider module (for the copied slider in index.html)
(function setupHeaderSlider(){
    const slider = document.querySelector('.slider');
    if (!slider) return;
    const slides = Array.from(slider.querySelectorAll('.slides .item'));
    const buttons = Array.from(slider.querySelectorAll('.buttons i'));
    if (!slides.length) return;

    let current = slides.findIndex(s => s.classList.contains('active'));
    if (current === -1) current = 0;

    // Autoplay via requestAnimationFrame to reduce jank
    let rafId = null;
    let lastTime = 0;
    const AUTOPLAY_DELAY = 5000;
    let isPaused = false;

    function preloadImage(idx) {
        const n = (idx + slides.length) % slides.length;
        const img = slides[n].querySelector('img');
        if (img && img.decode) img.decode().catch(() => {});
    }

    function goTo(index) {
        index = (index + slides.length) % slides.length;
        slides.forEach((s, i) => s.classList.toggle('active', i === index));
        buttons.forEach((b, i) => b.classList.toggle('active', i === index));

        // Set loading priorities: make active image eager and others lazy
        slides.forEach((s, i) => {
            const img = s.querySelector('img');
            if (img) img.loading = (i === index) ? 'eager' : 'lazy';
        });

        current = index;
        // preload next image to avoid late decoding during transition
        preloadImage(current + 1);
    }

    window.setSlide = function(id, idx) {
        if (typeof idx === 'number') {
            goTo(idx - 1);
        } else if (typeof id === 'string') {
            const el = document.getElementById(id);
            const idxFromEl = slides.indexOf(el);
            if (idxFromEl >= 0) goTo(idxFromEl);
        }
        resetAuto();
    };

    buttons.forEach((b, i) => {
        b.addEventListener('click', () => {
            goTo(i);
            resetAuto();
        });
    });

    function next() {
        goTo(current + 1);
    }

    function autoTick(ts) {
        if (isPaused) {
            lastTime = ts;
            rafId = requestAnimationFrame(autoTick);
            return;
        }
        if (!lastTime) lastTime = ts;
        if (ts - lastTime >= AUTOPLAY_DELAY) {
            next();
            lastTime = ts;
        }
        rafId = requestAnimationFrame(autoTick);
    }

    function resetAuto() {
        if (rafId) cancelAnimationFrame(rafId);
        lastTime = 0;
        rafId = requestAnimationFrame(autoTick);
    }

    // Pause autoplay on pointer/touch interactions to prevent conflicts
    slider.addEventListener('pointerdown', () => { isPaused = true; if (rafId) cancelAnimationFrame(rafId); }, { passive: true });
    window.addEventListener('pointerup', () => { if (isPaused) { isPaused = false; resetAuto(); } }, { passive: true });

    // initialize
    goTo(current);
    resetAuto();
})();

// Ensure hero buttons are interactive and enabled
document.addEventListener('DOMContentLoaded', () => {
    const heroBtns = document.querySelectorAll('.hero-buttons-below .btn');
    heroBtns.forEach(btn => {
        // remove any accidental disabled attribute and ensure pointer-events
        try { btn.removeAttribute('disabled'); } catch (e) {}
        btn.style.pointerEvents = 'auto';
        btn.setAttribute('aria-disabled', 'false');
    });
});

// Export functions for global access
window.hilaWebsite = {
    switchLanguage,
    contactForService,
    viewProject,
    showNotification,
    t
};
