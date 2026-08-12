// --- Typing Effect ---
const text = "Web Developer • AI Enthusiast • Python Programmer";
let charIdx = 0;

function typing() {
    const el = document.getElementById("typing-text");
    if (el && charIdx < text.length) {
        el.innerHTML += text.charAt(charIdx);
        charIdx++;
        setTimeout(typing, 60);
    }
}
document.addEventListener("DOMContentLoaded", typing);

// --- Contact Form Handling ---
const form = document.getElementById("contactForm");
const result = document.getElementById("result");
const submitBtn = document.getElementById("submitBtn");

if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        
        submitBtn.innerText = "Sending...";
        submitBtn.disabled = true;

        const formData = new FormData(form);

        fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        })
        .then(async (response) => {
            let json = await response.json();
            if (response.status == 200) {
                result.innerHTML = `<div class="text-emerald-400 font-semibold p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">Message Sent Successfully!</div>`;
                form.reset();
            } else {
                result.innerHTML = `<div class="text-red-400 font-medium p-3 bg-red-500/10 border border-red-500/20 rounded-xl">${json.message}</div>`;
            }
        })
        .catch(() => {
            result.innerHTML = `<div class="text-red-400 font-medium p-3 bg-red-500/10 border border-red-500/20 rounded-xl">Something went wrong. Please try again!</div>`;
        })
        .then(() => {
            submitBtn.innerText = "Send Message";
            submitBtn.disabled = false;
        });
    });
}