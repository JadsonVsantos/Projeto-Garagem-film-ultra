// LOGIN
function login(){
if(user.value=="admin" && pass.value=="1234"){
login.style.display="none";
app.classList.remove("hidden");
carregarCarros();
carregarGrafico();
}
else alert("Login inválido");
}

// TROCAR TELAS
function mostrar(id){
document.querySelectorAll("section")
.forEach(s=>s.classList.add("hidden"));
document.getElementById(id).classList.remove("hidden");
}

// CARROS
function carregarCarros(){
let carros=[
["Onix",450],["HB20",450],
["Corolla",520],["Civic",520],
["Compass",650],["Hilux",750]
];

for(let i=1;i<200;i++){
carros.push(["Modelo "+i,500]);
}

carros.forEach(c=>{
let op=document.createElement("option");
op.value=c[1];
op.text=c[0];
carro.appendChild(op);
});
}

// ORÇAMENTO
let valor=0;
let texto="";

function calcular(){

let base=parseFloat(carro.value);
let fator=parseFloat(insulfilm.value);

valor=base*fator;

texto=`Cliente: ${cliente.value}
Valor: R$ ${valor.toFixed(2)}`;

resultado.innerHTML=texto.replace(/\n/g,"<br>");

salvarVenda(valor);
}

// WHATS
function whats(){
window.open(
`https://wa.me/55${telefone.value}?text=${encodeURIComponent(texto)}`
);
}

// BANCO DE DADOS LOCAL
function salvarVenda(v){
let vendas=JSON.parse(localStorage.getItem("vendas")||"[]");
vendas.push({valor:v,data:new Date().getMonth()});
localStorage.setItem("vendas",JSON.stringify(vendas));
carregarGrafico();
}

// DASHBOARD
function carregarGrafico(){

let vendas=JSON.parse(localStorage.getItem("vendas")||"[]");
let meses=new Array(12).fill(0);

vendas.forEach(v=>meses[v.data]+=v.valor);

new Chart(document.getElementById("grafico"),{
type:"bar",
data:{
labels:["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"],
datasets:[{label:"Faturamento",data:meses}]
}
});
}

// FUNCIONÁRIOS
function addFuncionario(){
let lista=JSON.parse(localStorage.getItem("func")||"[]");
lista.push({nome:funcNome.value,com:funcComissao.value});
localStorage.setItem("func",JSON.stringify(lista));
mostrarFuncionarios();
}

function mostrarFuncionarios(){
let lista=JSON.parse(localStorage.getItem("func")||"[]");
listaFunc.innerHTML="";
lista.forEach(f=>{
listaFunc.innerHTML+=`<li>${f.nome} - ${f.com}%</li>`;
});
}
mostrarFuncionarios();

// GARANTIA
function salvarGarantia(){
let g=JSON.parse(localStorage.getItem("gar")||"[]");
g.push({
cliente:garCliente.value,
carro:garCarro.value,
data:garData.value
});
localStorage.setItem("gar",JSON.stringify(g));
mostrarGarantias();
}

function mostrarGarantias(){
let g=JSON.parse(localStorage.getItem("gar")||"[]");
listaGarantia.innerHTML="";
g.forEach(x=>{
listaGarantia.innerHTML+=
`<li>${x.cliente} - ${x.carro} (${x.data})</li>`;
});
}
mostrarGarantias();

// APP INSTALÁVEL
if("serviceWorker" in navigator){
navigator.serviceWorker.register("sw.js");
}