import { MongoClient, ServerApiVersion } from "mongodb";

const uri =
  "mongodb+srv://vivimardones:iplacex2025@eva-u3-express.ycefyqj.mongodb.net/?retryWrites=true&w=majority&appName=eva-u3-express";
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});
export default client;
