"use server"

import { serverFetch } from "../core/server"

export const getUser = async () =>{
    return serverFetch('/api/user')
}
export const getUserById = async(userId)=>{
    return serverFetch(`/api/user/${userId}`)
}