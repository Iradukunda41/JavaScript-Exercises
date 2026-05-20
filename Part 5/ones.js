// Name Shadowing

let role = "Guest";

function assignRole() {
  let role = "Admin"; 
  console.log(role);  
}

assignRole();
console.log(role);    