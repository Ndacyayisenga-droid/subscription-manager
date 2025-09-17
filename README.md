# Smart Subscription Manager & Auto-Canceller

A comprehensive web application that helps users manage their recurring subscriptions by automatically detecting them from bank transactions and providing tools to track, monitor, and cancel subscriptions.

## 🚀 Features

### MVP Features
- **User Authentication**: Email/password and Google OAuth integration
- **Bank Integration**: Plaid API integration for secure bank account connection
- **Subscription Detection**: Automatic detection of recurring transactions as subscriptions
- **Smart Notifications**: Email and in-app notifications for new subscriptions and upcoming charges
- **Dashboard**: Overview of active subscriptions, monthly costs, and upcoming charges
- **Cancellation Flow**: API-based cancellation where available, manual instructions otherwise
- **Settings Management**: Customizable notification preferences

### Technical Features
- **Type-Safe**: Full TypeScript implementation across frontend and backend
- **Modern UI**: React with TailwindCSS for a beautiful, responsive interface
- **Database**: PostgreSQL with Prisma ORM for robust data management
- **Testing**: Jest unit tests with example test cases
- **Docker Support**: Complete containerization for easy deployment
- **API Documentation**: RESTful API with comprehensive error handling

## 🏗️ Architecture

```
subscription-manager/
├── backend/                 # Node.js/Express API
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── middleware/      # Auth, validation, error handling
│   │   ├── routes/          # API route definitions
│   │   ├── services/        # Business logic (Plaid, notifications)
│   │   ├── types/           # TypeScript type definitions
│   │   └── utils/           # Helper functions
│   ├── prisma/              # Database schema and migrations
│   └── tests/               # Unit tests
├── frontend/                # React TypeScript application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── contexts/        # React contexts (Auth)
│   │   ├── services/        # API service layer
│   │   ├── types/           # TypeScript type definitions
│   │   └── utils/           # Helper functions
│   └── public/              # Static assets
└── docker/                  # Docker configuration
    └── docker-compose.yml   # Multi-service setup
```

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT with bcrypt
- **Bank Integration**: Plaid API
- **Email**: SendGrid
- **Testing**: Jest with Supertest

### Frontend
- **Framework**: React 18 with TypeScript
- **Styling**: TailwindCSS
- **State Management**: React Query (TanStack Query)
- **Forms**: React Hook Form with Yup validation
- **Routing**: React Router v6
- **UI Components**: Headless UI with Heroicons
- **Notifications**: React Hot Toast

### DevOps
- **Containerization**: Docker & Docker Compose
- **Database**: PostgreSQL 15
- **Deployment Ready**: Vercel/Render compatible

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Docker and Docker Compose (optional)
- PostgreSQL (if not using Docker)

### Option 1: Docker Setup (Recommended)

1. **Clone and setup**:
   ```bash
   git clone <repository-url>
   cd subscription-manager
   ```

2. **Configure environment**:
   ```bash
   # Copy environment files
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   
   # Edit backend/.env with your API keys
   # Edit frontend/.env if needed
   ```

3. **Start with Docker**:
   ```bash
   cd docker
   docker-compose up -d
   ```

4. **Initialize database**:
   ```bash
   # Run migrations and seed data
   docker-compose exec backend npm run db:push
   docker-compose exec backend npm run db:seed
   ```

5. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - Database: localhost:5432

### Option 2: Local Development

1. **Setup Backend**:
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with your configuration
   npm run db:push
   npm run db:seed
   npm run dev
   ```

2. **Setup Frontend**:
   ```bash
   cd frontend
   npm install
   cp .env.example .env
   npm start
   ```

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/subscription_manager?schema=public"

# JWT
JWT_SECRET="your-super-secret-jwt-key-here"
JWT_EXPIRES_IN="7d"

# Plaid API
PLAID_CLIENT_ID="your-plaid-client-id"
PLAID_SECRET="your-plaid-secret"
PLAID_ENV="sandbox"

# SendGrid
SENDGRID_API_KEY="your-sendgrid-api-key"
FROM_EMAIL="noreply@yourdomain.com"

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Server
PORT=3001
NODE_ENV="development"
FRONTEND_URL="http://localhost:3000"
CORS_ORIGIN="http://localhost:3000"
```

#### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:3001/api
```

### API Keys Setup

1. **Plaid API**:
   - Sign up at [Plaid](https://plaid.com/)
   - Create a new application
   - Get your Client ID and Secret
   - Use sandbox environment for development

2. **SendGrid**:
   - Sign up at [SendGrid](https://sendgrid.com/)
   - Create an API key
   - Verify your sender email

3. **Google OAuth**:
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create OAuth 2.0 credentials
   - Add authorized redirect URIs

## 📊 Database Schema

The application uses the following main entities:

- **Users**: User accounts with authentication
- **BankAccounts**: Connected bank accounts via Plaid
- **Transactions**: Bank transaction data
- **Subscriptions**: Detected recurring subscriptions
- **Notifications**: User notifications
- **UserSettings**: User preferences

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test                 # Run all tests
npm run test:watch      # Watch mode
```

### Frontend Tests
```bash
cd frontend
npm test                # Run all tests
npm run test:watch      # Watch mode
```

## 📱 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/google` - Google OAuth
- `POST /api/auth/refresh` - Token refresh
- `POST /api/auth/logout` - User logout

### User Management
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update profile
- `GET /api/user/settings` - Get user settings
- `PUT /api/user/settings` - Update settings

### Bank Integration
- `POST /api/bank/link-token` - Create Plaid link token
- `POST /api/bank/exchange-token` - Exchange public token
- `GET /api/bank/accounts` - Get connected accounts
- `POST /api/bank/sync/:accountId` - Sync transactions

### Subscriptions
- `GET /api/subscriptions` - Get all subscriptions
- `GET /api/subscriptions/active` - Get active subscriptions
- `POST /api/subscriptions/detect` - Detect new subscriptions
- `PUT /api/subscriptions/:id` - Update subscription
- `DELETE /api/subscriptions/:id` - Cancel subscription

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

## �� Deployment

### Vercel (Frontend)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push

### Render (Backend)
1. Connect your GitHub repository to Render
2. Create a new Web Service
3. Set environment variables
4. Deploy automatically on push

### Docker Production
```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Deploy
docker-compose -f docker-compose.prod.yml up -d
```

## 🔒 Security Features

- JWT-based authentication with secure token handling
- Password hashing with bcrypt
- CORS protection
- Helmet.js security headers
- Input validation and sanitization
- Rate limiting (can be added)
- Environment variable protection

## 📈 Monitoring & Analytics

- Health check endpoints
- Error logging and handling
- Database query optimization
- API response time monitoring
- User activity tracking (can be enhanced)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the documentation
- Review the API endpoints

## 🎯 Roadmap

### Phase 2 Features
- [ ] Advanced subscription analytics
- [ ] Budget tracking and alerts
- [ ] Subscription sharing and family plans
- [ ] Mobile app (React Native)
- [ ] Advanced cancellation automation
- [ ] Subscription price tracking
- [ ] Bill negotiation assistance

### Technical Improvements
- [ ] Redis caching
- [ ] Advanced monitoring (Prometheus/Grafana)
- [ ] Microservices architecture
- [ ] GraphQL API
- [ ] Real-time notifications (WebSocket)
- [ ] Advanced security features

---

**Demo Credentials:**
- Email: demo@subscriptionmanager.com
- Password: DemoPassword123

Built with ❤️ using modern web technologies.
