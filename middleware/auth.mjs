import jwt from "jsonwebtoken"
import { config } from "../config.mjs"
import * as authRepository from "../data/auth.mjs"

const AUTH_ERROR = { message: "인증 에러" }

export const isAuth = async (req, res, next) => {
    const authHeader = req.get("Authorization")
    console.log(authHeader)

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        console.log("헤더 에러")
        return res.status(401).json(AUTH_ERROR)
    }

    // Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhNDVmNjVkMmRjNzNjOWIwNTk0ODg3OSIsImlhdCI6MTc4MzAzODAzNCwiZXhwIjoxNzgzMTI0NDM0fQ.8NUwVl-LI9CBuaGLVBFqxtC7QbBZ43mfKFvcT_cUW0U
    // 토큰 분리
    const token = authHeader.split(" ")[1]
    jwt.verify(token, config.jwt.secretKey, async (error, decoded) => {
        if (error) {
            console.log("토큰 에러")
            return res.status(401).json(AUTH_ERROR)
        }
        // console.log(decoded)
        const user = await authRepository.findById(decoded.id)
        if (!user) {
            console.log("해당 아이디가 없습니다.")
            return res.status(401).json(AUTH_ERROR)
        }
        console.log("user.id: ", user.id) // Object id
        console.log("user.userid: ", user.userid) // 실제 적은 id
        req.id = user.id
        req.token = token
        // 그 다음 미들웨어(authController.me)로 넘어감
        // 정상적으로 통과 됐을 때만 next()
        next()
    })
}