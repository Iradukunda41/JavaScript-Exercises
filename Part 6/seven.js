//


let appName = "Mini Profile System";

let user = {
    name: "Flora",
    age: 22,
    status: true,
    favoriteItems: ["Phone", "Laptop", "Book"]
};

function showProfile() {

    let message = "Welcome " + user.name;

    console.log(message);

    if (user.status === true) {

        let activeStatus = "User is active";

        console.log(activeStatus);
    }

    console.log(user.favoriteItems);
}

showProfile();