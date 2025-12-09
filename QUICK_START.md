# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Database Setup

**PostgreSQL:**
```bash
# Create database
createdb analytics_db

# Or using psql
psql -U postgres
CREATE DATABASE analytics_db;
\q
```

**MySQL (Alternative):**
```sql
CREATE DATABASE analytics_db;
```

### Step 2: Backend Setup

```bash
cd backend

# Update application.properties with your database credentials
# Then run:
mvn clean install
mvn spring-boot:run
```

Backend will start on `http://localhost:8080`

### Step 3: Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will start on `http://localhost:3000`

### Step 4: Test the Application

1. Open `http://localhost:3000`
2. Click "Sign Up" to create an account
3. Login with your credentials
4. Explore the dashboard!

## 🔑 Default Test Credentials

After registration, you can use:
- Email: `admin@example.com`
- Password: `password123`

## ⚠️ Important Notes

1. **JWT Secret**: Change the JWT secret in `backend/src/main/resources/application.properties` before production
2. **Database**: Make sure PostgreSQL/MySQL is running before starting the backend
3. **Ports**: Ensure ports 3000 (frontend) and 8080 (backend) are available

## 🐛 Common Issues

**Backend won't start:**
- Check database is running
- Verify database credentials
- Check port 8080 is available

**Frontend can't connect to API:**
- Ensure backend is running
- Check CORS settings
- Verify proxy in `vite.config.js`

**Build errors:**
- Delete `node_modules` and reinstall
- Check Node.js version (18+)
- Verify Java 17+ is installed

---

For detailed documentation, see [README.md](./README.md)

