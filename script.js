let  add=document.getElementById('adicionar')
add.addEventListener('click' , adicionar)
let listaTarefas=document.getElementById('listaTarefas')
let res=document.getElementById('res')
let entrada=document.getElementById('entrada')
let valores=[]

function list(e){
    if(e.length!=0 ){
        return true
    }else{
        return false 
    }

}
function mylist(e,l){
    if(l.indexOf(String(e))!=-1){
        return true
    }else{
        return false 
    }

}

function adicionar(){
   if(list(entrada.value) && ! mylist(entrada.value,valores)){
    valores.push(String(entrada.value))
    let lista=document.createElement('li')
    lista.innerText=` ${entrada.value} cadastrado`
    listaTarefas.appendChild(lista)
  


   }else{
    window.alert('verifique os dados e tente novamente ')
   }
   entrada.value=''
   entrada.focus()

}
let fim=document.getElementById('finalizar')
fim.addEventListener('click',finalizar)
function finalizar(){
    if(valores.length==0){
        window.alert('adicione valores antes de finalizar')
    }else{
        let tot=valores.length
        res.innerHTML = '' 
        for(percurso in valores){
        res.innerHTML=`<p>linguagem cadastrada  ${valores[percurso]}</p>`
       
    }
     res.innerHTML+=`<p>ao todo temos ${tot} tarefas cadastradas</p>`

    }
    
}