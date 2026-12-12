 let product=[
{name:"لفحة كروشيه بنية دافئة", price:42.5,img:"../img/pp2.jpeg" },
{name:"حقيبة كروشيه عنابي مع ميدالية", price:55.5, img:"../img/pp4.jpeg"},
{name:" 3ميداليات كروشيه حمراء وبيضاء ", price:38,img:"../img/pp3.jpeg"},
{name:"كفوف كروشيه بيضاء دافئة",price:30, img:"../img/pp1.jpeg"},
 ]
 for (let i = 0; i< product.length; i++ ){
 
 let $div=document.querySelector("div.product");
 let $divp=document.createElement("div");
 $divp.classList.add("puct");
 $div.appendChild($divp);


 let $img= document.createElement("img");
 $img.setAttribute("src", product[i].img);
 $img.setAttribute("alt", product[i].name);
 $divp.appendChild($img);

 let $h3=document.createElement("h3");
 $h3.innerText=product[i].name;
 $divp.appendChild($h3);
let $div3=document.createElement("div");
$div3.classList.add("pricediv");
 let $price=document.createElement("p");
 $price.classList.add("price")
 $price.innerText= product[i].price;
 $div3.appendChild($price);

 let $add=document.createElement("img");
 $add.classList.add("bagg")
 $add.setAttribute("src", "../img/add.png");
 $add.setAttribute("alt","add to the bag");
 $div3.appendChild($add);
 $divp.appendChild($div3);

 }