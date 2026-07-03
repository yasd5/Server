import * as postRepository from "../data/posts.mjs"

// 포스트를 작성하는 함수
export async function createPost(req, res) {
    const { text } = req.body
    const post = await postRepository.create(text, req.id)
    res.status(201).json(post)
}

// 모든 포스트를 가져오는 함수
export async function getPosts(req, res) {
    const userid = req.query.userid
    const data = await (userid ? postRepository.getAllByUserid(userid) : postRepository.getAll())
    res.status(200).json(data)
}

// 글 번호(id)로 포스트 가져오는 함수
export async function getPostOne(req, res) {
    const id = req.params.id
    const post = await postRepository.getByPostId(id)
    if (!post)
        return res.status(404).json({ message: `${id}의 포스트가 없습니다.` })
    res.status(200).json(post)
}

// 포스트 수정하는 함수
export async function updatePost(req, res) {
    const id = req.params.id
    const text = req.body.text
    const post = await postRepository.getByPostId(id)
    if (!post) // 포스트 없으면
        return res.status(404).json({ message: `${id}의 포스트가 없습니다.` })
    if (post.idx !== req.id) // 본인이 아니면
        return res.sendStatus(403)

    const updated = await postRepository.update(id, text)
    res.status(200).json(updated)
}

// 포스트 삭제하는 함수
export async function deletePost(req, res) {
    const id = req.params.id
    const post = await postRepository.getByPostId(id)
    if (!post) // 포스트가 없다면
        return res.status(404).json({ message: `${id}의 포스트가 없습니다.` })
    if (post.idx !== req.id) // 글 쓴 사람이랑 지우는 사람이 다르면
        return res.sendStatus(403)

    await postRepository.remove(id)
    res.sendStatus(204) // no content
}