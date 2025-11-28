const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("Servidor funcionando no Render!");
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log("Servidor ativo na porta " + port);
});
