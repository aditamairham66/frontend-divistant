# 🎨 **Frontend – Nuxt 3 Local Development Setup**

# ✅ How to Install and Run Nuxt Frontend Locally (Without Docker)

This guide explains how to set up and run the **Nuxt 3 frontend**.

---

## **1️⃣ Required Technologies**

### **System Requirements**

* **Git**
* **Node.js** `v22.12.0`
* **NPM**

---

## **2️⃣ Clone Frontend Repository**

```bash
git clone https://your-git-frontend-url.git
cd frontend
```

---

## **3️⃣ Install Dependencies**

```bash
npm install
```

---

## **4️⃣ Environment Configuration**

Copy environment file (if exists):

```bash
cp .env.example .env
```

Edit `.env`:

```env
NUXT_PUBLIC_APP_NAME="DIVISTANT APP"
NUXT_PUBLIC_APP_DEBUG=true
NUXT_PUBLIC_API_BASE_URL="http://localhost:3000/api"
```

Make sure it matches the backend URL.

---

## **5️⃣ Run Nuxt Development Server**

```bash
npm run dev
```

You should see:

```
Nuxt is running at:
- Local: http://localhost:3001
```

Open in browser:

👉 **[http://localhost:3001](http://localhost:3001)**

---

## **5️⃣ Sample Login Credentials**

Use the following credentials to log in via the frontend UI:

### 👤 **User**

```
Email    : admin@mail.com
Password : password123
```

---

## 🧪 Troubleshooting

### ❌ API not responding

Make sure:

* Backend server is running
* `NUXT_PUBLIC_API_BASE_URL` is correct
* Backend CORS allows frontend origin

---

### ❌ Port already in use

Change port in:

* `.env`
* or `nuxt.config.ts`

