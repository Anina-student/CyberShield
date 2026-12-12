

function checkMessage() {

    const message = document
        .getElementById("messageInput")
        .value
        .toLowerCase();

    const result = document.getElementById("result");

    if (message.trim() === "") {
        result.className = "result-box warning";
        result.innerHTML = "<h3>Please enter a message.</h3>";
        return;
    }

    // Suspicious patterns in English, Kannada and Hindi
    const patterns = [
        {
            name: "Threats of arrest",
            words: [
                "arrest", "police case", "criminal case",
                "legal action", "warrant", "jail",
                "ಬಂಧನ", "ಪೊಲೀಸ್ ಪ್ರಕರಣ", "ಕ್ರಿಮಿನಲ್ ಪ್ರಕರಣ",
                "ಕಾನೂನು ಕ್ರಮ", "ಬಂಧನ ವಾರಂಟ್",
                "गिरफ्तार", "पुलिस केस", "आपराधिक मामला",
                "कानूनी कार्रवाई", "वारंट", "जेल"
            ]
        },
        {
            name: "Payment demands",
            words: [
                "transfer money", "pay immediately",
                "send money", "pay fine", "bank account",
                "ಹಣ ವರ್ಗಾಯಿಸಿ", "ತಕ್ಷಣ ಹಣ ಪಾವತಿಸಿ",
                "ದಂಡ ಪಾವತಿಸಿ", "ಬ್ಯಾಂಕ್ ಖಾತೆ",
                "पैसे ट्रांसफर करें", "तुरंत भुगतान करें",
                "पैसे भेजें", "जुर्माना भरें", "बैंक खाता"
            ]
        },
        {
            name: "Urgent pressure",
            words: [
                "immediately", "urgent", "within 24 hours",
                "right now", "last warning",
                "ತಕ್ಷಣ", "ತುರ್ತು", "24 ಗಂಟೆಗಳ ಒಳಗೆ",
                "ಈಗಲೇ", "ಕೊನೆಯ ಎಚ್ಚರಿಕೆ",
                "तुरंत", "अत्यावश्यक", "24 घंटे के भीतर",
                "अभी", "आखिरी चेतावनी"
            ]
        },
        {
            name: "Secrecy instructions",
            words: [
                "do not tell anyone", "keep this secret",
                "do not contact", "don't tell anyone",
                "ಯಾರಿಗೂ ಹೇಳಬೇಡಿ", "ಇದನ್ನು ರಹಸ್ಯವಾಗಿಡಿ",
                "ಯಾರನ್ನೂ ಸಂಪರ್ಕಿಸಬೇಡಿ",
                "किसी को मत बताना", "इसे गुप्त रखें",
                "किसी से संपर्क न करें"
            ]
        },
        {
            name: "Sensitive information requests",
            words: [
                "share your otp", "provide your otp",
                "share your password", "bank details",
                "ನಿಮ್ಮ ಒಟಿಪಿ ಹಂಚಿಕೊಳ್ಳಿ",
                "ಒಟಿಪಿ ನೀಡಿ", "ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ಹಂಚಿಕೊಳ್ಳಿ",
                "ಬ್ಯಾಂಕ್ ವಿವರಗಳು",
                "अपना ओटीपी साझा करें", "ओटीपी दें",
                "अपना पासवर्ड साझा करें", "बैंक विवरण"
            ]
        }
    ];

    let detected = [];

    // Check for suspicious phrases
    patterns.forEach(function(pattern) {

        const found = pattern.words.some(function(word) {
            return message.includes(word.toLowerCase());
        });

        if (found) {
            detected.push(pattern.name);
        }

    });

    // Display results
    if (detected.length >= 3) {

        result.className = "result-box danger";

        result.innerHTML = `
            <h3>⚠️ High Warning Level</h3>
            <p>Multiple suspicious indicators were detected.</p>
            <h4>Warning signs found:</h4>
            <ul>
                ${detected.map(item => `<li>${item}</li>`).join("")}
            </ul>
            <p><strong>Recommendation:</strong>
            Do not transfer money or share sensitive information.
            Verify independently and report suspected fraud.</p>
        `;

    }

    else if (detected.length > 0) {

        result.className = "result-box warning";

        result.innerHTML = `
            <h3>⚠️ Potential Warning Signs</h3>
            <p>Some suspicious indicators were detected.</p>
            <h4>Warning signs found:</h4>
            <ul>
                ${detected.map(item => `<li>${item}</li>`).join("")}
            </ul>
            <p><strong>Recommendation:</strong>
            Be cautious. Do not respond to suspicious demands
            without independently verifying them.</p>
        `;

    }

    else {

        result.className = "result-box safe";

        result.innerHTML = `
            <h3>ℹ️ No Listed Warning Signs Found</h3>
            <p>Our basic checker did not identify any of its
            selected warning phrases.</p>
            <p><strong>Important:</strong> This does NOT mean
            the message is genuine or safe. Scams can use
            different words and tactics.</p>
            <p>Always verify suspicious communications independently.</p>
        `;

    }

}


function clearMessage() {

    document.getElementById("messageInput").value = "";

    const result = document.getElementById("result");

    result.className = "result-box";

    result.innerHTML = "<p>Your analysis will appear here.</p>";

}
