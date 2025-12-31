import jwt from 'jsonwebtoken';
const secret="#ironman@888"
export const createTokenForUser=(user)=>{
    const payload={
        _id:user.id,
        email:user.email,
        profileImageUrl:user.profileImageUrl,
        role:user.role
    }
    const token=jwt.sign(payload,secret)
    return token;
}

export const validToken=(token)=>{
    const payload=jwt.verify(token,secret)
    return payload;
}