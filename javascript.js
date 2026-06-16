let add = document.getElementById('adicionar')
add.addEventListener('click', adicionar)

let lista_depalavras = document.getElementById('listaPalavras')
let entrada = document.getElementById('entrada')
let res = document.getElementById('res')

let palavras = []

function list(e){
    if (e.length != 0){
        return true
    } else {
        return false
    }
}

function mylist(e, p){
    if (p.indexOf(String(e)) != -1){
        return true
    } else {
        return false
    }
}

function adicionar(){
    if (list(entrada.value) && !mylist(entrada.value, palavras)){
        palavras.push(String(entrada.value))

        let item = document.createElement('li')
        item.innerText = `palavra digitada ${entrada.value}`
        lista_depalavras.appendChild(item)

        res.innerHTML = ''
    } else {
        window.alert('por favor digite os dados corretamente para podermos concluir')
    }

    entrada.value = ''
    entrada.focus()
}

let fim = document.getElementById('finalizar')
fim.addEventListener('click', finalizar)

function finalizar(){
    res.innerHTML = ''

    let tot = palavras.length

    // inicialização correta
    let maior = palavras[0]
    let menor = palavras[0]

    for (let mychar in palavras){
        let palavraAtual = palavras[mychar]

        if (palavraAtual.length > maior.length){
            maior = palavraAtual
        }

        if (palavraAtual.length < menor.length){
            menor = palavraAtual
        }

        res.innerHTML += `<p>${palavraAtual}</p>`
    }

    res.innerHTML += `<p>a maior palavra é ${maior}</p>`
    res.innerHTML += `<p>a menor palavra é ${menor}</p>`
    res.innerHTML += `<p>ao todo temos ${tot} palavras cadastradas</p>`
}
