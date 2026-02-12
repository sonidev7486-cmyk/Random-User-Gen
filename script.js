async function fetchUser(){
    try {
        let response=await fetch("https://randomuser.me/api/");
        let data = await response.json();
        const user= data.results[0];

        document.getElementById("user-container").innerHTML=`
        <img src="${user.picture.large}" alt="Wait">
        <h2>${user.name.first}${user.name.last}</h2>
        `;
    } catch (error) {
        console.error("Error Occured",error);
        document.getElementById("user-container").innerHTML="<p>Failed To Load Data.</p>"
    }
}