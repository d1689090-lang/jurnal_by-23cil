const form=document.getElementById("tradeForm");
const history=document.getElementById("history");

let trades=JSON.parse(localStorage.getItem("trades"))||[];

showData();

form.addEventListener("submit",function(e){

e.preventDefault();

let trade={

date:date.value,

pair:pair.value,

type:type.value,

lot:lot.value,

profit:profit.value,

note:note.value

};

trades.push(trade);

localStorage.setItem("trades",JSON.stringify(trades));

form.reset();

showData();

});

function showData(){

history.innerHTML="";

trades.forEach((t,index)=>{

history.innerHTML+=`

<div class="card">

<h3>${t.pair}</h3>

<p>${t.date}</p>

<p>${t.type}</p>

<p>Lot : ${t.lot}</p>

<p>Profit : ${t.profit}</p>

<p>${t.note}</p>

<button onclick="hapus(${index})">
Hapus
</button>

</div>

`;

});

}

function hapus(i){

trades.splice(i,1);

localStorage.setItem("trades",JSON.stringify(trades));

showData();

}
