import express from 'express';
import peliculaController from './pelicula/peliculaController.js';
import actorController from "./actor/actorController.js";

const peliculaRoutes = express.Router();
const actorRoutes = express.Router();

peliculaRoutes.post('/pelicula', peliculaController.handleInsertPeliculaRequest);
peliculaRoutes.get('/peliculas', peliculaController.handleGetPeliculasRequest);
peliculaRoutes.get('/pelicula/:id', peliculaController.handleGetPeliculaByIdRequest);
peliculaRoutes.put('/pelicula/:id', peliculaController.handleUpdatePeliculaByIdRequest);
peliculaRoutes.delete('/pelicula/:id', peliculaController.handleDeletePeliculaByIdRequest);

actorRoutes.post('/actor', actorController.handleInsertActorRequest);
actorRoutes.get('/actores', actorController.handleGetActoresRequest);
actorRoutes.get('/actor/:id', actorController.handleGetActorByIdRequest);
actorRoutes.get('/actor/pelicula/:pelicula', actorController.handleGetActoresByPeliculaRequest);

export default{ peliculaRoutes, actorRoutes };