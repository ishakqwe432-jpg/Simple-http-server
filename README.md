# Mini Node API Server

A simple backend API server built using raw Node.js and the built-in HTTP module.

## Features

- Route handling
- GET and POST methods
- JSON responses
- Status codes
- Request logging
- Response timing



## Data Handling

This project uses separate JavaScript data modules to simulate backend data storage.

The goal was to practice:

- Backend project structure
- Data separation
- Route handling
- Modular architecture
---

## Project Structure

```bash
mini-node-api-server/
│
├── server.js
├── routes/
│   ├── users.js
│   └── products.js
│
├── data/
│   ├── users.js
│   └── products.js
│
├── utils/
│   └── logger.js
│
└── README.md
```

---

## Routes

### GET /

Returns home response.

### GET /users

Returns list of users.

### POST /users

Creates a fake user response.

### GET /products

Returns products list.

---

## Run the Project

```bash
node server.js
```

Server runs on:

```bash
http://localhost:3001
```

---
#da

## Test Routes

### Home Route

```bash
curl http://localhost:3001
```

### Users Route

```bash
curl http://localhost:3001/users
```

### Create User

```bash
curl -X POST http://localhost:3001/users
```

### Products Route

```bash
curl http://localhost:3001/products
```

---

## Technologies Used

- Node.js
- HTTP module
- JavaScript
