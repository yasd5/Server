import MongoDB from "mongodb"
import { config } from "../config.mjs"

let db

// DB 연결하는 함수
export async function connectDB() {
    return MongoDB.MongoClient.connect(config.db.host).then((client) => {
        db = client.db("Xdb")
    })
}

// users 컬렉션 객체 반환
export function getUsers() {
    return db.collection("users")
}

// posts 컬렉션 객체 반환
export function getPosts() {
    return db.collection("posts")
}