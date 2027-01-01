let $form = document.querySelector("#checkoutForm");
if ($form) {
let $name = document.querySelector("#name");
let $email = document.querySelector("#email");
let $phone = document.querySelector("#phone");
let $address = document.querySelector("#address");

let $nameError = document.querySelector("#nameError");
let $emailError = document.querySelector("#emailError");
let $phoneError = document.querySelector("#phoneError");
let $addressError = document.querySelector("#addressError");

let $summary = document.querySelector("#summary");
let $orderMsg = document.querySelector("#orderMsg");

function showSummary() {
  if (cart.length === 0) {
    $summary.innerText = "Your cart is empty.";
  } else {
    $summary.innerText = cart.length + " items. Total: " + cartTotal() + " ₪";
  }
}
showSummary();

$form.addEventListener("submit", function (event) {
  event.preventDefault();             

  let ok = true;                     

  $nameError.innerText = "";
  $emailError.innerText = "";
  $phoneError.innerText = "";
  $addressError.innerText = "";
  $orderMsg.innerText = "";

  if ($name.value.trim() === "") {
    $nameError.innerText = "Please write your name.";
    ok = false;
  }

  if ($email.value.includes("@") === false || $email.value.includes(".") === false) {
    $emailError.innerText = "Please write a real email, like name@mail.com";
    ok = false;
  }

  if ($phone.value.trim().length !== 10) {
    $phoneError.innerText = "The phone number must have 10 digits.";
    ok = false;
  }

  if ($address.value.trim() === "") {
    $addressError.innerText = "Please write your address.";
    ok = false;
  }

  if (cart.length === 0) {
    $orderMsg.innerText = "Your cart is empty. Add a drink first.";
    ok = false;
  }

  if (ok === true) {
    $orderMsg.innerText = "Thank you, " + $name.value + "! Your order is on its way.";
    cart = [];                       
    saveCart();
    updateHeader();
    showSummary();
    $form.reset();                    
  }
});
}