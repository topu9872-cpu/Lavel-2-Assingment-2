import { pool } from "./db";

const create_db = `
CREATE TABLE IF NOT EXISTS users(
id SERIAL PRIMARY KEY,
name VARCHAR(100) NOT NULL,
email VARCHAR(100) UNIQUE NOT NULL,
password VARCHAR(300) NOT NULL,
 role VARCHAR(50) NOT NULL DEFAULT 'attendee'
        CHECK (role IN ('attendee', 'organizer')),
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS events(
id SERIAL PRIMARY KEY,
title VARCHAR(250) NOT NULL,
description VARCHAR(1000) NOT NULL,
category  VARCHAR(100) NOT NULL,
date TIMESTAMP NOT NULL,
location  VARCHAR(100) NOT NULL,
total_seats  INTEGER NOT NULL,
available_seats INTEGER NOT NULL,
price NUMERIC(10,2) NOT NULL,
organizer_id INTEGER NOT NULL REFERENCES users(id),
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS bookings(
id SERIAL PRIMARY KEY,
event_id INTEGER NOT NULL REFERENCES events(id) ON DELETE RESTRICT,
attendee_id INTEGER NOT NULL,
tickets_booked INTEGER NOT NULL CHECK (tickets_booked>0),
total_price NUMERIC(10,2) NOT NULL CHECK (total_price>=0),
status VARCHAR(10) NOT NULL DEFAULT 'confirmed' CHECK (status IN ('cancelled','confirmed')),
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
)
`;

export const initDB = async () => {
  try {
    await pool.query(create_db);
    console.log("data base created successfully!");
  } catch (error) {
    console.error(error);
  }
};
