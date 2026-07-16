const ctx=document.getElementById("chart");

new Chart(ctx,{
type:"line",
data:{
labels:["Sen","Sel","Rab","Kam","Jum","Sab","Min"],
datasets:[{
label:"Profit",
data:[100,400,250,700,500,900,1400],
fill:true,
tension:.4
}]
},
options:{
plugins:{
legend:{
display:false
}
}
}
});

let cards=document.querySelectorAll(".card h2");

cards.forEach(card=>{

let target=card.innerText.replace(/[^0-9]/g,"");

if(target=="") return;

let count=0;

let interval=setInterval(()=>{

count+=Math.ceil(target/50);

if(count>=target){

count=target;

clearInterval(interval);

}

card.innerText=card.innerText.includes("$")
?"$"+count
:count+"%";

},20);

});
