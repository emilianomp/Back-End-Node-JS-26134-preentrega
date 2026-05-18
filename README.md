# Back-End Node JS - PreEntrega

CLI application developed with Node.js to manage products using the FakeStore API.

The project allows executing commands from the terminal simulating REST API operations such as:

- GET
- POST
- DELETE

The application uses asynchronous requests with `fetch`, command processing with `process.argv`, and modern JavaScript features such as destructuring and spread operators.

---

# Technologies

- Node.js
- JavaScript ESModules
- FakeStore API
- Fetch API
- Async/Await

---

# Project Structure

```bash
Back-End-Node-JS-26134-preentrega/
│
├── index.js
├── package.json
└── README.md
```

---

# Installation

## Clone repository

```bash
git clone <repository-url>
```

---

## Enter project folder

```bash
cd Back-End-Node-JS-26134-preentrega
```

---

## Install dependencies

```bash
npm install
```

---

# package.json Configuration

```json
{
  "type": "module",
  "scripts": {
    "start": "node index.js"
  }
}
```

---

# Run Project

```bash
npm run start
```

---

# Available Commands

---

## Get All Products

Returns all products from FakeStore API.

```bash
npm run start GET products
```

---

## Get Product By ID

Returns a single product by ID.

```bash
npm run start GET products/6
```

---

## Create Product

Creates a new product.

```bash
npm run start POST products "Turbo Charger" 350000 automotive
```

---

## Delete Product

Deletes a product by ID.

```bash
npm run start DELETE products/3
```

---

# Example Console Output

## GET products

```bash
====================================
FAKE STORE PRODUCTS
====================================

ID: 1
Title: Fjallraven Backpack
Price: $109.95
Category: men's clothing
------------------------------------

ID: 2
Title: Mens Casual Premium
Price: $22.3
Category: men's clothing
------------------------------------
```

---

## GET products/6

```bash
====================================
PRODUCT DETAIL
====================================

ID: 6

Title:
Solid Gold Petite Micropave

Price:
$168

Category:
jewelery

Description:
Satisfaction Guaranteed. Return or exchange any order within 30 days.

Image:
https://fakestoreapi.com/img/product.png

Rating:
Rate: 3.9
Count: 70

====================================
```

---

# Features Implemented

- Dynamic terminal commands
- GET requests
- POST requests
- DELETE requests
- Async/Await
- Fetch API integration
- REST API logic
- Error handling
- Custom console formatting

---

# JavaScript Concepts Used

- process.argv
- async/await
- fetch
- destructuring
- spread operator
- array methods
- string methods
- switch statements
- try/catch

---

# FakeStore API

API used in this project:

:contentReference[oaicite:0]{index=0}

---

# Future Improvements

- Add PUT method
- Add PATCH method
- Add product validation
- Add modular architecture
- Save data locally using JSON
- Add environment variables
- Add colors with chalk

---

# Author

Developed as Node.js Back-End PreEntrega project.