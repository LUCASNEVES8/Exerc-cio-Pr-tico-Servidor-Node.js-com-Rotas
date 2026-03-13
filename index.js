const exp = require("express")
const app = exp();
const controller = require("./contoller/controller")

app.use(exp.json())
app.use("/api", controller)

const PORT = 3025;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
