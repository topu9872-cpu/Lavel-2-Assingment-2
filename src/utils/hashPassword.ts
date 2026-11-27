import bcrypt from 'bcryptjs'
export const hashPassword=async(password:any)=>{
    return await bcrypt.hash(password,10)
}