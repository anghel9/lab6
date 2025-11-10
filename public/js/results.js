//event listener
//$(".authors").addEventListener(click, getAuthorInfo);
function $(selector){
    return document.querySelector(selector);
}

authorLinks = document.querySelectorAll(".authors");
for(let i of authorLinks){
    i.addEventListener("click", getAuthorInfo);
}
function format(iso){
    return new Date(iso).toLocaleDateString();
}

async function getAuthorInfo(){
    let authorId = this.getAttribute("authorId");
    let url = "api/authors/" + authorId;
    let response = await fetch(url);
    let data = await response.json();
    
    $("#authorName").textContent = data[0].firstName + " " + data[0].lastName;
    $("#authorImage").src = data[0].portrait;
    $("#bio").textContent = "Biography: "+ data[0].biography;
    $("#prof").textContent = "Profession: "+ data[0].profession;
    $("#coun").textContent = "Country: "+ data[0].country;
    $("#sex").textContent = "Sex: "+ data[0].sex;
    $("#dob").textContent = "Date of Birth: "+ format(data[0].dob);
    $("#dod").textContent = "Date of Death: "+ format(data[0].dod);
    $("#authorModal").showModal();
}
$("#closeModal").addEventListener("click", () => {$("#authorModal").close()});