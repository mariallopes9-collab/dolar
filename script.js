//consumir o link da api
fetch(`https://economia.awesomeapi.com.br/json/last/USD-BRL`).then(resposta => {
    return resposta.json()
}).then(economia => {
    console.log(economia)
    document.getElementById("valordolar").innerHTML = economia.USDBRL.bid
    document.getElementById("valordolarmenor").innerHTML = economia.USDBRL.low
    document.getElementById("valordolarmaior").innerHTML = economia.USDBRL.high
})