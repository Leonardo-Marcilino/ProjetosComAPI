const inputCep = document.querySelector("#cep")
const botaoBuscaCep = document.querySelector("#buscaCep")
const resultado = document.querySelector(".resultado")

async function getCep(cep){
    const resposta = await fetch(`https://cep.awesomeapi.com.br/json/${cep}`)
    const data = await resposta.json()
    
    let rua = data.address
    let estado = data.state
    let municipio = data.district

    return apresentarEndereco(rua, estado, municipio)

}
   
function apresentarEndereco(rua, estado, municipio){
    resultado.innerHTML = ""
    resultado.innerHTML = `<p>${rua}, ${estado}, ${municipio}` 

}

botaoBuscaCep.addEventListener("click", () => {
    let cepUsuario = inputCep.value
    getCep(cepUsuario)
})