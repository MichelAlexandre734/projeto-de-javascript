let add=document.getElementById('adicionar')
add.addEventListener('click',adicionar)
let numero_para_digitar=document.getElementById('numero_para_digitar')
let numeros_cadastrados=document.getElementById('numeros_cadastrados')
valores=[]
function numero(n){
    if(n.length!=0 && n<100 && n >1){
        return true
    }else{
        return false 
    }

}function inlista(n,l){
    if(l.indexOf(Number(n))!=-1){
        return true
    }else{
        return false 
    }


}
function adicionar(){
    if(numero(numero_para_digitar.value) && ! inlista(numero_para_digitar.value,valores) ){
        valores.push(Number(numero_para_digitar.value))
        let item=document.createElement('li')
        item.innerText=`${numero_para_digitar.value} cadastrado`
        numeros_cadastrados.appendChild(item)


    }else{
        window.alert('voce digitou dados  invalidos')

    }
    numero_para_digitar.value=''
    numero_para_digitar.focus()

}
let fim=document.getElementById('finalizar')
fim.addEventListener('click' ,finalizar)
let res=document.getElementById('res')
function finalizar(){
    if(valores.length==0){
        window.alert('adicione valores antes de finalizar')
    }else{
        let tot=valores.length
        let maior=valores[0]
        let menor=valores[0]
        res.innerText=''
        for(let pos in valores){
            if(valores[pos] > maior){
                maior=valores[pos]
            }else if(menor[pos] <menor){
                menor=valores[pos]

            }
            res.innerHTML+=`<p>valor cadastrado ${valores[pos]} </p>`
          


        }
          res.innerHTML+=`<p>ao todos temos ${tot} numeros cadastrados`
          res.innerHTML+=`<p>o maior numero cadastrado é o ${maior}`
          res.innerHTML+=`<p>o menor numero cadastrado é o ${menor}`
    }
    
   
}
