let input = document.getElementById("int");
let btn = document.getElementById("btn");
let resultDiv = document.getElementById("result");

btn.addEventListener("click", aiPowered);
async function aiPowered() {
    resultDiv.innerHTML = "<p>Typing...</p>"
    let response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=AIzaSyBog_s5tuVQXvCJByFovxOtw-qWvevfCfo", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify ({
            contents: [{
                parts: [{
                    text: `Answer this question in simple and clear language according to ${input.value},
                    Summarize the following text in short and easy points according to ${input.value},
                    Give me 5 creative ideas about according to ${input.value},
                    Explain this term in simple words according to ${input.value},
                    Don't give in asterisk`
                }]
            }]
        })
    })
    let data = await response.json();
    let output = data.candidates[0]?.content?.parts[0]?.text;
    resultDiv.innerText = output;
}