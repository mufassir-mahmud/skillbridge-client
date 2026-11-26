"use server"

import { serverMutation } from "../core/server"

export const createProject = async (newProject) =>{
    return serverMutation("/api/projects", newProject)
}
// export const createProject = async (newProject) =>{
//     const res = await fetch(`${baseURL}/api/projects`, {
//         method: 'POST',
//         headers: {
//             'Content-type' : 'application/json',
//         },
//         body: JSON.stringify(newProject)
//     })

//     return res.json()
// }