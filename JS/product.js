let scarvesProduct = [
    { name: "لفحة كروشيه بنية دافئة" , price: 42.5 , img:"../Final Project/img/pp2.jpeg"}, 
    { name: "لفحة كروشيه بتدرجات البني والبيج",price: 45, img:"../Final Project/img/scarf1.jpeg"},
    { name:"لفحة كروشيه بيج دافئة", price: 40, img:"../Final Project/img/scarf2.jpeg"},
    {name:"لفحة كروشيه حمراء دافئة", price:45, img:"../Final Project/img/scarf3.jpeg"}, 
];
let $scarves=document.querySelector("#btn-scarves")
$scarves.addEventListener("click" , function() {

 let area = document.querySelector("#scarves-area");
 area.innerHTML = "";

 let bestBox = document.querySelector("#bestseller-box");
 if(bestBox){
    bestBox.style.display = "none";
 }
 
 let title = document.createElement("h2");
 title.innerText = "لفحات كروشية";
 title.style.textAlign = "center";
 area.appendChild(title);

 let grid = document.createElement("div");
 grid.classList.add("product");
 area.appendChild(grid);
 
 for (let i = 0; i<scarvesProduct.length;i++) {
    let $divp = document.createElement("div");
    $divp.classList.add("puct");

 let $img = document.createElement("img");
 $img.setAttribute("src", scarvesProduct[i].img);
 $img.setAttribute("alt", scarvesProduct[i].name);
 $divp.appendChild($img);

 let $h3 = document.createElement("h3");
 $h3.innerText = scarvesProduct[i].name;
 $divp.appendChild($h3);

 let $div3 = document.createElement("div");
 $div3.classList.add("pricediv");

 let $price = document.createElement("p");
 $price.classList.add("price");
 $price.innerText = scarvesProduct[i].price;
 $div3.appendChild($price);

 let $add = document.createElement("img");
 $add.classList.add("bagg");
 $add.setAttribute("src", "../Final Project/img/add.png");
 $add.setAttribute("alt", "add to the bag");
 $div3.appendChild($add);

 $divp.appendChild($div3);
 grid.appendChild($divp);
 }
});