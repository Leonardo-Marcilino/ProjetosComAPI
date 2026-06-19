const botao = document.querySelector("#converter");
const resultado = document.querySelector("#resultado");

function buscaCotacao(){

    const real = parseFloat(document.querySelector("#number").value)
    
    /*
        fetch() busca os dados da API;
        then() quando a resposta chegar, faça isso
        then() depois que transformar em JSON, use os dados
    */

    fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL")
        .then(function(resposta){
            return resposta.json()
        })
        .then(function(dados){
            let valorDolar = parseFloat(dados.USDBRL.bid)
            let valorConvertido = real * valorDolar

            valorConvertido = valorConvertido.toLocaleString("en-US",
                {
                    style:"currency",
                    currency:"USD"
                }
            )
            
            
        
            resultado.innerHTML = `${valorConvertido}`
        })
}

botao.addEventListener("click", () => buscaCotacao())


