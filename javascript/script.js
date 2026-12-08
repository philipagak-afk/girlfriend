
const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");

surpriseButton.addEventListener("click", () => {
    surpriseMessage.hidden = false;

    surpriseButton.textContent = "A little message for you";
    surpriseButton.disabled = true;

    surpriseMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});
