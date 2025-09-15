import { ObjectId } from "mongodb";
import client from "../common/db.js";
import { Actor } from "./actor.js";
import { peliculaCollection } from "../pelicula/peliculaController.js";

const actorCollection = client.db("cine-db").collection("actores");

async function handleInsertActorRequest(req, res) {
  let data = req.body;
  let idPelis = data.idPelicula;
  let actor = Actor;

  try {
    let oid = ObjectId.createFromHexString(idPelis);
    const pelicula = await peliculaCollection.findOne({ _id: oid });
    if (!pelicula) {
      return res.status(404).send({ message: "Película no encontrada" });
    }
    actor.idPelicula = idPelis;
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
    res.status(500).send({ message: "Error al insertar el actor", error: err.code });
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

async function handleGetActorByIdRequest(req, res) {
    let id = req.params.id;
    try {
        let oid = ObjectId.createFromHexString(id);
        await actorCollection.findOne({_id: oid}).then(result => {
            if (result === null) {
                return res.status(404).send({message: "Actor no encontrado"});
            }
            return res.status(200).send(result);
        }).catch(err => {
            return res.status(500).send({error: err.code});
        });
    }catch (error) {
        return res.status(400).send({message: "Id mal formado", error: error});
    }
}
async function handleGetActoresByPeliculaRequest(req, res) {
    let idPelis = req.params.pelicula;
    try {
        let oid = ObjectId.createFromHexString(idPelis);
        const pelicula = await peliculaCollection.findOne({ _id: oid});
        if (!pelicula) {
          return res.status(404).send({ message: "Película no encontrada" });
        }
         await actorCollection.find({idPelicula: idPelis}).toArray().then((result) => {
            if (result.length === 0) {
                return res.status(404).send({message: "No se encontraron actores para la película"});
            }
            return res.status(200).send(result);
        }).catch(err => {
            return res.status(500).send({error: err.code});
        });
    }catch (error) {
        return res.status(400).send({message: "Id mal formado", error: error});
    }
}

export default{
  handleInsertActorRequest,
  handleGetActoresRequest,
  handleGetActorByIdRequest,
  handleGetActoresByPeliculaRequest
}