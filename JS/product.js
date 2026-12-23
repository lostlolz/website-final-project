
function showProducts(list){
   $divf.innerHTML="";
   for(let j=0 ; j< list.length; j++){
let product2= list[j];
let $divp2=document.createElement("div");
 $divp2.classList.add("puct");
 $divf.appendChild($divp2);


 let $img2= document.createElement("img");
 $img2.setAttribute("src", product2.img);
 $img2.setAttribute("alt", product2.name);
 $divp2.appendChild($img2);

 let $h32=document.createElement("h3");
 $h32.innerText=product2.name;
 $divp2.appendChild($h32);

let $div32=document.createElement("div");
$div32.classList.add("pricediv");

 let $price2=document.createElement("p");
 $price2.classList.add("price")
 $price2.innerText= product2.price+"₪";
 $div32.appendChild($price2);

 let $add2=document.createElement("img");
 $add2.classList.add("bagg")
 $add2.setAttribute("src", "../img/add.png");
 $add2.setAttribute("alt","add to the bag");

 $div32.appendChild($add2);
 $divp2.appendChild($div32);

 $add2.addEventListener("click", function(){
     cart.push(product2);
     $count.innerText= cart.length;
     let total=0
     for(let k=0; k < cart.length; k++){
          total= total+ cart[k].price;
     }
     $total.innerText="Total: "+ total+" ₪"
 });

 }}
  showProducts(products);

  function filterBy(category){
   $div.innerHTML="";
   let filtered=[];
   for( let i=0; i< products.length; i++){
      if(products[i].category === category){
         filtered.push(products[i]);
      }
   }
  
 $h2.innerText= category;
  showProducts(filtered);
};

let $allBtn= document.querySelector("#allBtn");
let $keyBtn= document.querySelector("#keyBtn");
let $bagBtn= document.querySelector("#bagBtn");
let $scarfBtn= document.querySelector("#scarfBtn");

$allBtn.addEventListener("click", function(){
    showProducts(products);
})
$keyBtn.addEventListener("click", function(){
    $div.innerHTML="";
   filterBy("keychain");
  
})
$bagBtn.addEventListener("click", function(){
   filterBy("bag");
   
})
$scarfBtn.addEventListener("click", function(){
   filterBy("scarf");
   
})
let $search= document.querySelector("#search");
$search.addEventListener("input", function(){
   $div.innerHTML="";
    let text = $search.value.toLowerCase();
  let filtered = [];
  for (let i = 0; i < products.length; i++) {
    let name = products[i].name.toLowerCase();
    if (name.includes(text)) {
      filtered.push(products[i]);
    }
    else{
      $divf.innerText="Not found";
    }
  }
  showProducts(filtered);
});


 

 

   

