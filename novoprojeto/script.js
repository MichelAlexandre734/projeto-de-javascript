let nome=document.getElementById('nome')
let entregas=document.getElementById('entregas')
let contador=document.getElementById('contador')
let lista=document.getElementById('lista')
let btn=document.getElementById('btnEntregador')
let entregadorC = []
btn.addEventListener('click',btnEntregador)
function btnEntregador(){
  if (nome.value.length === 0 || entregas.value.length === 0) {
    window.alert('Preencha os dados para começar')
    return
}

  let entregadorA = [
 {nome:'Carlos', entregas:3},
 {nome:'Ana', entregas:10}
]


let entregadorB = [
 {nome:'João', entregas:20},
 {nome:'Maria', entregas:8}
]
lista.innerHTML=''
entregadorC.push(
  
    {nome: nome.value, entregas: Number(entregas.value)}
  
)
let todas_entregas=[...entregadorA,...entregadorB,...entregadorC]
todas_entregas.map((e)=>{
  let item=document.createElement('div')
  item.setAttribute('class','card')
  if(e.entregas <5){
      item.innerText =
  `${e.nome} - ${e.entregas} entregas - Iniciante 🟢`

  item.style.background =
  'linear-gradient(135deg,#22c55e,#16a34a)'

  item.style.boxShadow =
  '0 10px 20px rgba(34,197,94,.3)'

  }else if(e.entregas >=5 && e.entregas <=15 ){
     item.innerText=`${e.nome}- ${e.entregas} - Experiente 🟡 `
     item.style.background =
  'linear-gradient(135deg,#facc15,#eab308)'

  item.style.boxShadow =
  '0 10px 20px rgba(250,204,21,.3)'



  }else{
     item.innerText=`${e.nome}- ${e.entregas} - Elite 🔥 `
      item.style.background =
  'linear-gradient(135deg,#ef4444,#dc2626)'

  item.style.boxShadow =
  '0 10px 20px rgba(239,68,68,.3)'

  }
  lista.appendChild(item)
  contador.innerHTML =
`Total de entregadores: ${todas_entregas.length}`
})
nome.value=''
entregas.value=''


}