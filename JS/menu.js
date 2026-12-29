let $menuBtn = document.querySelector("#menuBtn");
let $menu = document.querySelector("#menu");

$menuBtn.addEventListener("click", function () {
  $menu.classList.toggle("open");          
  if ($menu.classList.contains("open")) {
    $menuBtn.innerText = "✕";                 
  } else {
    $menuBtn.innerText = "☰";
  }
});