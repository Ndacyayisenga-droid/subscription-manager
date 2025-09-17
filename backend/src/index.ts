import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true,
}));
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// Demo API endpoints
app.get('/api/dashboard/stats', (req, res) => {
  res.json({
    success: true,
    data: {
      totalSubscriptions: 4,
      activeSubscriptions: 4,
      monthlyCost: 106.96,
      upcomingCharges: [
        {
          subscription: {
            id: '1',
            name: 'Netflix',
            merchantName: 'Netflix',
            amount: 15.99,
            frequency: 'monthly',
            nextBillingDate: '2024-03-01T00:00:00.000Z',
            isActive: true,
            canCancelOnline: true,
            cancellationUrl: 'https://netflix.com/cancel',
            category: 'Entertainment',
            userId: 'demo',
            transactionId: null,
            createdAt: '2024-01-01T00:00:00.000Z',
            updatedAt: '2024-01-01T00:00:00.000Z'
          },
          daysUntilCharge: 3
        }
      ]
    }
  });
});

app.get('/api/subscriptions', (req, res) => {
  res.json({
    success: true,
    data: [
      {
        id: '1',
        name: 'Netflix',
        merchantName: 'Netflix',
        amount: 15.99,
        frequency: 'monthly',
        nextBillingDate: '2024-03-01T00:00:00.000Z',
        isActive: true,
        canCancelOnline: true,
        cancellationUrl: 'https://netflix.com/cancel',
        category: 'Entertainment',
        userId: 'demo',
        transactionId: null,
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z'
      },
      {
        id: '2',
        name: 'Spotify Premium',
        merchantName: 'Spotify',
        amount: 9.99,
        frequency: 'monthly',
        nextBillingDate: '2024-03-20T00:00:00.000Z',
        isActive: true,
        canCancelOnline: true,
        cancellationUrl: 'https://spotify.com/account/subscription',
        category: 'Entertainment',
        userId: 'demo',
        transactionId: null,
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z'
      },
      {
        id: '3',
        name: 'Adobe Creative Cloud',
        merchantName: 'Adobe Creative Cloud',
        amount: 29.99,
        frequency: 'monthly',
        nextBillingDate: '2024-03-25T00:00:00.000Z',
        isActive: true,
        canCancelOnline: true,
        cancellationUrl: 'https://adobe.com/account/subscription',
        category: 'Software',
        userId: 'demo',
        transactionId: null,
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z'
      },
      {
        id: '4',
        name: 'Gym Membership',
        merchantName: 'Gym Membership',
        amount: 49.99,
        frequency: 'monthly',
        nextBillingDate: '2024-03-30T00:00:00.000Z',
        isActive: true,
        canCancelOnline: false,
        category: 'Fitness',
        userId: 'demo',
        transactionId: null,
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z'
      }
    ]
  });
});

app.get('/api/subscriptions/active', (req, res) => {
  res.json({
    success: true,
    data: [
      {
        id: '1',
        name: 'Netflix',
        merchantName: 'Netflix',
        amount: 15.99,
        frequency: 'monthly',
        nextBillingDate: '2024-03-01T00:00:00.000Z',
        isActive: true,
        canCancelOnline: true,
        cancellationUrl: 'https://netflix.com/cancel',
        category: 'Entertainment',
        userId: 'demo',
        transactionId: null,
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z'
      },
      {
        id: '2',
        name: 'Spotify Premium',
        merchantName: 'Spotify',
        amount: 9.99,
        frequency: 'monthly',
        nextBillingDate: '2024-03-20T00:00:00.000Z',
        isActive: true,
        canCancelOnline: true,
        cancellationUrl: 'https://spotify.com/account/subscription',
        category: 'Entertainment',
        userId: 'demo',
        transactionId: null,
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z'
      },
      {
        id: '3',
        name: 'Adobe Creative Cloud',
        merchantName: 'Adobe Creative Cloud',
        amount: 29.99,
        frequency: 'monthly',
        nextBillingDate: '2024-03-25T00:00:00.000Z',
        isActive: true,
        canCancelOnline: true,
        cancellationUrl: 'https://adobe.com/account/subscription',
        category: 'Software',
        userId: 'demo',
        transactionId: null,
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z'
      },
      {
        id: '4',
        name: 'Gym Membership',
        merchantName: 'Gym Membership',
        amount: 49.99,
        frequency: 'monthly',
        nextBillingDate: '2024-03-30T00:00:00.000Z',
        isActive: true,
        canCancelOnline: false,
        category: 'Fitness',
        userId: 'demo',
        transactionId: null,
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z'
      }
    ]
  });
});

app.get('/api/user/profile', (req, res) => {
  res.json({
    success: true,
    data: {
      id: 'demo-user-id',
      email: 'demo@subscriptionmanager.com',
      name: 'Demo User',
      avatar: null,
      provider: 'email',
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z'
    }
  });
});

app.get('/api/user/settings', (req, res) => {
  res.json({
    success: true,
    data: {
      id: 'demo-settings-id',
      userId: 'demo-user-id',
      emailNotifications: true,
      inAppNotifications: true,
      subscriptionAlerts: true,
      upcomingChargeAlerts: true,
      weeklyDigest: true,
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z'
    }
  });
});

app.get('/api/notifications', (req, res) => {
  res.json({
    success: true,
    data: [
      {
        id: '1',
        userId: 'demo-user-id',
        type: 'subscription_detected',
        title: 'New Subscription Detected',
        message: 'We detected a new subscription: Netflix ($15.99/month)',
        isRead: false,
        metadata: null,
        createdAt: '2024-01-01T00:00:00.000Z'
      },
      {
        id: '2',
        userId: 'demo-user-id',
        type: 'upcoming_charge',
        title: 'Upcoming Subscription Charge',
        message: 'Netflix will charge $15.99 in 3 days',
        isRead: false,
        metadata: null,
        createdAt: '2024-01-01T00:00:00.000Z'
      }
    ]
  });
});

// Mock auth endpoints
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  if (email === 'demo@subscriptionmanager.com' && password === 'DemoPassword123') {
    res.json({
      success: true,
      data: {
        user: {
          id: 'demo-user-id',
          email: 'demo@subscriptionmanager.com',
          name: 'Demo User',
          avatar: null,
          provider: 'email',
          createdAt: '2024-01-01T00:00:00.000Z',
          updatedAt: '2024-01-01T00:00:00.000Z'
        },
        token: 'demo-jwt-token'
      }
    });
  } else {
    res.status(401).json({
      success: false,
      error: {
        message: 'Invalid credentials',
        code: 'INVALID_CREDENTIALS'
      }
    });
  }
});

app.post('/api/auth/register', (req, res) => {
  res.json({
    success: true,
    data: {
      user: {
        id: 'demo-user-id',
        email: req.body.email,
        name: req.body.name,
        avatar: null,
        provider: 'email',
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z'
      },
      token: 'demo-jwt-token'
    }
  });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🔗 API Base URL: http://localhost:${PORT}/api`);
});

export default app;
