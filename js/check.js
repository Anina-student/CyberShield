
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

    // Suspicious patterns
    const patterns = [
        {
            name: "Threats of arrest",
            words: ["arrest", "police case", "criminal case",
                    "legal action", "warrant", "jail"]
        },
        {
            name: "Payment demands",
            words: ["transfer money", "pay immediately",
                    "send money", "pay fine", "bank account"]
        },
        {
            name: "Urgent pressure",
            words: ["immediately", "urgent", "within 24 hours",
                    "right now", "last warning"]
        },
        {
            name: "Secrecy instructions",
            words: ["do not tell anyone", "keep this secret",
                    "do not contact", "don't tell anyone"]
        },
        {
            name: "Sensitive information requests",
            words: ["share your otp", "provide your otp",
                    "share your password", "bank details"]
        }
    ];

    let detected = [];

    // Check for suspicious phrases
    patterns.forEach(function(pattern) {

        const found = pattern.words.some(function(word) {
            return message.includes(word);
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
