const bd = require("../repository/bd.json")

class Service {

    getUsuarios(){
        return bd
    }

    getUsuariosById(id){
        const usuario = bd.find(item => item.id == id)

        if(!usuario){
            throw new Error(`Usuário com id ${id} não encontrado`)
        }

        return usuario
    }

    calcularQuadrado(valor){
        return valor * valor
    }

}

module.exports = new Service()