# Smart Home Hardware CRUD API

A RESTful Product CRUID API built with **Node.js** and **Express.js** using in-memory storage, designed for managing a smart home hardware catalog (switches, sensors, hubs, and motors).
## Features
- Create a new poduct (`POST /api/products`)
- Get all products (`GET /api/products`) with optional `?category=` and `?search=` query filters
- Get a single product by ID (`GET /api/products/:id`)
- Update a product by ID (`PUT /api/products/:id`)
- Delete a product by ID(`DELETE /api/products/:id`)
- Input validation with appropriate HTTP status codes (`200`, `201`, `400`, `404`)

## Tech Stack
- Node.js
- Express.js
- In-memory JavaScript array storage (`data/products.js`)

## How to Run Locally
1. Install dependencies:
   ```bash
   npm install
