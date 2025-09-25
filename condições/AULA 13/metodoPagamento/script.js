function calcularPagamento(){

    let valorGasto =parseFloat (doument.getElemetById("valor compra").value)
    let formaPagamento = doument.getElemetById(" fromaPagamento").value
    let resultado = doument.getElemetById("#resultado")
    let valorFinal
    
switch (formaPagamento){


    case "pix":
        let valorFinal = valorGasto * 0.9
        resultado.innerHTML = " O valor a ser pago é de R$"+ valorFinal.toFixed(2)
        break

    case "debito":
        valorFinal=valorGasto*0.95
        resultado.innerHTML="O valor a ser pago é de R$"+ valorFinal.toFixed(2)
        break

    case "credito":
        resultado.innerHTML= "O valor a ser pago é de R$"+ valorGasto.toFixed(2)
        break

    default:
        resultado.innerHTML="OPÇÃO INVÁLIDA"
        break
    }

}