
function checkCred(){
    const userid ="anjali";
    const userinp=document.getElementById("username").value ;
    const pass="@nj@l!";
    const passinp= document.getElementById("password").value;
    const p=document.getElementById("para");

    if(userid==userinp && pass==passinp){
        window.location.href = "home.html";
    }
    else{
      p.textContent = "Invalid Credential!"  
    }

}


function addToCart(name,price){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.push({
name: name,
price: price
});

localStorage.setItem("cart", JSON.stringify(cart));

alert(name + " added to cart");
}


function loadCart() {

    let cart = JSON.parse(localStorage.getItem("cart"));

    if (cart == null) {
        cart = [];
    }

    let total = 0;

    for (let i = 0; i < cart.length; i++) {

        let li = document.createElement("li");

        li.innerText = cart[i].name + " - " + cart[i].price;

        document.getElementById("cartItems").appendChild(li);

        total = total + cart[i].price;
    }

    document.getElementById("total").textContent = "Total: " + total;
}

window.onload = loadCart;




function checkOut() {
    alert("Order Placed Successfully!!");
    localStorage.removeItem("cart");
    window.location.href="orderSuccess.html";



}