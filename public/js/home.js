document.querySelector("#searchByKeywordForm").addEventListener("submit", validateKeyword)

function validateKeyword(){
    const status = document.querySelector("#sbkFormStatus");
    let keyword = document.querySelector("input[name=keyword]").value;
    if (keyword.length < 3){
        status.textContent = "Must be at least 3 characters";
        status.classList.add("text-danger");
        event.preventDefault();
    } else {
        status.textContent = "";
        status.classList.remove("text-danger");
    }
}