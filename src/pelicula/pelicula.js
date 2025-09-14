import { BSONType, ObjectId } from "mongodb";

export const Pelicula = {
  _id: ObjectId,
  nombre: BSONType.String,
  generos: BSONType.Array,
  anioEstreno: BSONType.Int
};