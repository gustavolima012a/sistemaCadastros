import express from "express"
import cors from "cors"
import { people } from "./people.js"

const app = express()
const port = 3333

app.use(cors())
app.use(express.json())

// GET, POST, PUT, PATCH, DELETE
app.get("/", (request, response) => {
  response.json(people)
})

app.post("/cadastrar", (request, response) => {
  console.log(request.body)
  response.send("Usuário recebido com sucesso!")
})

// deixar o servidor online
app.listen(port, () => {
  console.log(`Servidor rodando na porta: ${port}`)
})
