# Test API

Express.js va MongoDB asosida qurilgan REST API.

## Texnologiyalar

- Node.js + Express.js
- MongoDB + Mongoose
- JWT (JSON Web Token)
- Bcrypt

## O'rnatish

```bash
git clone https://github.com/NodirJuraqulov/test.git
cd test
npm install
```

`.env` fayl yarating:

```env
PORT=8080
DB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Serverni ishga tushirish:

```bash
npm run dev   # development
npm start     # production
```

## API Endpoints

### Auth

| Method | Endpoint | Himoya | Vazifa |
|--------|----------|--------|--------|
| POST | `/api/auth/register` | - | Ro'yxatdan o'tish |
| POST | `/api/auth/login` | - | Kirish |
| GET | `/api/auth/profile` | JWT | Profilni ko'rish |
| POST | `/api/auth/logout` | JWT | Chiqish |

### Products

| Method | Endpoint | Himoya | Vazifa |
|--------|----------|--------|--------|
| GET | `/api/products` | - | Barcha mahsulotlar |
| GET | `/api/products/:id` | - | Bitta mahsulot |
| POST | `/api/products` | JWT | Mahsulot yaratish |
| PUT | `/api/products/:id` | JWT | Mahsulot yangilash |
| DELETE | `/api/products/:id` | JWT | Mahsulot o'chirish |

## Foydalanish

### Register

```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "Nodir",
  "email": "nodir@example.com",
  "password": "123456"
}
```

### Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "nodir@example.com",
  "password": "123456"
}
```

### Himoyalangan so'rovlar

```http
Authorization: Bearer <token>
```
