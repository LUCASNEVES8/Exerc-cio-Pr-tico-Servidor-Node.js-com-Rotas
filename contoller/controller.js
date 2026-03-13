const express = require("express")
const app = express.Router()

const service = require("../service/service.js")

// rota /usuario
app.get("/usuario", (req, res) => {

    const usuarios = service.getUsuarios()
    res.json(usuarios)

})

app.get("/usuario/:id", (req, res) => {

    try{

        const id = req.params.id
        const usuario = service.getUsuariosById(id)

        res.json(usuario)

    }catch(error){

        res.status(404).json({
            erro: error.message
        })

    }

})

// rota /site
app.get("/site", (req, res) => {

    res.send(`
    Bem-vindo ao servidor Node.js <br>
    Este é um exemplo de rota simples.
    `)

})


// rota /calculo/:valor
app.get("/calculo/:valor", (req, res) => {

    const valor = Number(req.params.valor)
    const resultado = service.calcularQuadrado(valor)

    res.send(`O valor ${valor} elevado ao quadrado é ${resultado}`)

})

module.exports = app