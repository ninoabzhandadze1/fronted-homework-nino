const button = document.getElementById("button");
const userContainer = document.getElementById("users");
button.addEventListener("click", getUsers);

async function getUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        const users = await response.json();

        userContainer.innerHTML = "";
        users.forEach(user => {
            const userDiv = document.createElement("div");
            userDiv.innerHTML = `
            <h3>${user.name} (${user.username})</h3>
            <p>Email: ${user.email}</p>
            <p>address: ${user.address.street},${user.address.suite},${user.address.city},${user.address.zipcode},${user.address.geo.lat},${user.address.geo.lng}</p>
            <p>Phone: ${user.phone}</p>
            <p>Website: ${user.website}</p>
            <p>Company: ${user.company.name},${user.company.catchPhrase},${user.company.bs}</p>`;
            userContainer.appendChild(userDiv);

        });







    } catch (error) {
        console.log("error");
        
    }
    
}

