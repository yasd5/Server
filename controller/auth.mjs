import express from "express"
import * as authRepository from "../data/auth.mjs"
import * as bcrypt from "bcrypt"
import { config } from "../config.mjs"
import jwt from "jsonwebtoken"

// 회원가입 기능
export async function signup(req, res) {
    const { userid, password, name, email } = req.body
    // 중복 아이디 (회원 중복) 체크
    const found = await authRepository.findByUserId(userid)
    if (found) { // 중복이라면
        return res.status(409).json({ message: `${userid}이(가) 이미 있습니다.` })
    }
    const hashed = bcrypt.hashSync(password, config.bcrypt.saltRounds)

    // 회원가입
    const user = await authRepository.createUser({
        userid, password: hashed, name, email
    })
    const token = await createJwtToken(user.id)
    console.log(token)
    res.status(201).json({ token, user })

    res.status(201).json({ user })
}

// 로그인 기능
export async function login(req, res) {

}

// 로그인 유지 체크 기능
export async function me(req, res) {

}

async function createJwtToken(id) {
    return jwt.sign({ id }, config.jwt.secretKey, {
        expiresIn: config.jwt.expiresInSec
    })
}