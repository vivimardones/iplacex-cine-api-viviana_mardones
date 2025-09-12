import express, { urlencoded } from "express";
import cors from "cors";

const app = express();
const PORT = 3000 || 4000;

app.use(cors());
app.use(express.json());
app.use(urlencoded({ extended: true }));

app.get("/", (req, res) => {res.status(200).send("Bienvenido al cine Iplacex")});
app.listen(PORT, () => console.log(`Servidor escuchando en el puerto ${PORT}`));