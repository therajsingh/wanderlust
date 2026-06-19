# 🌍 WanderLust

A full-stack travel listing and booking web application inspired by Airbnb. WanderLust enables users to discover, create, manage, and review travel accommodations with secure authentication and an intuitive user interface.

---

## ✨ Features

- 🔐 User Authentication & Authorization
- 🏡 Create, Read, Update & Delete (CRUD) Listings
- ⭐ Add and Delete Reviews
- 📷 Image Upload using Cloudinary
- 🗺️ Location-based Listings
- 💬 Flash Messages for Better User Experience
- 🛡️ Server-side Validation with Joi
- 🔒 Secure Sessions using Passport.js
- 📱 Fully Responsive Design

---

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- Bootstrap
- EJS
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication
- Passport.js
- Passport Local
- Express Session

### Image Storage
- Cloudinary
- Multer

### Other Packages
- Joi
- Connect Flash
- Method Override
- Dotenv
- EJS-Mate

---

## 📁 Folder Structure

```text
WanderLust/
│
├── controllers/
├── models/
├── routes/
├── views/
├── public/
├── utils/
├── init/
├── app.js
├── middleware.js
├── schema.js
├── cloudConfig.js
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/WanderLust.git
cd WanderLust
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory.

```env
ATLASDB_URL=your_mongodb_connection_string

SECRET=your_session_secret

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

### 4. Start the Server

```bash
node app.js
```

or

```bash
nodemon app.js
```

Visit:

```
http://localhost:8080
```

---

## 📸 Application Features

- Browse travel destinations
- Register and Login securely
- Add new listings
- Upload listing images
- Edit/Delete your own listings
- Post reviews and ratings
- Delete your own reviews
- Responsive design for all devices

---

## 📦 Major Dependencies

```json
{
  "express": "^4.x",
  "mongoose": "^8.x",
  "passport": "^0.7.x",
  "passport-local": "^1.x",
  "express-session": "^1.x",
  "cloudinary": "^2.x",
  "multer": "^1.x",
  "joi": "^17.x",
  "connect-flash": "^0.1.x",
  "method-override": "^3.x",
  "dotenv": "^16.x",
  "ejs": "^3.x"
}
```

---

## 🎯 Future Enhancements

- ❤️ Wishlist Feature
- 💳 Payment Gateway
- 📍 Google Maps Integration
- 🔍 Advanced Search & Filters
- 👤 User Profiles
- 📧 Email Verification
- 🔐 Forgot Password
- 📅 Booking System
- 📈 Admin Dashboard

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create your feature branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push to your branch

```bash
git push origin feature-name
```

5. Open a Pull Request

---

## 📄 License

This project is intended for educational and learning purposes.

---

## 👨‍💻 Author

**Raj Singh**

- MCA, Banaras Hindu University
- MERN Stack Developer
- Java Developer

---

## ⭐ Support

If you found this project helpful, please consider giving it a **⭐ Star** on GitHub. It motivates further development and improvements.

Happy Coding! 🚀
