
let cart=[]
let clienteLogado=false
let compras=[]
let interesses=[]

function showPage(id){
document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'))
document.getElementById(id).classList.add('active')
if(id==='pagamento'){updatePayment()}
}

function nextCadastro(){
showPage('cadastro2')
}

function finishCadastro(){
clienteLogado=true
alert('Cadastro concluído!')
showPage('home')
}

function openCustomerCenter(){

if(!clienteLogado){
alert('Você precisa criar uma conta primeiro')
return
}

showPage('cliente')
updateCustomerCenter()

}

function addToCart(name,price){

let existing=cart.find(p=>p.name===name)

if(existing){
existing.q++
}else{
cart.push({name,price,q:1})
}

updateCart()
showPage('carrinho')
}

function increase(index){
cart[index].q++
updateCart()
}

function decrease(index){
if(cart[index].q>1){
cart[index].q--
}else{
cart.splice(index,1)
}
updateCart()
}

function removeItem(index){
cart.splice(index,1)
updateCart()
}

function updateCart(){

let cartItems=document.getElementById('cartItems')
cartItems.innerHTML=''

let total=0

cart.forEach((item,index)=>{

total+=item.price*item.q

cartItems.innerHTML+=`
<div class="cart-item">

<div>
<b>${item.name}</b><br>
R$ ${item.price.toFixed(2)}
</div>

<div class="qty-controls">
<button onclick="increase(${index})">+</button>
<button onclick="decrease(${index})">-</button>
<button class="btn-danger" onclick="removeItem(${index})">X</button>
</div>

<div>
${item.q}x
</div>

</div>
`
})

document.getElementById('cartTotal').innerText=total.toFixed(2)

}

function updatePayment(){
let total=cart.reduce((sum,item)=>sum+item.price*item.q,0)
document.getElementById('paymentTotal').innerText=total.toFixed(2)
}

function clearCart(){
cart=[]
updateCart()
}

function finalizarCompra(){

if(!clienteLogado){
alert('Você precisa criar uma conta antes de comprar')
return
}

let total=cart.reduce((sum,item)=>sum+item.price*item.q,0)

compras.push("Compra de R$ "+total.toFixed(2))

cart=[]
updateCart()

alert('Compra registrada!')

}

function registerInterest(prod){

if(!interesses.includes(prod)){
interesses.push(prod)
}

}

function updateCustomerCenter(){

let comprasLista=document.getElementById('listaCompras')
let interessesLista=document.getElementById('listaInteresses')

comprasLista.innerHTML=''
interessesLista.innerHTML=''

compras.forEach(c=>{
comprasLista.innerHTML+=`<li>${c}</li>`
})

interesses.forEach(i=>{
interessesLista.innerHTML+=`<li>${i}</li>`
})

}

