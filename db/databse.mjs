import MongoDB from "mongodb"
import { config } from "../config.mjs"

let db

// DB 연결하는 함수
export async function connectDB() {
    return MongoDB.MongoClient.connect(config.db.host).then((client) => {
        db = client.db("Xdb")
    })
}