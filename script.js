const base = "https://qrcgcustomers.s3-eu-west-1.amazonaws.com/account7073760/";
const products = [
  {id:"gourmet",name:"Especialidades Gourmet",category:"Especialidades",description:"Chocolate quente, petit gateau e sabores da casa",image:base+"58042712_1.png?0.5415362249757005",price:null},
  {id:"pop",name:"Pop Shake",category:"Shakes",description:"Morango, menta e opções cremosas",image:base+"57769219_1.png?0.8246614187495499",price:null},
  {id:"top",name:"Top Shake",category:"Shakes",description:"Shake completo com coberturas especiais",image:base+"57769222_1.png?0.7871464463829466",price:null},
  {id:"cafe",name:"Café Shake",category:"Shakes",description:"Sabor café com textura cremosa",image:base+"57769228_1.png?0.8926484392037499",price:null},
  {id:"sup-choco",name:"Supremo Chocolates",category:"Sundaes",description:"Combinação especial de chocolates",image:base+"57769221_1.png?0.2018159155930699",price:null},
  {id:"sup-frutas",name:"Supremo Frutas",category:"Sundaes",description:"Sorvete e frutas selecionadas",image:base+"57769223_1.png?0.1957417667487644",price:null},
  {id:"sundae",name:"Super Sundae",category:"Sundaes",description:"Cascões, caldas e sorvete cremoso",image:base+"57769226_1.png?0.6241838574609644",price:null},
  {id:"mix",name:"Mix",category:"Sundaes",description:"Mistura de sabores e coberturas",image:base+"57769227_1.png?0.6241838574609700",price:null},
  {id:"cascao",name:"Cascão",category:"Sorvetes",description:"Sorvete de massa no tradicional cascão",image:base+"57769224_1.png?0.00440614351697077",price:null},
  {id:"pistache",name:"Pistache",category:"Sorvetes",description:"Sabor pistache artesanal",image:base+"57769225_1.png?0.8190017824679600",price:null},
  {id:"acai",name:"Açaí",category:"Açaí",description:"Açaí cremoso com complementos",image:base+"57769229_1.png?0.8277232895814600",price:null},
  {id:"acai-pop",name:"Açaí Pop",category:"Açaí",description:"Açaí com apresentação no copo",image:base+"57769217_1.png?0.3290942783569700",price:null},
  {id:"tigela",name:"Açaí na Tigela",category:"Açaí",description:"Açaí na tigela com acompanhamentos",image:base+"57769218_1.png?0.3229022256539700",price:null},
  {id:"taca",name:"Açaí na Taça",category:"Açaí",description:"Açaí servido em taça",image:base+"57769215_1.png?0.6384234234539700",price:null},
  {id:"acai-kg",name:"Açaí no Quilo",category:"Por quilo",description:"Monte seu açaí por peso",image:base+"58956613_1.png?0.36957913701066447",price:0},
  {id:"sorvete-kg",name:"Sorvete no Quilo",category:"Por quilo",description:"Monte seu sorvete por peso",image:base+"58956612_1.png?0.36957913701066447",price:0}
];

let activeCategory="Todos", cart={}, search="";
const categories=["Todos",...new Set(products.map(p=>p.category))];
const grid=document.getElementById("productGrid"), filters=document.getElementById("filters");

filters.innerHTML=categories.map((category,i)=>`<button class="filter ${i===0?"active":""}" data-category="${category}" type="button">${category}</button>`).join("");
function money(value){return value.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}
function renderProducts(){
  const found=products.filter(p=>(activeCategory==="Todos"||p.category===activeCategory)&&(`${p.name} ${p.description}`.toLowerCase().includes(search)));
  grid.innerHTML=found.map(p=>`
    <article class="product-card">
      <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
      <div class="product-info"><h3>${p.name}</h3><p>${p.description}</p>
        <div class="product-footer"><button class="add-button" type="button" data-id="${p.id}">${p.price?"Adicionar":"Consultar opções"}</button></div>
      </div>
    </article>`).join("")||'<p>Nenhum produto encontrado.</p>';
}
filters.addEventListener("click",e=>{
  const button=e.target.closest(".filter");if(!button)return;
  document.querySelector(".filter.active").classList.remove("active");button.classList.add("active");activeCategory=button.dataset.category;renderProducts();
});
document.getElementById("searchInput").addEventListener("input",e=>{search=e.target.value.trim().toLowerCase();renderProducts()});

function renderCart(){
  const items=Object.values(cart),count=items.reduce((n,p)=>n+p.qty,0);
  document.getElementById("cartCount").textContent=count;
  const subtotal=items.reduce((n,p)=>n+p.price*p.qty,0);
  document.getElementById("subtotal").textContent=money(subtotal);
  document.getElementById("total").textContent=money(subtotal?subtotal+8.90:0);
  document.getElementById("checkoutButton").disabled=!items.length;
  document.getElementById("cartItems").innerHTML=items.length?items.map(p=>`
    <div class="cart-item"><img src="${p.image}" alt="${p.name}">
      <div><h4>${p.name}</h4><strong>${money(p.price)}</strong></div>
      <div class="qty"><button type="button" data-action="minus" data-id="${p.id}">−</button><span>${p.qty}</span><button type="button" data-action="plus" data-id="${p.id}">+</button></div>
    </div>`).join(""):`<div class="empty-cart"><span>🍦</span><h3>Seu pedido está vazio</h3><p>Escolha uma opção do cardápio.</p></div>`;
}
grid.addEventListener("click",e=>{
  const button=e.target.closest(".add-button");if(!button)return;
  const p=products.find(x=>x.id===button.dataset.id);
  if(!p.price){showToast("Consulte os tamanhos disponíveis no cardápio");return}
  cart[p.id]=cart[p.id]?{...cart[p.id],qty:cart[p.id].qty+1}:{...p,qty:1};
  renderCart();showToast(p.name+" adicionado");
});
function showToast(text){const t=document.getElementById("toast");t.textContent=text;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1800)}
document.getElementById("cartItems").addEventListener("click",e=>{
  const b=e.target.closest("button[data-action]");if(!b)return;const p=cart[b.dataset.id];
  if(b.dataset.action==="plus")p.qty++;else{p.qty--;if(p.qty<=0)delete cart[b.dataset.id]}renderCart();
});
const drawer=document.getElementById("cartDrawer");
function openCart(){drawer.classList.add("open");drawer.setAttribute("aria-hidden","false")}
function closeCart(){drawer.classList.remove("open");drawer.setAttribute("aria-hidden","true")}
document.getElementById("cartButton").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
document.getElementById("drawerBackdrop").addEventListener("click",closeCart);
document.getElementById("checkoutButton").addEventListener("click",()=>{
  document.getElementById("cartItems").style.display="none";document.getElementById("cartSummary").style.display="none";document.getElementById("checkoutForm").hidden=false;
});
document.getElementById("backButton").addEventListener("click",()=>{
  document.getElementById("cartItems").style.display="";document.getElementById("cartSummary").style.display="";document.getElementById("checkoutForm").hidden=true;
});
document.getElementById("finishButton").addEventListener("click",()=>{
  const name=document.getElementById("customerName"),address=document.getElementById("customerAddress");
  if(!name.value.trim()||!address.value.trim()){(!name.value.trim()?name:address).focus();showToast("Preencha nome e endereço");return}
  cart={};renderCart();showToast("Pedido finalizado com sucesso");
  setTimeout(closeCart,1600);
});
renderProducts();renderCart();
