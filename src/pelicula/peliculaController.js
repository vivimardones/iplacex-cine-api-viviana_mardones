import { ObjectId } from "mongodb";
import client from "../common/db.js";
import { Pelicula } from "./pelicula.js";

export const peliculaCollection = client.db('cine-db').collection('peliculas');

async function handleInsertPeliculaRequest(req, res) {
    let data = req.body;
    let pelicula = Pelicula;
    pelicula.nombre = data.nombre;
    pelicula.generos = data.generos;
    pelicula.anioEstreno = data.anioEstreno;

    await peliculaCollection.insertOne(pelicula).then(result => {
        if (result === null) {
            return res.status(400).send({message: "No se pudo insertar la pelicula"});
        }
        res.status(201).send({message: "Pelicula insertada", id: result.insertedId});
    }).catch(err => {
        res.status(500).send({message: "Error al insertar la pelicula", error: err});
    });
}
async function handleGetPeliculasRequest(req, res) {
    await peliculaCollection.find({}).toArray().then(result => {
        return res.status(200).send(result);
    }).catch(err => {
        return res.status(500).send({message: "Error al obtener las peliculas", error: err});
    });
}

async function handleGetPeliculaByIdRequest(req, res) {
    let id = req.params.id;
    try {
        let oid = ObjectId.createFromHexString(id);
        await peliculaCollection.findOne({_id: oid}).then(result => {
            if (result === null) {
                return res.status(404).send({message: "Pelicula no encontrada"});
            }
            return res.status(200).send(result);
        }).catch(err => {
            return res.status(500).send({error: err.code});
        });
    }catch (error) {
        return res.status(400).send({message: "Id mal formado", error: error});
    }
}

async function handleUpdatePeliculaByIdRequest(req, res) {
    let id = req.params.id;
    let data = req.body;
    try {
        let oid = ObjectId.createFromHexString(id);
        let pelicula = Pelicula;
        pelicula.nombre = data.nombre;
        pelicula.generos = data.generos;
        pelicula.anioEstreno = data.anioEstreno;
        await peliculaCollection.updateOne({_id: oid}, {$set: pelicula}).then(result => {
            if (result.matchedCount === 0) {
                return res.status(404).send({message: "Pelicula no encontrada"});
            }
            return res.status(200).send({message: "Pelicula actualizada"});
        }).catch(err => {
            return res.status(500).send({error: err.code});
        }
        );
    }catch (error) {
        return res.status(400).send({message: "Id mal formado", error: error});
    }
}

async function handleDeletePeliculaByIdRequest(req, res) {
    let id = req.params.id;
    try {
        let oid = ObjectId.createFromHexString(id); 
        await peliculaCollection.deleteOne({_id: oid}).then(result => {
            if (result.deletedCount === 0) {
                return res.status(404).send({message: "Pelicula no encontrada"});
            }
            return res.status(200).send({message: "Pelicula eliminada"});
        }).catch(err => {
            return res.status(500).send({error: err.code});
        });
    }catch (error) {
        return res.status(400).send({message: "Id mal formado", error: error});
    }
}

export default {
    handleInsertPeliculaRequest,
    handleGetPeliculasRequest,
    handleGetPeliculaByIdRequest,
    handleUpdatePeliculaByIdRequest,
    handleDeletePeliculaByIdRequest
};