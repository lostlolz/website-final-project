 let product=[
{name:"لفحة كروشيه بنية دافئة", price:42.5,img:"../img/pp2.jpeg",bestSeller:"true"},
{name:"حقيبة كروشيه عنابي مع ميدالية", price:55.5, img:"../img/pp4.jpeg", bestSeller:"true"},
{name:" 3ميداليات كروشيه حمراء وبيضاء ", price:38,img:"../img/pp3.jpeg", bestSeller:"true"},
{name:"كفوف كروشيه بيضاء دافئة",price:30, img:"../img/pp1.jpeg", bestSeller:"true"},
{name:"ميدالية كروشيه فيونكة حمراء",price:20,img:"../img/20.jpeg", bestSeller:"false"},
{name:"حقيبة كروشيه وردية كبيرة مع ميدالية",price:90,img:"../img/40.jpeg", bestSeller:"false"},
{name:"حقيبة كروشيه جنزاري",price:50,img:"../img/60.jpeg", bestSeller:"false"},
 ]
 for (let i = 0; i< product.length; i++ ){
      if(product[i].bestSeller==="true"){
 let $div=document.querySelector("div.product");
 let $divp=document.createElement("div");
 $divp.classList.add("puct");
 $div.appendChild($divp);

let $div=document.querySelector("#bestseller");
let $divf= document.querySelector("#fproducts")
let $count= document.querySelector("#count");
let $total=document.querySelector("#total");
let $h2 =document.querySelector("#hh2");

let cart=[];

     for (let i = 0; i< products.length; i++ ){
           let product= products[i];
           if(product.bestSeller==="true"){
      let $divp=document.createElement("div");
      $divp.classList.add("puct");
      $div.appendChild($divp);
     
     
      let $img= document.createElement("img");
      $img.setAttribute("src", product.img);
      $img.setAttribute("alt", product.name);
      $divp.appendChild($img);
     
      let $h3=document.createElement("h3");
      $h3.innerText=product.name;
      $divp.appendChild($h3);
     
     let $div3=document.createElement("div");
     $div3.classList.add("pricediv");
     
      let $price=document.createElement("p");
      $price.classList.add("price")
      $price.innerText= product.price+"₪";
      $div3.appendChild($price);
     
      let $add=document.createElement("img");
      $add.classList.add("bagg")
      $add.setAttribute("src", "../img/add.png");
      $add.setAttribute("alt","add to the bag");
      
     
      $div3.appendChild($add);
      $divp.appendChild($div3);
     
      $add.addEventListener("click", function(){
          cart.push(product);
          $count.innerText= cart.length;
          let total=0
          for(let k=0; k < cart.length; k++){
               total= total+ cart[k].price;
          }
          $total.innerText="Total: "+ total+" ₪"
      })
    
      }}



 let $h3=document.createElement("h3");
 $h3.innerText=product[i].name;
 $divp.appendChild($h3);

let $div3=document.createElement("div");
$div3.classList.add("pricediv");

 let $price=document.createElement("p");
 $price.classList.add("price")
 $price.innerText= product[i].price+"₪";
 $div3.appendChild($price);

 let $add=document.createElement("img");
 $add.classList.add("bagg")
 $add.setAttribute("src", "../img/add.png");
 $add.setAttribute("alt","add to the bag");
 $div3.appendChild($add);
 $divp.appendChild($div3);
      
 }}


 
