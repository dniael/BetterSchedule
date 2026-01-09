export function addDownloadCalendarButton() {
    const button = document.createElement("button");
    button.classList.add("mdl-button", "mdl-js-button", "mdl-button--raised", "white-background", "disable-no-results", "disable-no-crf");

    button.innerText = "Download Calendar File 📅";

    button.addEventListener("click", () => {
        window.dispatchEvent(new CustomEvent("downloadCalendar"));
    });

    const targetContainer = document.querySelector(".bottom-buttons-2");
    if (targetContainer) {
        targetContainer.prepend(button);
    } else {
        console.error("Target container for calendar button not found");
    }
}
