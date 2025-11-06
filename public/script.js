
function main() {
    const submitButton = document.getElementById("submit");
    const searchInput = document.getElementById('search_input');
    
    submitButton.addEventListener("click", handleSubmit);
    searchInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            e.preventDefault();
            handleSubmit();
        }
    })
}

function handleSubmit () {
    /**
     * @type {HTMLTextAreaElement}
     */
    const searchInput = document.getElementById('search_input');
    let text = searchInput.value;
    window.location.href = "https://google.com/search?q=" + text;
    
}