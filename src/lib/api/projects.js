"use server"
import { serverFetch } from "../core/server";

const baseURL = process.env.NEXT_PUBLIC_BASE_URL


export const getProjects = async () =>{
    return serverFetch('/api/projects')
}

export const getProjectsById = async(jobId)=>{
    return serverFetch(`/api/projects/${jobId}`)
}
export const getClientProjects = async(clientId, status ="active")=>{
    const res = await fetch(`${baseURL}/api/projects?clientId=${clientId}&status=${status}`);
    return res.json()
}