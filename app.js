const container = document.querySelector(".container")
async function users() {
    const reposetory = await fetch("https://jsonplaceholder.typicode.com/users")
    const data = await reposetory.json()

    Dataraner(data, container)

    console.log(data);
}

function Dataraner(list, container) {
    container.innerHTML = ""
    list.forEach((comments) => {
        const div =document.createElement("div")
        div.classList.add("comment-box")
        div.innerHTML=`<div><p>user name</p><div class"text">${comments.name}</div></div> 
            <div><p>user email</p><div class"text">${comments.email}</div></div> 
            <div><p>userstreet</p><div class"text">${comments.address.street}</div></div>
            <div><p>usersuite</p><div class"text">${comments.address.suite}</div></div>
            <div><p>usercity</p> <div class"text">${comments.address.city}</div></div>
            <div><p>userzipcode</p><div class"text">${comments.address.zipcode}</div></div>
            `
        container.appendChild(div);
    });
}
users()















