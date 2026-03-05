function openTab(id){

document.querySelectorAll("section").forEach(sec=>{
sec.classList.remove("active")
})

document.getElementById(id).classList.add("active")

}

/* product database */

const products={

"GI001":{
name:"Aranmula Kannadi",
image:"images/aranmula.jpg"
},

"GI002":{
name:"Wayanad Honey",
image:"images/honey.jpg"
},

"GI003":{
name:"Kannur Coir",
image:"images/coir.jpg"
}

}

/* search */

function searchProduct(){

let code=document.getElementById("code").value

if(products[code]){

showProduct(products[code].name,products[code].image)

}else{

alert("❌ Fake or Unknown Product")

}

}

/* popup */

function showProduct(name,image){

document.getElementById("productName").innerText=name

document.getElementById("productImage").src=image

document.getElementById("productStatus").innerText =
"✅ This product is an ORIGINAL GI Certified Product"

document.getElementById("popup").style.display="flex"

}

function closePopup(){

document.getElementById("popup").style.display="none"

}

/* QR SCANNER */

let scanner;

function startScanner(){

scanner = new Html5Qrcode("reader");

scanner.start(
{ facingMode:"environment" },
{
fps:10,
qrbox:250
},
(qrMessage)=>{

if(products[qrMessage]){

showProduct(
products[qrMessage].name,
products[qrMessage].image
)

}else{

alert("❌ Fake Product Detected")

}

});

}