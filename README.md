# Production Control

Simple API to manage products and raw materials stock.

## Technologies
- Node.js
- Express
- Sequelize
- SQLite

## Run project

Install dependencies:
npm install

Start server:
npx nodemon server.js

Server:
http://localhost:3000


## Routes

**Products**
- `POST /products` → create product
- `GET /products` → list all products
- `GET /products/:id` → get product by id
- `PUT /products/:id` → update product
- `DELETE /products/:id` → delete product

**Raw Materials**
- `POST /raw-material` → create raw material
- `GET /raw-material` → list all raw materials
- `GET /raw-material/:id` → get raw material by id
- `PUT /raw-material/:id` → update raw material
- `DELETE /raw-material/:id` → delete raw material

**Production**
- `POST /production` → link product & raw material with quantity
