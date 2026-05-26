const express = require('express')
const app = express();

app.get('/', (req, res) => {
    res.json("boa guys")
})

function servidor_rodando() {
    console.log("Servidor Iniciado!")
}

app.listen(3000, servidor_rodando());