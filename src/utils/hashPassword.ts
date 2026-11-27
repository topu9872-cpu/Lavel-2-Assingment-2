import bcrypt from 'bcryptjs'
export const hashPassword=async(password:any)=>{
    return await bcrypt.hash(password,10)
}


export const comparePassword=async(plainPassword:string, hashPassword:string)=>{
    return await bcrypt.compare(plainPassword, hashPassword)
}