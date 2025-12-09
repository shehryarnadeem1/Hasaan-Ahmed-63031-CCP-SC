# Animated Analytics Dashboard

A production-ready full-stack analytics dashboard with smooth animations, interactive charts, and secure authentication.

## 🚀 Tech Stack

### Frontend
- **React 18** with Vite
- **Framer Motion** for animations
- **Recharts** for data visualization
- **Tailwind CSS** for styling
- **Axios** for API calls
- **React Router DOM** for routing
- **Context API** for state management

### Backend
- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Security** with JWT authentication
- **Spring Data JPA** / Hibernate
- **PostgreSQL** / MySQL database
- **Maven** for dependency management

## 📁 Project Structure

```
.
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── AnimatedCard.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Analytics.jsx
│   │   │   ├── Reports.jsx
│   │   │   ├── Settings.jsx
│   │   │   └── Login.jsx
│   │   ├── context/
│   │   │   └── ThemeContext.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── animations/
│   │   │   └── motionVariants.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── backend/
    ├── src/main/java/com/dashboard/
    │   ├── controller/
    │   │   ├── AuthController.java
    │   │   └── AnalyticsController.java
    │   ├── service/
    │   │   ├── UserService.java
    │   │   └── AnalyticsService.java
    │   ├── repository/
    │   │   ├── UserRepository.java
    │   │   └── AnalyticsDataRepository.java
    │   ├── model/
    │   │   ├── User.java
    │   │   └── AnalyticsData.java
    │   ├── security/
    │   │   ├── JwtUtil.java
    │   │   ├── JwtAuthenticationFilter.java
    │   │   └── CustomUserDetailsService.java
    │   ├── config/
    │   │   └── SecurityConfig.java
    │   └── DashboardApplication.java
    ├── src/main/resources/
    │   └── application.properties
    └── pom.xml
```

## 🛠️ Setup Instructions

### Prerequisites

- **Node.js** (v18 or higher)
- **Java 17** or higher
- **Maven** 3.6+
- **PostgreSQL** 12+ (or MySQL 8+)
- **Git**

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Configure Database:**
   
   Edit `src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/analytics_db
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

3. **Create Database:**
   ```sql
   CREATE DATABASE analytics_db;
   ```

4. **Update JWT Secret:**
   
   In `application.properties`, change the JWT secret:
   ```properties
   jwt.secret=your-very-long-secret-key-minimum-256-bits-for-production
   ```

5. **Build and Run:**
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

   The backend will start on `http://localhost:8080`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Start Development Server:**
   ```bash
   npm run dev
   ```

   The frontend will start on `http://localhost:3000`

## 🔐 API Endpoints

### Authentication

- **POST** `/api/auth/login`
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```

- **POST** `/api/auth/register`
  ```json
  {
    "name": "John Doe",
    "email": "user@example.com",
    "password": "password123"
  }
  ```

### Analytics (Requires Authentication)

- **GET** `/api/analytics/overview`
  - Returns: `{ totalRevenue, activeUsers, growthRate, activity }`

- **GET** `/api/analytics/charts`
  - Returns: `{ lineChart, barChart, pieChart }`

## 🎨 Features

### Frontend Features
- ✅ Animated sidebar with slide transitions
- ✅ Route page transitions
- ✅ Dark/Light mode with smooth theme switching
- ✅ Interactive charts (Line, Bar, Pie)
- ✅ Responsive design
- ✅ Loading states and error handling
- ✅ JWT-based authentication
- ✅ Protected routes

### Backend Features
- ✅ JWT authentication
- ✅ Password encryption (BCrypt)
- ✅ CORS configuration
- ✅ RESTful API design
- ✅ Database integration
- ✅ Security best practices

## 🎭 Animations

The dashboard includes smooth animations powered by Framer Motion:

- **Page Transitions**: Fade and slide animations between routes
- **Sidebar**: Slide in/out animation
- **Cards**: Fade in with stagger effect
- **Charts**: Scale and fade animations on load
- **Theme Switch**: Opacity transition
- **Hover Effects**: Micro-interactions on interactive elements

## 🔒 Security

- JWT tokens for authentication
- Password hashing with BCrypt
- CORS enabled for frontend origin
- Protected API endpoints
- Secure session management (stateless)

## 📝 Sample API Responses

### Login Response
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "message": "Login successful"
}
```

### Overview Response
```json
{
  "totalRevenue": "$125000.00",
  "activeUsers": 1250,
  "growthRate": "12.5%",
  "activity": 450
}
```

### Charts Response
```json
{
  "lineChart": [
    { "name": "Jan", "value": 4000 },
    { "name": "Feb", "value": 3000 }
  ],
  "barChart": [
    { "name": "Product A", "value": 4000 }
  ],
  "pieChart": [
    { "name": "Category A", "value": 400 }
  ]
}
```

## 🚀 Deployment

### Frontend
```bash
cd frontend
npm run build
# Deploy the 'dist' folder to your hosting service
```

### Backend
```bash
cd backend
mvn clean package
# Run the JAR file: java -jar target/analytics-dashboard-1.0.0.jar
```

## 🐛 Troubleshooting

### Backend Issues

1. **Database Connection Error:**
   - Verify PostgreSQL/MySQL is running
   - Check database credentials in `application.properties`
   - Ensure database exists

2. **Port Already in Use:**
   - Change `server.port` in `application.properties`
   - Or stop the process using port 8080

3. **JWT Errors:**
   - Ensure JWT secret is at least 256 bits
   - Check token expiration settings

### Frontend Issues

1. **API Connection Error:**
   - Verify backend is running on port 8080
   - Check proxy configuration in `vite.config.js`
   - Verify CORS settings in backend

2. **Build Errors:**
   - Delete `node_modules` and `package-lock.json`
   - Run `npm install` again
   - Check Node.js version (should be 18+)

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [Framer Motion](https://www.framer.com/motion/)
- [Recharts](https://recharts.org/)
- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [JWT.io](https://jwt.io/)

## 📄 License

This project is open source and available under the MIT License.

## 👥 Contributing

Contributions, issues, and feature requests are welcome!

## ✨ Future Enhancements

- [ ] Real-time data updates with WebSocket
- [ ] Advanced filtering and search
- [ ] Export reports to PDF/Excel
- [ ] User role management
- [ ] Email notifications
- [ ] Docker containerization
- [ ] CI/CD pipeline setup

---

**Built with ❤️ using React and Spring Boot**

