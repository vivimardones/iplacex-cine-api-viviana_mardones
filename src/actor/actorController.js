import { ObjectId } from "mongodb";
import client from "../common/db";
import { Actor } from "./actor";
import { peliculaCollection } from "../pelicula/peliculaController";

const actorCollection = client.db("cine-db").collection("actores");

async function handleInsertActorRequest(req, res) {
  let data = req.body;
  let idPelicula = data.idPelicula;
  let actor = Actor;

  try {
    const pelicula = await peliculaCollection.handleGetPeliculaByIdRequest(actor.idPelicula, res);
    if (!pelicula) {
      return res.status(404).send({ message: "Película no encontrada" });
    }
    actor.idPelicula = idPelicula._id;
    actor.nombre = data.nombre;
    actor.edad = data.edad;
    actor.estaRetirado = data.estaRetirado;
    actor.premios = data.premios;

    await actorCollection.insertOne(actor).then((result) => {
      if (result === null) {
        return res.status(400).send({ message: "No se pudo insertar el actor" });
      }
      res.status(201).send({ message: "Actor insertado", id: result.insertedId });
    });
  } catch (err) {
    res.status(500).send({ message: "Error al insertar el actor", error: err });
  }
}
async function handleGetActoresRequest(req, res) {
  await actorCollection.find({}).toArray().then((result) => {
      return res.status(200).send(result);
    })
    .catch((err) => {
      return res.status(500).send({ message: "Error al obtener los actores", error: err });
    });
}
