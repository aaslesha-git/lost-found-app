let items = JSON.parse(localStorage.getItem("items")) || [];

function displayItems(data = items){

const container = document.getElementById("itemsContainer");
container.innerHTML="";

data.forEach((item,index)=>{

const card = document.createElement("div");
card.className="card";

card.innerHTML=`

<img src="${item.image}">

<h3>${item.title}</h3>

<p><b>Type:</b> ${item.type}</p>

<p><b>Location:</b> ${item.location}</p>

<button onclick="resolveItem(${index})">Resolved</button>

<button onclick="deleteItem(${index})">Delete</button>

`;

container.appendChild(card);

})

}

function addItem(){

const title=document.getElementById("title").value;
const location=document.getElementById("location").value;
const type=document.getElementById("type").value;
const image=document.getElementById("image").files[0];

const reader=new FileReader();

reader.onload=function(){

const item={
title,
location,
type,
image:reader.result
};

items.push(item);

localStorage.setItem("items",JSON.stringify(items));

displayItems();

}

if(image){
reader.readAsDataURL(image);
}

}

function deleteItem(index){

items.splice(index,1);

localStorage.setItem("items",JSON.stringify(items));

displayItems();

}

function resolveItem(index){

items[index].type="Resolved";

localStorage.setItem("items",JSON.stringify(items));

displayItems();

}

function searchItem(){

const search=document.getElementById("search").value.toLowerCase();

const filtered=items.filter(item =>
item.title.toLowerCase().includes(search)
);

displayItems(filtered);

}

function filterItems(){

const value=document.getElementById("filter").value;

if(value==="all"){
displayItems();
}
else{
const filtered=items.filter(item => item.type===value);
displayItems(filtered);
}

}

function toggleDarkMode(){

document.body.classList.toggle("dark");

}

displayItems();