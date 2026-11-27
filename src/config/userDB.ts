import { pool } from "./db"

const create_user=`
CREATE TABLE IF NOT EXISTS users(
id SERIAL PRIMARY KEY,
name VARCHAR(100) NOT NULL,
email VARCHAR(100) UNIQUE NOT NULL,
password VARCHAR(300) NOT NULL,
 role VARCHAR(50) NOT NULL DEFAULT 'attendee'
        CHECK (role IN ('attendee', 'organizer')),
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
)

`


export const initDB=async()=>{
try {
    await pool.query(create_user)
    console.log('data base created successfully!')
    
} catch (error) {
    console.error(error)
}
}
