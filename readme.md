# Ingredient Management App 🧪🍅

This is a **full-stack MERN** (MongoDB, Express, React, Node.js) application for managing ingredients. Users can **view**, **add**, and **inspect** ingredients, complete with image uploads.

---

## 🗂 Project Structure

### Backend (`/backend`)

```
backend/
│
├── models/
│   └── Ingredient.js             # Mongoose schema for Ingredient
│
├── routes/
│   └── ingredientRoutes.js       # API routes for ingredient operations
│
├── controllers/
│   └── ingredientController.js   # Controller logic for ingredients
│
├── config/
│   └── db.js                     # MongoDB connection
│
├── .env                          # Environment variables (Mongo URI)
├── server.js                     # Express app entry point
├── seed.js                       # Seeding script to populate demo data
└── package.json
```

### Frontend (`/frontend`)

```
frontend/
├── public/
│   └── images/                   # Uploaded icons/images
│
├── src/
│   ├── pages/
│   │   ├── AddIngredient.jsx
│   │   ├── Ingredients.jsx
│   │   ├── RedirectToIngredients.jsx
│   │   └── ViewIngredient.jsx
│   │
│   ├── components/
│   │   ├── Input.jsx
│   │   ├── Select.jsx
│   │   ├── InputBox.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Navbar.jsx
│   │   ├── UploadBox.jsx
│   │   ├── IconUpload.jsx
│   │   └── Button.jsx
│   │
│   └── App.jsx                   # React router and route structure
```

---

## 🛠️ Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd your-repo-folder
```

---

## 🔧 Backend Setup

### Install Dependencies

```bash
cd backend
npm install
```

### Set Environment Variables

Create a `.env` file in the `backend/` folder:

```env
MONGO_URI=mongodb://localhost:27017/ingredients-app
PORT=5000
```

### Seed Database (Add Example Ingredients)

```bash
node seed.js
```

### Start Backend Server

```bash
npm run dev
```

Your backend should now be running on `http://localhost:5000`

---

## 🎨 Frontend Setup

### Install Dependencies

```bash
cd frontend
npm install
```

### Start React Frontend

```bash
npm run dev
```

Your frontend should now be running on `http://localhost:5173`

---

## 🚀 Features

- View all ingredients with icons
- Add new ingredients (icon + name)
- View detailed information about each ingredient
- Seed database with default ingredients
- Styled with Tailwind CSS and componentized

---

## 📦 Tech Stack

- **Frontend**: React, Tailwind CSS, React Router
- **Backend**: Express, MongoDB, Mongoose
- **Other**: Node.js, dotenv

---

## 👨‍💻 Author

Made with ❤️ by Chaman Chaudhary

---

## 📜 License

This project is licensed under the MIT License.
