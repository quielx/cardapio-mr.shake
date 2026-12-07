const products = [
  {id:"gourmet",name:"Especialidades Gourmet",category:"Especialidades",description:"Chocolate quente, petit gateau e sabores da casa",price:null,flavorGroups:[
    {name:"Blend",flavors:["Amendoim crocante","Ferrero®","Morango c/ Ovomaltine®","Ninho trufado","Ovomaltine®","Pistache","Prestígio®","Privilégio"]}
  ],singleSize:true,pendingOptions:"O Blend é tamanho único. Preço pendente de confirmação."},
  {id:"pop",name:"Pop Shake",category:"Shakes",description:"Morango, menta e opções cremosas",price:null,flavorGroups:[
    {name:"Tradicional",flavors:["Abacaxi","Brigadeiro","Céu Azul","Chocolate","Chocobis","Chocomenta","Coco branco","Flocos","Frutas vermelhas","Laka","Leite condensado","Limão","Maracujá","Menta","Morango","Ninho®","Paçoca","Sensação","Tutti-frutti"]},
    {name:"Premium",flavors:["Abacaxi c/ coco","Açaí","Açaí com morango","Açaí com ninho","Choconinho","Creme de avelã","Ferrero®","Kinder ovo®","Laka flocado","Menta flocado","Morango flocado","Ninho flocado","Ovomaltine®","Ovinho","Prestígio®","Raffaello®","Sonho de valsa®"]}
  ],options:[
    {size:"P",volume:300,price:14},
    {size:"M",volume:400,price:15},
    {size:"G",volume:500,price:17}
  ]},
  {id:"top",name:"Top Shake",optionsTitle:"MAX",category:"Shakes",description:"Shake completo com coberturas especiais",price:null,flavorGroups:[
    {name:"Sabores",flavors:["Abacaxi","Chocolate","Confeti®","Duo","Frutas vermelhas","Gotas trufadas","Kit Kat®","Maracujá","Morango","Prestígio®","Unicórnio"]}
  ],singleSize:true,pendingOptions:"O MAX é tamanho único. Preço pendente de confirmação."},
  {id:"cafe",name:"Café Shake",category:"Shakes",description:"Sabor café com textura cremosa",price:null,flavorGroups:[
    {name:"Café",flavors:["Café Clássico","Café c/ Ovomaltine®","Café c/ Creme de Avelã"]}
  ],pendingOptions:"Tamanhos e valores pendentes de confirmação."},
  {id:"sup-choco",name:"Supremo Chocolates",category:"Sundaes",description:"Combinação especial de chocolates",price:null},
  {id:"sup-frutas",name:"Supremo Frutas",category:"Sundaes",description:"Sorvete e frutas selecionadas",price:null},
  {id:"sundae",name:"Super Sundae",category:"Sundaes",description:"Cascões, caldas e sorvete cremoso",price:null,flavorGroups:[
    {name:"Sabores",flavors:["Brigadeiro trufado","Creme de avelã","Morango c/ chocolate branco","Ovomaltine®","Raffaello®"]}
  ],singleSize:true,pendingOptions:"O Sundae é tamanho único. Preço pendente de confirmação."},
  {id:"mix",name:"Mix",category:"Sundaes",description:"Mistura de sabores e coberturas",price:null},
  {id:"cascao",name:"Cascão",category:"Sorvetes",description:"Sorvete de massa no tradicional cascão",price:null,flavorGroups:[
    {name:"Gourmet",flavors:["Creme de avelã","Duo","Ovomaltine®","Trufado"]},
    {name:"Tradicional",flavors:["Cascão tradicional"]}
  ],singleSize:true,pendingOptions:"O Cascão é tamanho único. Preço pendente de confirmação."},
  {id:"pistache",name:"Pistache",category:"Sorvetes",description:"Sabor pistache artesanal",price:null,flavorGroups:[
    {name:"Pistache",flavors:["Shake","Cascão","Sundae"]}
  ],singleSize:true,pendingOptions:"Cada opção de Pistache é tamanho único. Preços pendentes de confirmação."},
  {id:"acai",name:"Açaí",category:"Açaí",description:"Açaí cremoso com complementos",price:null,flavorGroups:[
    {name:"Real",flavors:["Sorvete","Trufas","Polpa de morango"]},
    {name:"King",flavors:["Sorvete","Creme de avelã","Ovomaltine®"]},
    {name:"Tropical",flavors:["Banana","Granola","Leite condensado","Leite em pó"]}
  ],requiresFlavorSelection:true,options:[
    {size:"240 ml",price:null},
    {size:"360 ml",price:null},
    {size:"500 ml",price:null}
  ],pendingOptions:"Preços pendentes de confirmação."},
  {id:"acai-pop",name:"Açaí Pop",optionsTitle:"Açaí Power",category:"Açaí",description:"Açaí com apresentação no copo",price:null,flavorGroups:[
    {name:"Adicionais · escolha 3",flavors:["Banana","Chantilly","Farofa crocante","Fruta do dia","Gotas de chocolate","Granola","Leite condensado","Leite em pó","Polpa de abacaxi","Polpa de frutas vermelhas","Polpa de maracujá","Polpa de morango","Polpa de manga"]},
    {name:"Especiais · escolha 1",flavors:["Amendoim","Chocolate ao leite","Chocolate branco","Confeti®","Creme de avelã","Kit Kat®","Ovomaltine®","Trufa ao leite"]}
  ],options:[
    {size:"P",price:null},
    {size:"M",price:null},
    {size:"G",price:null}
  ],pendingOptions:"Escolha 3 adicionais e 1 especial. Preços pendentes de confirmação."},
  {id:"tigela",name:"Açaí na Tigela",category:"Açaí",description:"Açaí na tigela com acompanhamentos",price:null,flavorGroups:[
    {name:"Adicionais",flavors:["Banana","Chantilly","Farofa crocante","Fruta do dia","Gotas de chocolate","Granola","Leite condensado","Leite em pó","Polpa de abacaxi","Polpa de frutas vermelhas","Polpa de maracujá","Polpa de morango","Polpa de manga"]},
    {name:"Especiais",flavors:["Amendoim","Chocolate ao leite","Chocolate branco","Confeti®","Creme de avelã","Kit Kat®","Ovomaltine®","Trufa ao leite"]}
  ],options:[
    {size:"300 ml",price:null},
    {size:"400 ml",price:null},
    {size:"500 ml",price:null}
  ],pendingOptions:"Preços pendentes de confirmação."},
  {id:"taca",name:"Açaí na Taça",category:"Açaí",description:"Açaí servido em taça",price:null,flavorGroups:[
    {name:"Frutado",flavors:["Morango","Banana","Chantilly","Leite condensado","Tub Holl"]},
    {name:"Morango trufado",flavors:["Morango","Trufa","Amendoim","Chantilly","Creme de avelã","Tub Holl"]},
    {name:"Ninho com Avelã",flavors:["Leite em pó","Creme de avelã","Chantilly","Tub Holl"]},
    {name:"Prediletto",flavors:["Banana","Granola","Leite em pó","Leite condensado"]},
    {name:"Privilégio",flavors:["Ovomaltine®","Creme de avelã","Chantilly","Tub Holl"]},
    {name:"Top Taça",flavors:["Creme de avelã","Amendoim","Kit Kat®","Morango","Chantilly"]}
  ],requiresFlavorSelection:true,options:[
    {size:"350 ml",price:null},
    {size:"500 ml",price:null}
  ],pendingOptions:"Preços pendentes de confirmação."}
];

let activeCategory="Todos", cart={}, search="";
const categories=["Todos",...new Set(products.map(p=>p.category))];
const grid=document.getElementById("productGrid"), filters=document.getElementById("filters");

filters.innerHTML=categories.map((category,i)=>`<button class="filter ${i===0?"active":""}" data-category="${category}" type="button">${category}</button>`).join("");
function money(value){return value.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}
function renderProducts(){
  const found=products.filter(p=>(activeCategory==="Todos"||p.category===activeCategory)&&(`${p.name} ${p.description}`.toLowerCase().includes(search)));
  grid.innerHTML=found.map((p,index)=>`
    <article class="product-card">
      <div class="product-visual" aria-hidden="true" data-variant="${index%4}">
        <span class="product-visual-category">${p.category}</span>
        <span class="product-visual-mark">${p.name.charAt(0)}</span>
        <span class="product-visual-index">ALEGRIA · ${String(index+1).padStart(2,"0")}</span>
      </div>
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
    <div class="cart-item"><span class="cart-item-mark" aria-hidden="true">${p.name.charAt(0)}</span>
      <div><h4>${p.name}</h4>${cartDetails(p)?`<span class="cart-item-details">${cartDetails(p)}</span>`:""}<strong>${money(p.price)}</strong></div>
      <div class="qty"><button type="button" data-action="minus" data-id="${p.id}">−</button><span>${p.qty}</span><button type="button" data-action="plus" data-id="${p.id}">+</button></div>
    </div>`).join(""):`<div class="empty-cart"><span class="empty-cart-mark" aria-hidden="true">A</span><h3>Seu pedido está vazio</h3><p>Escolha uma opção do cardápio.</p></div>`;
}
function cartDetails(item){
  return [item.flavor,item.size?`${item.size} (${item.volume} ml)`:null].filter(Boolean).join(" · ");
}
const optionsDialog=document.getElementById("optionsDialog");
const sizeOptions=document.getElementById("sizeOptions");
const flavorGroups=document.getElementById("flavorGroups");
const sizeSection=document.getElementById("sizeSection");
const optionsPending=document.getElementById("optionsPending");
let selectedOptionsProduct,selectedFlavor;
grid.addEventListener("click",e=>{
  const button=e.target.closest(".add-button");if(!button)return;
  const p=products.find(x=>x.id===button.dataset.id);
  selectedOptionsProduct=p;
  selectedFlavor=undefined;
  const hasSizes=Boolean(p.options&&p.options.length&&!p.singleSize);
  const hasPricedSizes=hasSizes&&p.options.some(option=>Number.isFinite(option.price));
  const requiresFlavor=p.requiresFlavorSelection!==false;
  const canChooseFlavor=hasPricedSizes&&requiresFlavor;
  document.getElementById("optionsTitle").textContent=p.optionsTitle||p.name;
  document.getElementById("optionsDescription").textContent=p.singleSize
    ?"Produto de tamanho único."
    :hasSizes
      ?hasPricedSizes
        ?"Confira os tamanhos disponíveis e os valores informados."
        :"Confira os tamanhos disponíveis; preços pendentes de confirmação."
      :"Confira as opções disponíveis para este produto.";
  flavorGroups.innerHTML=(p.flavorGroups||[]).map(group=>`
    <section class="flavor-group">
      <h3>${group.name}</h3>
      <ul>${group.flavors.map(flavor=>`<li>${canChooseFlavor
        ?`<button class="flavor-choice" type="button" data-flavor="${flavor}" aria-pressed="false">${flavor}</button>`
        :`<span>${flavor}</span>`}</li>`).join("")}</ul>
    </section>`).join("");
  sizeSection.hidden=!hasSizes;
  sizeOptions.innerHTML=(hasSizes?p.options:[]).map(option=>{
    const hasPrice=Number.isFinite(option.price);
    const volume=option.volume?`${option.volume} ml`:"";
    return `
      <button class="size-option" type="button" data-size="${option.size}" ${!hasPrice||canChooseFlavor?"disabled":""}>
        <span class="size-option-label"><strong>${option.size}</strong>${volume?`<small>${volume}</small>`:""}</span>
        <strong class="size-option-price">${hasPrice?money(option.price):"Preço pendente"}</strong>
        <span class="size-option-action">${hasPrice?"Adicionar":"Aguardando valor"}${hasPrice?` <b aria-hidden="true">+</b>`:""}</span>
      </button>`;
  }).join("");
  document.getElementById("flavorSelectionHint").textContent=canChooseFlavor
    ?"Escolha um sabor para liberar os tamanhos."
    :"Valores pendentes de confirmação.";
  const pendingMessage=p.pendingOptions||(!p.flavorGroups&&!hasSizes
    ?"Sabores, tamanhos e valores pendentes de confirmação."
    :"");
  optionsPending.hidden=!pendingMessage;
  optionsPending.textContent=pendingMessage;
  optionsDialog.showModal();
});
flavorGroups.addEventListener("click",e=>{
  const button=e.target.closest(".flavor-choice");if(!button)return;
  selectedFlavor=button.dataset.flavor;
  flavorGroups.querySelectorAll(".flavor-choice").forEach(choice=>{
    const isSelected=choice===button;
    choice.classList.toggle("selected",isSelected);
    choice.setAttribute("aria-pressed",String(isSelected));
  });
  sizeOptions.querySelectorAll(".size-option").forEach(option=>{
    const data=selectedOptionsProduct.options.find(item=>item.size===option.dataset.size);
    option.disabled=!Number.isFinite(data.price);
  });
  document.getElementById("flavorSelectionHint").textContent=`${selectedFlavor} selecionado. Escolha um tamanho.`;
});
function addToCart(product,option){
  const id=option?`${product.id}-${option.size.toLowerCase()}-${encodeURIComponent(option.flavor.toLowerCase())}`:product.id;
  cart[id]=cart[id]?{...cart[id],qty:cart[id].qty+1}:{...product,...option,id,qty:1};
  renderCart();showToast(`${product.name}${option?` · ${option.flavor} ${option.size}`:""} adicionado`);
}
sizeOptions.addEventListener("click",e=>{
  const button=e.target.closest(".size-option");if(!button||!selectedOptionsProduct)return;
  const option=selectedOptionsProduct.options.find(item=>item.size===button.dataset.size);
  if(!option||!Number.isFinite(option.price)||(selectedOptionsProduct.requiresFlavorSelection!==false&&!selectedFlavor))return;
  addToCart(selectedOptionsProduct,{...option,flavor:selectedFlavor});
  optionsDialog.close();
  selectedOptionsProduct=undefined;selectedFlavor=undefined;
});
document.getElementById("closeOptions").addEventListener("click",()=>optionsDialog.close());
optionsDialog.addEventListener("click",e=>{if(e.target===optionsDialog)optionsDialog.close()});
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
