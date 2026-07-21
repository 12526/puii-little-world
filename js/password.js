const mailbox = document.getElementById("openMailbox");
const passwordBox = document.getElementById("passwordBox");
const unlockBtn = document.getElementById("unlock");
const passwordInput = document.getElementById("password");
const message = document.getElementById("message");
const gate = document.getElementById("gate");

mailbox.addEventListener("click", () => {
    passwordBox.style.display = "block";
    passwordInput.focus();
});

unlockBtn.addEventListener("click", checkPassword);

passwordInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        checkPassword();
    }
});

function checkPassword() {
    if (passwordInput.value.trim() === "1607") {
        message.style.color = "#2e8b57";
        message.textContent = "Welcome, Puiii 🌸";

        setTimeout(() => {
            window.location.href = "surprise.html";
        }, 1000);
        return;
    }
    message.style.color = "#d64545";
    message.textContent = "That's not the special date...";

    passwordInput.value = "";
    passwordInput.focus();

}
