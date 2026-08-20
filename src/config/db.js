import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

//Create Client
const client = new MongoClient(process.env.MONGODB_URI);

//DB NAME
let db;

//Connect to MB
export const connectDB = async () => {
  try {
    await client.connect();
    db = client.db(process.env.DB_NAME);
    console.log("MongoDB Connected");
  } catch (err) {
    console.log("Connection Error: ", err);
    process.exit(1);
  }
};

export const getDB = () => db;
