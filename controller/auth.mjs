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
    const { userid, password } = req.body
    const user = await authRepository.findByUserId(userid)

    // if(!user) 
    //     return res.status(401).json({ message: "아이디 또는 비밀번호 확인" })
    // const isValidPassword = await bcrypt.compare(password, user.password)
    // if(!isValidPassword){
    //         return res.status(401).json({ message: "아이디 또는 비밀번호 확인"})
    // }
    // const token = await createJwtToken(user.id)
    // res.status(200).json({ token, user })

    if (user) { // 아이디가 있으면 
        // 비밀번호 일치 확인
        const isValidPassword = await bcrypt.compare(password, user.password)
        if (!isValidPassword) { // 비밀번호가 틀리면 
            return res.status(401).json({ message: "아이디 또는 비밀번호 확인" })
        }
        // 비밀번호가 일치하면
        const token = await createJwtToken(user.id)
        res.status(200).json({ token, user })
    }
    else { // 아이디가 없으면
        return res.status(401).json({ message: "아이디 또는 비밀번호 확인" })
    }
}

// 로그인 유지 기능
export async function me(req, res) {
    const user = await authRepository.findById(req.id)
    if (!user)
        return res.status(404).json({ message: "일치하는 사용자가 없습니다." })
    res.status(200).json({ token: req.token, userid: user.userid })
}

async function createJwtToken(id) {
    return jwt.sign({ id }, config.jwt.secretKey, {
        expiresIn: config.jwt.expiresInSec
    })
}