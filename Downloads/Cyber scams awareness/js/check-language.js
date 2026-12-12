
const checkTranslations = {
    en: {
        home: "Home",
        learn: "Learn",
        check: "Check",
        practice: "Practice",
        report: "Report",
        checkHeroLabel: "MESSAGE SECURITY ANALYSIS",
        checkHeroTitle: "Is This Message Suspicious?",
        checkHeroDesc: "Identify potential warning signs before responding to suspicious messages.",
        checkerTitle: "Message Checker",
        checkerDesc: "Paste the suspicious message below.",
        messageLabel: "Enter your message",
        messagePlaceholder: "Example: You are involved in a criminal case. Transfer money immediately to avoid arrest...",
        analyzeBtn: "Analyze Message →",
        clearBtn: "Clear",
        resultPlaceholder: "Your analysis will appear here.",
        checkerInfoTitle: "What Does the Checker Look For?",
        threatsTitle: "Threats",
        threatsDesc: "Threats of arrest or legal action used to create fear.",
        paymentTitle: "Payment Demands",
        paymentDesc: "Requests to transfer money to avoid an alleged arrest.",
        urgencyTitle: "Urgency",
        urgencyDesc: "Pressure to act immediately without verifying information.",
        secrecyTitle: "Secrecy",
        secrecyDesc: "Instructions to avoid contacting family or other people.",
        important: "Important:",
        checkerWarning: "This is a basic educational tool that identifies selected suspicious phrases. It cannot verify whether a message is genuine or fraudulent. Always verify independently. Your message is analysed in your browser and is not uploaded by this tool.",
        footerTagline: "Building awareness. Creating a safer digital world.",
        footerProject: "Mini Project | Cybersecurity Awareness Platform"
    },

    kn: {
        home: "ಮುಖಪುಟ",
        learn: "ಕಲಿಯಿರಿ",
        check: "ಪರಿಶೀಲಿಸಿ",
        practice: "ಅಭ್ಯಾಸ",
        report: "ವರದಿ",
        checkHeroLabel: "ಸಂದೇಶದ ಸುರಕ್ಷತಾ ವಿಶ್ಲೇಷಣೆ",
        checkHeroTitle: "ಈ ಸಂದೇಶ ಅನುಮಾನಾಸ್ಪದವೇ?",
        checkHeroDesc: "ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶಗಳಿಗೆ ಪ್ರತಿಕ್ರಿಯಿಸುವ ಮೊದಲು ಎಚ್ಚರಿಕೆಯ ಸೂಚನೆಗಳನ್ನು ಗುರುತಿಸಿ.",
        checkerTitle: "ಸಂದೇಶ ಪರಿಶೀಲಕ",
        checkerDesc: "ಕೆಳಗೆ ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶವನ್ನು ಅಂಟಿಸಿ.",
        messageLabel: "ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ನಮೂದಿಸಿ",
        messagePlaceholder: "ಉದಾಹರಣೆ: ನೀವು ಕ್ರಿಮಿನಲ್ ಪ್ರಕರಣದಲ್ಲಿ ಭಾಗಿಯಾಗಿದ್ದೀರಿ. ಬಂಧನವನ್ನು ತಪ್ಪಿಸಲು ತಕ್ಷಣ ಹಣ ವರ್ಗಾಯಿಸಿ...",
        analyzeBtn: "ಸಂದೇಶವನ್ನು ವಿಶ್ಲೇಷಿಸಿ →",
        clearBtn: "ಅಳಿಸಿ",
        resultPlaceholder: "ನಿಮ್ಮ ವಿಶ್ಲೇಷಣೆ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.",
        checkerInfoTitle: "ಪರಿಶೀಲಕ ಏನನ್ನು ಹುಡುಕುತ್ತದೆ?",
        threatsTitle: "ಬೆದರಿಕೆಗಳು",
        threatsDesc: "ಭಯ ಹುಟ್ಟಿಸಲು ಬಂಧನ ಅಥವಾ ಕಾನೂನು ಕ್ರಮದ ಬೆದರಿಕೆಗಳು.",
        paymentTitle: "ಹಣ ಪಾವತಿಸುವಂತೆ ಒತ್ತಾಯ",
        paymentDesc: "ಬಂಧನವನ್ನು ತಪ್ಪಿಸಲು ಹಣ ವರ್ಗಾಯಿಸುವಂತೆ ಕೇಳುವುದು.",
        urgencyTitle: "ತುರ್ತು ಒತ್ತಡ",
        urgencyDesc: "ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸದೆ ತಕ್ಷಣ ಕ್ರಮ ಕೈಗೊಳ್ಳುವಂತೆ ಒತ್ತಡ ಹೇರುವುದು.",
        secrecyTitle: "ರಹಸ್ಯವಾಗಿಡುವ ಸೂಚನೆಗಳು",
        secrecyDesc: "ಕುಟುಂಬದವರನ್ನು ಅಥವಾ ಇತರರನ್ನು ಸಂಪರ್ಕಿಸದಂತೆ ಸೂಚಿಸುವುದು.",
        important: "ಮುಖ್ಯ:",
        checkerWarning: "ಇದು ಆಯ್ದ ಅನುಮಾನಾಸ್ಪದ ಪದಗುಚ್ಛಗಳನ್ನು ಗುರುತಿಸುವ ಮೂಲಭೂತ ಶೈಕ್ಷಣಿಕ ಸಾಧನವಾಗಿದೆ. ಸಂದೇಶ ನಿಜವೇ ಅಥವಾ ವಂಚನೆಯೇ ಎಂಬುದನ್ನು ಇದು ಖಚಿತಪಡಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ಯಾವಾಗಲೂ ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿ. ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿಯೇ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಈ ಸಾಧನವು ಅದನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡುವುದಿಲ್ಲ.",
        footerTagline: "ಜಾಗೃತಿ ಮೂಡಿಸಿ. ಸುರಕ್ಷಿತ ಡಿಜಿಟಲ್ ಜಗತ್ತನ್ನು ನಿರ್ಮಿಸಿ.",
        footerProject: "ಮಿನಿ ಪ್ರಾಜೆಕ್ಟ್ | ಸೈಬರ್ ಸುರಕ್ಷತಾ ಜಾಗೃತಿ ವೇದಿಕೆ"
    },

    hi: {
        home: "होम",
        learn: "सीखें",
        check: "जाँचें",
        practice: "अभ्यास",
        report: "रिपोर्ट करें",
        checkHeroLabel: "संदेश सुरक्षा विश्लेषण",
        checkHeroTitle: "क्या यह संदेश संदिग्ध है?",
        checkHeroDesc: "संदिग्ध संदेशों का जवाब देने से पहले संभावित चेतावनी संकेत पहचानें।",
        checkerTitle: "संदेश जाँचकर्ता",
        checkerDesc: "नीचे संदिग्ध संदेश पेस्ट करें।",
        messageLabel: "अपना संदेश दर्ज करें",
        messagePlaceholder: "उदाहरण: आप एक आपराधिक मामले में शामिल हैं। गिरफ्तारी से बचने के लिए तुरंत पैसे ट्रांसफर करें...",
        analyzeBtn: "संदेश का विश्लेषण करें →",
        clearBtn: "मिटाएँ",
        resultPlaceholder: "आपका विश्लेषण यहाँ दिखाई देगा।",
        checkerInfoTitle: "जाँचकर्ता क्या देखता है?",
        threatsTitle: "धमकियाँ",
        threatsDesc: "डर पैदा करने के लिए गिरफ्तारी या कानूनी कार्रवाई की धमकी।",
        paymentTitle: "भुगतान की माँग",
        paymentDesc: "कथित गिरफ्तारी से बचने के लिए पैसे ट्रांसफर करने का अनुरोध।",
        urgencyTitle: "जल्दबाज़ी का दबाव",
        urgencyDesc: "जानकारी की पुष्टि किए बिना तुरंत कार्रवाई करने का दबाव।",
        secrecyTitle: "गोपनीयता के निर्देश",
        secrecyDesc: "परिवार या अन्य लोगों से संपर्क न करने के निर्देश।",
        important: "महत्वपूर्ण:",
        checkerWarning: "यह एक बुनियादी शैक्षिक उपकरण है जो कुछ चुने हुए संदिग्ध वाक्यांशों की पहचान करता है। यह पुष्टि नहीं कर सकता कि कोई संदेश असली है या धोखाधड़ी। हमेशा स्वतंत्र रूप से सत्यापन करें। आपके संदेश का विश्लेषण आपके ब्राउज़र में होता है और यह उपकरण उसे अपलोड नहीं करता।",
        footerTagline: "जागरूकता बढ़ाएँ। एक सुरक्षित डिजिटल दुनिया बनाएँ।",
        footerProject: "मिनी प्रोजेक्ट | साइबर सुरक्षा जागरूकता मंच"
    }
};


// Translate checker page
function translateCheckPage(language) {

    const translations = checkTranslations[language];

    if (!translations) return;

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(function(element) {

        const key = element.getAttribute("data-i18n");

        if (translations[key]) {
            element.textContent = translations[key];
        }

    });

    // Translate textarea placeholder
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function(element) {

        const key = element.getAttribute("data-i18n-placeholder");

        if (translations[key]) {
            element.placeholder = translations[key];
        }

    });

}


// Language selector
document.addEventListener("DOMContentLoaded", function() {

    const selector = document.getElementById("languageSelector");

    if (selector) {

        selector.addEventListener("change", function() {
            translateCheckPage(this.value);
        });

    }

});
