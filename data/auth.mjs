import MongoDB from "mongodb"
import { getUsers } from "../db/databse.mjs"

const ObjectId = MongoDB.ObjectId

// 중복 체크
export async function findByUserId(userid) {
    return getUsers().find({ userid }). // 아이디를 찾으면
        next().then(mapOptionalUser) // 여기에 넣기

}

// 회원가입
export async function createUser(user) {
    return getUsers().insertOne(user)
        .then((result) => result.insertedId.toString())
}

// 유저 아이디 반환 함수
function mapOptionalUser(user) {
    return user ? { ...user, id: user._id.toString() } : user
}