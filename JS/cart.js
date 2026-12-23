/*let cart = [];
let saved = localStorage.getItem("cart");
if (saved !== null) {
  cart = JSON.parse(saved);

}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}
function carttotal() {
  let total = 0;
    for (let i = 0; i < cart.length; i++) {
      total = total + cart[i].price;
    }
  $total.innerText = "Total: " + total +  " ₪";
}
function updateheader() {
  let $count = document.querySelector("#cart-count");
  let $total = document.querySelector("#cart-total");
  $total.innerText = "Total: " + carttotal() + " ₪";
  $count.innerText = cart.length;
}
function addToCart(product) {
  cart.push(product);
  saveCart();
  carttotal();
  updateheader();
}*/