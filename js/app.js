const ctx=document.getElementById('chart');

new Chart(ctx,{
type:'line',

data:{
labels:['Sen','Sel','Rab','Kam','Jum','Sab','Min'],

datasets:[{
label:'Profit',
data:[100,300,250,600,500,800,1200],
borderWidth:3
}]
},

options:{
responsive:true
}
});
