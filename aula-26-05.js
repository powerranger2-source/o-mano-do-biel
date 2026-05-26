const express = require('express')
const app =  express();

app.use(express.json())

let estoque = ["Lápis dos mendigos", "Borracha do morro", "Nathan + Marsali"]

const porta = 3000;

app.get('/produtos', (req, res) => {
    res.json(estoque)

})
app.post('/produtos', (req, res) => {
    const novoProduto = req.body;

    estoque.push(novoProduto.nome)

    res.send("produto: " + novoProduto.nome + " cadastrado ein bb")
})


app.listen(porta, () => {
    console.log("Servidor dos crias esta rodando a porta: " + porta)
})