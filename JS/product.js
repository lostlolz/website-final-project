let $area = document.querySelector("#products-area");

function showProducts(list) {
   if (!$area) return;
   $area.innerHTML = "";

   let grid = document.createElement("div");
   grid.classList.add("product");
   $area.appendChild(grid);
 for(let i = 0; i<list.length; i++){
   let product = list[i];

   let $divp = document.createElement("div");
   $divp.classList.add("puct");
   if (product.sale) {
      $divp.classList.add("sale");
   }
   let $img = document.createElement("img");
   $img.setAttribute("src",product.img);
   $img.setAttribute("alt",product.name);
   $divp.appendChild($img);

   let $h3 = document.createElement("h3");
   $h3.innerText = product.name;
   $divp.appendChild($h3);

 let $price = document.createElement("p");
 $price.innerText = product.price + "₪";
 $divp.appendChild($price);

 let $addBtn = document.createElement("button");
 $addBtn.type = "button";
 $addBtn.innerText = "Add to cart";
 $addBtn.addEventListener("click", function () {
  if (typeof addToCart === "function") {
   addToCart(product.id);
  }
 });
 $divp.appendChild($addBtn);
 grid.appendChild($divp);
}
}
   showProducts(products);
   document.getElementById("btn-all").addEventListener("click", function() {
      showProducts(products);
   });

   document.getElementById("btn-scarves").addEventListener("click", function () {
    let result = products.filter (function(p){
      return p.category === "scarves";
    });
    showProducts(result);
   });

   document.getElementById("btn-gloves-hats").addEventListener("click", function(){
      let result = products.filter(function (p){
         return p.category === "gloves" || p.category === "hats";
      });
      showProducts(result);
   });

   document.getElementById("btn-bags").addEventListener("click", function(){
      let result = products.filter(function (p){
         return p.category === "bags" || p.category === "keychains";
      });
      showProducts(result);
   });


   document.getElementById("btn-kids").addEventListener("click", function(){
   let result = products.filter(function (p){
      return p.category === "kids";
   });
    showProducts(result);
});

document.getElementById("btn-gifts").addEventListener("click", function(){
   let result = products.filter(function (p){
      return p.category === "gifts";
   });
    showProducts(result);
});

let cart =[]
let $count = document.querySelector("#count");
let $total = document.querySelector("#total");

function showProducts(list) {
   const container = document.getElementById("products-area");
   container.innerHTML = "";

   for(let i = 0; i<list.length; i++) {
      let product = list[i];
      let card = document.createElement("div");
      card.className = "product-card";

        let img= document.createElement("img");
        img.src = product.img;
        img.alt = product.name;
        img.className = "product-img";

        let title = document.createElement("h3");
        title.textContent = product.name;

        let desc = document.createElement("p");
        desc.className = "product-desc";
        desc.textContent = product.description || "";

        let price = document.createElement("p");
        price.className = "product-price";
        price.textContent = product.price + "₪";

        let addBtn = document.createElement("button");
        addBtn.type = "button";
        addBtn.textContent = "Add to cart";

        addBtn.addEventListener("click", function(){
         cart.push(product);

         if ($count){
            $count.textContent = cart.length;
         }
         let total = 0;
         for (let j =0; j< cart.length; j++){
            total = total+cart[j].price;
         }
         if ($total) {
            $total.textContent = "Total:" + total+"₪";
         }
        });
       card.append(img,title,desc,price,addBtn);
       container.appendChild(card);
   }
}