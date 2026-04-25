# Blogify 🚀

A full-stack blog application built using Node.js, Express.js, MongoDB, and EJS.
It allows users to create, read, and manage blogs with authentication and image upload support.

---

## ✨ Features

* 🔐 User Authentication (Signup/Login)
* 📝 Create, Edit, Delete Blogs
* 📸 Image Upload for Blogs
* 🧑‍💻 Role-based access (if implemented)
* 🌐 Server-side rendering using EJS
* ⚡ Clean and simple UI

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Mongoose)
* **Frontend:** EJS, CSS
* **Authentication:** JWT / Cookies (based on your implementation)

---

## 📁 Project Structure

blogify/
│── models/        # Mongoose schemas
│── routes/        # Express routes
│── services/      # Business logic / auth
│── middlewares/   # Custom middlewares
│── public/        # Static files (images, css)
│── views/         # EJS templates
│── .env           # Environment variables
│── index.js       # Entry point

---

## ⚙️ Setup Instructions

1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/blogify.git
cd blogify
```

2. Install dependencies

```bash
npm install
```

3. Create a `.env` file in root directory and add:

```env
MONGO_URL=your_mongodb_connection_string
PORT=8000
```

4. Run the server

```bash
node index.js
```

5. Open in browser:

```bash
http://localhost:8000
```

---

## 📌 Important Notes

* Make sure MongoDB is running locally or use MongoDB Atlas
* `.env` file is not included for security reasons
* Add your own database URL before running

---

## 🚀 Future Improvements

* 💬 Comments system
* ❤️ Like/Save blogs
* 🔍 Search & filter
* 🌐 Deployment (Render / Railway)

---

## 👨‍💻 Author

**Gurbaj Singh**
B.Tech NIT Kurukshetra

---

## ⭐ If you like this project

Give it a star ⭐ on GitHub and feel free to contribute!
