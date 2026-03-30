# 🍽️ Restaurant Menu Management API

A robust, lightweight RESTful API built with **Next.js** and **MongoDB** for managing restaurant menus. This project demonstrates how to handle CRUD (Create, Read, Update, Delete) operations using Next.js API Routes and Mongoose.

## 🚀 Features

* **Create**: Add new dishes to the menu with price, category, and descriptions.
* **Read**: Retrieve the entire menu or fetch specific item details by ID.
* **Update**: Modify existing menu entries (e.g., price changes or availability).
* **Delete**: Remove items from the database.
* **Database Integration**: Persistent storage using MongoDB Atlas or local MongoDB.
* **Environment Safety**: Secure configuration using `.env` files.

---

## 🛠️ Tech Stack

* **Framework:** [Next.js 14/15](https://nextjs.org/) (App Router or Pages Router)
* **Database:** [MongoDB](https://www.mongodb.com/)
* **ODM:** [Mongoose](https://mongoosejs.com/)
* **Language:** JavaScript / TypeScript

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
* [Node.js](https://nodejs.org/) (v18.x or later)
* A MongoDB Atlas account or a local MongoDB instance.

---

## ⚙️ Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/restaurant-menu-api.git
cd restaurant-menu-api
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Environment Configuration
Create a `.env.local` file in the root directory and add your MongoDB connection string:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/restaurant_db?retryWrites=true&w=majority
```

### 4. Run the Development Server
```bash
npm run dev
```
The API will be available at `http://localhost:3000`.

---

## 🛣️ API Endpoints

### Menu Schema
Items are expected to follow this structure:
```json
{
  "name": "Truffle Pasta",
  "description": "Creamy mushroom sauce with black truffle oil",
  "price": 18.50,
  "category": "Main Course",
  "available": true
}
```

### Endpoints Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/api/menu` | Fetch all menu items |
| **POST** | `/api/menu` | Create a new menu item |
| **GET** | `/api/menu/[id]` | Get a single item by ID |
| **PUT** | `/api/menu/[id]` | Update an existing item |
| **DELETE** | `/api/menu/[id]` | Delete an item |

### API docs
You can see th API documentation on /api-docs

#### Example Request: Create Item
**POST** `/api/menu`
```json
{
  "name": "Margherita Pizza",
  "price": 12.99,
  "category": "Pizza"
}
```

---

## 📂 Project Structure

```text
├── models/
│   └── Menu.js          # Mongoose Schema definition
├── lib/
│   └── mongodb.js       # Database connection utility
├── app/
│   └── api/
│       └── menu/
│           ├── route.js # GET & POST handlers
│           └── [id]/
│               └── route.js # GET, PUT, & DELETE handlers
├── .env.local           # Environment variables (gitignored)
└── package.json
```

---

## 🔒 Security Notes

* **CORS:** By default, Next.js API routes are same-origin. If you plan to call this from a different domain, you must configure CORS headers.
* **Validation:** Ensure you add input validation (e.g., using Zod or Joi) to prevent malicious data from entering your database.

## 📄 License
This project is licensed under the MIT License.