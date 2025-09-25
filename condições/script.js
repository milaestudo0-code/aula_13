
let resultado = document.querySelector("resultado")

function calcular (+){
    let num1=parseInt(document.querySelector("#num1").value)
    let num2=parseInt(document.querySelector("#num2").value)
    let soma = (num1 + num2)
    resultado.innerHTML= soma
}
