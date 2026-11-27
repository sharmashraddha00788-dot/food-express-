# Antigravity ko ye prompt copy-paste kar dena

Project: FoodExpress (React + Vite frontend, Node/Express backend, **MySQL** database).
IMPORTANT: Is project mei database MySQL hai, MongoDB nahi. Schema, triggers, views, transactions sab MySQL ke liye bane hain (database/schema.sql, seed.sql). Isko MongoDB mei convert MAT karna.

Tasks:
1. Backend setup: `cd backend && npm install`, `.env.example` se `.env` banao. DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME mei meri MySQL details daalo (main dungi), JWT_SECRET ek strong random string rakho.
2. Database: meri hosted MySQL mei `database/schema.sql` phir `database/seed.sql` run karo (agar hosted DB mei CREATE DATABASE / USE ki permission nahi hai to wo lines hata ke apne given database name pe chalao). Triggers aur views sahi bane ya nahi check karo.
3. Test: `node backend/test-runner.js` chalao aur jo fail ho use fix karo. Postman ki zaroorat nahi hai, ye script hi API test kar deti hai. Baad mei sirf `/api/health`, login (admin@foodexpress.com / Password123!), restaurants list, order place karke dekho.
4. Frontend: `cd frontend && npm install && npm run dev`. Check karo ki UI sahi dikh raha hai aur API calls chal rahi hain.
5. Deploy:
   - Backend ko Render ya Railway pe deploy karo. Env variables dashboard mei daalo. CLIENT_URL = frontend ka deployed URL.
   - Frontend ko Vercel pe deploy karo (vercel.json already hai). Env variable `VITE_API_URL` = backend URL + `/api`.
   - Dono deploy hone ke baad CORS aur login end-to-end test karo.
6. UI ko mat bigaadna. Logic aur API contract same rakhna.

Mai MySQL connection details (host, port, user, password, db name) alag se de dungi.
