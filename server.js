import express, { urlencoded } from "express";
import cors from "cors";
import client from "./src/common/db.js";
import routes from "./src/routes.js";


const app = express();
const PORT = 3000 || 4000;

app.use(cors());
app.use(express.json());
app.use(urlencoded({ extended: true }));

app.get("/", (req, res) => {res.status(200).send("Bienvenido al cine Iplacex")});
app.use('/api', routes.peliculaRoutes);
app.use('/api', routes.actorRoutes);

client.connect().then(() => {
  console.log("Conectado a la base de datos");
  app.listen(PORT, () => console.log(`Servidor escuchando en el puerto ${PORT}`));
}).catch((err) => {
  console.error("Error al conectar a la base de datos", err);
});
