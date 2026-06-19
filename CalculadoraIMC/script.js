/* 
<li>Abaixo de 18,5 — Baixo peso</li>
        <li>18,5 a 24,9 — Peso normal</li>
        <li>25,0 a 29,9 — Sobrepeso</li>
        <li>30,0 a 34,9 — Obesidade grau I</li>
        <li>35,0 a 39,9 — Obesidade grau II</li>
        <li>40,0 ou mais — Obesidade grau III (obesidade mórbida)</li>
*/


const resultado = document.querySelector("#resultado")

function calcularIMC() {
    const peso = parseFloat(document.querySelector("#peso").value)
    const altura = parseFloat(document.querySelector("#altura").value)

    let imc = Math.round(peso / (altura ** 2))

    if (imc < 18.5) {
        return resultado.innerText = imc
    } else if (imc >= 18.5 && imc <= 24.9) {
        return resultado.innerText = imc
    } else if (imc >= 25.0 && imc <= 29.9) {
        return resultado.innerText = imc
    } else if (imc >= 30.0 && imc <= 34.9) {
        return resultado.innerText = imc
    } else if (imc >= 35.0 && imc <= 39.9) {
        return resultado.innerText = imc
    } else if (imc >= 40.0) {
        return resultado.innerText = imc
    }
}

