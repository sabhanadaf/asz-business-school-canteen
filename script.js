const WHATSAPP_NUMBER="919999999999";

const foods=[
{id:1,name:"Idli Sambar",price:35,category:"breakfast",emoji:"🥣",description:"Soft idlis served with hot sambar and chutney.",badge:"Popular"},
{id:2,name:"Masala Dosa",price:50,category:"breakfast",emoji:"🥞",description:"Crispy dosa stuffed with spicy potato masala.",badge:"Best Seller"},
{id:3,name:"North Karnataka Oota",price:80,category:"local",emoji:"🍛",description:"Traditional North Karnataka inspired lunch.",badge:"Local"},
{id:4,name:"Jolada Rotti Meal",price:75,category:"local",emoji:"🫓",description:"Jowar rotti with local-style curry and sides.",badge:"Hubli Special"},
{id:5,name:"Girmit",price:35,category:"local",emoji:"🥗",description:"Spicy North Karnataka puffed-rice street snack.",badge:"Local"},
{id:6,name:"Mirchi Bajji",price:30,category:"local",emoji:"🌶️",description:"Crispy chilli bajji, perfect with evening chai.",badge:"Hot"},
{id:7,name:"Samosa",price:20,category:"snacks",emoji:"🥟",description:"Crispy golden samosa with spicy filling.",badge:""},
{id:8,name:"French Fries",price:55,category:"snacks",emoji:"🍟",description:"Crispy golden fries with seasoning.",badge:"Popular"},
{id:9,name:"Veg Burger",price:70,category:"modern",emoji:"🍔",description:"Loaded veggie burger with fresh vegetables.",badge:"Student Fav"},
{id:10,name:"Paneer Roll",price:75,category:"modern",emoji:"🌯",description:"Spicy paneer, veggies and sauces in a soft roll.",badge:"Popular"},
{id:11,name:"Veg Sandwich",price:60,category:"modern",emoji:"🥪",description:"Toasted sandwich packed with fresh vegetables.",badge:""},
{id:12,name:"Maggi Masala",price:45,category:"modern",emoji:"🍜",description:"Hot and spicy masala noodles.",badge:"Student Fav"},
{id:13,name:"Filter Coffee",price:25,category:"drinks",emoji:"☕",description:"Strong South Indian filter coffee.",badge:"Classic"},
{id:14,name:"Masala Chai",price:15,category:"drinks",emoji:"🫖",description:"Hot Indian chai with aromatic spices.",badge:"₹15 Only"},
{id:15,name:"Cold Coffee",price:50,category:"drinks",emoji:"🥤",description:"Cold creamy coffee for your study break.",badge:"Chill"},
{id:16,name:"Fresh Lime Soda",price:35,category:"drinks",emoji:"🍋",description:"Refreshing sweet and salty lime soda.",badge:"Fresh"}
];

let cart=JSON.parse(localStorage.getItem("aszCart"))||[];
let currentCategory="all";

const foodGrid=document.getElementById("foodGrid");
const searchInput=document.getElementById("searchInput");
const categoryButtons=document.querySelectorAll(".category");
const cartCount=document.getElementById("cartCount");
const cartSidebar=document.getElementById("cartSidebar");
const overlay=document.getElementById("overlay");
const cartItems=document.getElementById("cartItems");
const cartSubtotal=document.getElementById("cartSubtotal");
const cartTotal=document.getElementById("cartTotal");
const cartOpenBtn=document.getElementById("cartOpenBtn");
const cartCloseBtn=document.getElementById("cartCloseBtn");
const whatsappOrderBtn=document.getElementById("whatsappOrderBtn");
const toast=document.getElementById("toast");
const themeBtn=document.getElementById("themeBtn");
const foodModal=document.getElementById("foodModal");
const modalClose=document.getElementById("modalClose");
const modalFoodContent=document.getElementById("modalFoodContent");
const surpriseBtn=document.getElementById("surpriseBtn");

function displayFoods(){
 const term=searchInput.value.toLowerCase().trim();
 const filtered=foods.filter(food=>
  (currentCategory==="all"||food.category===currentCategory)&&
  (food.name.toLowerCase().includes(term)||food.description.toLowerCase().includes(term))
 );
 foodGrid.innerHTML="";
 document.getElementById("noResults").style.display=filtered.length?"none":"block";
 filtered.forEach(food=>{
  const card=document.createElement("article");
  card.className="food-card";
  card.innerHTML=`<div class="food-image" onclick="openFoodModal(${food.id})" style="cursor:pointer">
   ${food.badge?`<span class="food-badge">${food.badge}</span>`:""}
   <button class="food-fav" onclick="event.stopPropagation();favoriteFood(this)">♡</button>${food.emoji}</div>
   <div class="food-details"><h3>${food.name}</h3><p class="food-description">${food.description}</p>
   <div class="food-bottom"><span class="price">₹${food.price}</span><button class="add-btn" onclick="addToCart(${food.id})">+</button></div></div>`;
  foodGrid.appendChild(card);
 });
}
categoryButtons.forEach(button=>button.addEventListener("click",()=>{
 categoryButtons.forEach(b=>b.classList.remove("active"));
 button.classList.add("active");currentCategory=button.dataset.category;displayFoods();
}));
searchInput.addEventListener("input",displayFoods);

function addToCart(foodId){
 const food=foods.find(item=>item.id===foodId);if(!food)return;
 const existing=cart.find(item=>item.id===foodId);
 if(existing)existing.quantity++;else cart.push({...food,quantity:1});
 saveCart();updateCart();showToast(`${food.name} added to cart!`);
}
function addSpecialToCart(){addToCart(3)}
function removeFromCart(foodId){cart=cart.filter(item=>item.id!==foodId);saveCart();updateCart()}
function changeQuantity(foodId,change){
 const item=cart.find(item=>item.id===foodId);if(!item)return;
 item.quantity+=change;if(item.quantity<=0)return removeFromCart(foodId);
 saveCart();updateCart();
}
function saveCart(){localStorage.setItem("aszCart",JSON.stringify(cart))}
function updateCart(){
 const qty=cart.reduce((s,i)=>s+i.quantity,0);
 const total=cart.reduce((s,i)=>s+i.price*i.quantity,0);
 cartCount.textContent=qty;cartSubtotal.textContent=`₹${total}`;cartTotal.textContent=`₹${total}`;
 if(!cart.length){cartItems.innerHTML=`<div class="empty-cart"><div>🍽️</div><h3>Your cart is hungry!</h3><p>Add something delicious from the menu.</p></div>`;return}
 cartItems.innerHTML="";
 cart.forEach(item=>{
  const el=document.createElement("div");el.className="cart-item";
  el.innerHTML=`<div class="cart-item-image">${item.emoji}</div><div class="cart-item-info"><h4>${item.name}</h4><p>₹${item.price}</p>
  <div class="quantity-controls"><button onclick="changeQuantity(${item.id},-1)">−</button><span>${item.quantity}</span><button onclick="changeQuantity(${item.id},1)">+</button></div></div><strong>₹${item.price*item.quantity}</strong>`;
  cartItems.appendChild(el);
 });
}
function openCart(){cartSidebar.classList.add("active");overlay.classList.add("active");document.body.style.overflow="hidden"}
function closeCart(){cartSidebar.classList.remove("active");overlay.classList.remove("active");document.body.style.overflow=""}
cartOpenBtn.addEventListener("click",openCart);cartCloseBtn.addEventListener("click",closeCart);overlay.addEventListener("click",closeCart);

function openWhatsApp(){
 if(!cart.length){showToast("Please add food to your cart first!");return}
 let message=`🍽️ *ASZ BUSINESS SCHOOL CANTEEN ORDER*%0A%0A📍 Hubli%0A🎓 Campus Order%0A%0A*ORDER DETAILS:*%0A`;
 cart.forEach(item=>message+=`• ${item.name} × ${item.quantity} = ₹${item.price*item.quantity}%0A`);
 const total=cart.reduce((s,i)=>s+i.price*i.quantity,0);
 message+=`%0A💰 *TOTAL: ₹${total}*%0A%0APlease confirm my order. 😊`;
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,"_blank");
}
whatsappOrderBtn.addEventListener("click",openWhatsApp);

let toastTimer;
function showToast(message){toast.querySelector("p").textContent=message;toast.classList.add("active");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("active"),2200)}
function favoriteFood(button){button.textContent=button.textContent==="♡"?"♥":"♡";if(button.textContent==="♥")showToast("Added to favorites ❤️")}

function openFoodModal(foodId){
 const food=foods.find(item=>item.id===foodId);if(!food)return;
 modalFoodContent.innerHTML=`<div class="modal-food-image">${food.emoji}</div><span class="section-tag">${food.category.toUpperCase()}</span><h2>${food.name}</h2><p>${food.description}</p><div class="modal-price">₹${food.price}</div><button class="primary-btn" onclick="addToCart(${food.id});closeFoodModal()">🛒 Add to Cart</button>`;
 foodModal.classList.add("active");
}
function closeFoodModal(){foodModal.classList.remove("active")}
modalClose.addEventListener("click",closeFoodModal);
foodModal.addEventListener("click",e=>{if(e.target===foodModal)closeFoodModal()});
surpriseBtn.addEventListener("click",()=>openFoodModal(foods[Math.floor(Math.random()*foods.length)].id));

const savedTheme=localStorage.getItem("aszTheme");
if(savedTheme==="dark"){document.body.classList.add("dark");themeBtn.textContent="☀️"}
themeBtn.addEventListener("click",()=>{
 document.body.classList.toggle("dark");
 const dark=document.body.classList.contains("dark");
 themeBtn.textContent=dark?"☀️":"🌙";localStorage.setItem("aszTheme",dark?"dark":"light");
});

function updateCanteenStatus(){
 const hour=new Date().getHours();
 const open=hour>=8&&hour<18;
 document.getElementById("canteenStatus").textContent=open?"Open Now":"Closed Now";
 document.getElementById("statusText").textContent=open?"Ready to serve you":"Check back during campus hours";
 document.getElementById("statusIcon").textContent=open?"🟢":"🔴";
}
updateCanteenStatus();

document.getElementById("mobileMenuBtn").addEventListener("click",()=>{
 const nav=document.querySelector(".nav-links");
 if(nav.style.display==="flex")nav.style.display="";
 else{nav.style.display="flex";nav.style.position="absolute";nav.style.top="68px";nav.style.left="5%";nav.style.width="90%";nav.style.padding="20px";nav.style.borderRadius="18px";nav.style.background="var(--card)";nav.style.boxShadow="var(--shadow)";nav.style.flexDirection="column";nav.style.gap="15px"}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeCart();closeFoodModal()}});
displayFoods();updateCart();
