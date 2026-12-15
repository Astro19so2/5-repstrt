
function showMessage() {
    alert("Buyurtmangiz uchun rahmat!");
}

function sendMessage() {
    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let message = document.getElementById("message").value;

    alert("Rahmat " + name + "! Xabaringiz qabul qilindi.");

    return false;
}

function calculatePrice(price, count) {
    let total = price * count;
    return total;
}

const cafeName = "Kichik Cafe";

let price = calculatePrice(20000, 2);

console.log(cafeName);
console.log(price);
