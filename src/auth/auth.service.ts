import { pool } from "../config/db";
import type { User } from "../types/User";
import { hashPassword } from "../utils/hashPassword";

export const userService=async(body:User)=>{
      const { name, email, password, role } =body;
    const hashedPassword =await hashPassword(password);

    const result = await pool.query(
      `
        INSERT INTO users(
       name, email, password, role
        ) VALUES($1,$2,$3,$4)
        `,
      [name, email, hashedPassword, role],
    );
    return result
}