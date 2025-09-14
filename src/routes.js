import express from 'express';
import peliculaController from './controllers/peliculaController.js';

const peliculaRoutes = express.Router();

peliculaRoutes.post('/pelicula', peliculaController.handleCreatePeliculaRequest);
peliculaRoutes.get('/peliculas', peliculaController.handleGetPeliculasRequest);
peliculaRoutes.get('/pelicula/:id', peliculaController.handleGetPeliculaByIdRequest);
peliculaRoutes.put('/pelicula/:id', peliculaController.handleUpdatePeliculaByIdRequest);
peliculaRoutes.delete('/pelicula/:id', peliculaController.handleDeletePeliculaByIdRequest);

export default peliculaRoutes;