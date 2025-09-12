import { MongoClient, ServerApiVersion } from "mongodb";

const uri =
  "mongodb+srv://vivimardones:@cluster0.8zv4m.mongodb.net/?retryWrites=true&w=majority";
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});
export default client;
