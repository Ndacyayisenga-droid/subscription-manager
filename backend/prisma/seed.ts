import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create demo user
  const hashedPassword = await bcrypt.hash('DemoPassword123', 12);
  
  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@subscriptionmanager.com' },
    update: {},
    create: {
      email: 'demo@subscriptionmanager.com',
      password: hashedPassword,
      name: 'Demo User',
      provider: 'email',
    },
  });

  console.log('✅ Created demo user:', demoUser.email);

  // Create user settings
  await prisma.userSettings.upsert({
    where: { userId: demoUser.id },
    update: {},
    create: {
      userId: demoUser.id,
      emailNotifications: true,
      inAppNotifications: true,
      subscriptionAlerts: true,
      upcomingChargeAlerts: true,
      weeklyDigest: true,
    },
  });

  console.log('✅ Created user settings');

  // Create demo bank account
  const bankAccount = await prisma.bankAccount.create({
    data: {
      userId: demoUser.id,
      plaidItemId: 'demo-item-id',
      plaidAccessToken: 'demo-access-token',
      institutionName: 'Demo Bank',
      accountName: 'Checking Account',
      accountType: 'depository',
      accountId: 'demo-account-id',
    },
  });

  console.log('✅ Created demo bank account');

  // Create demo transactions
  const transactions = [
    {
      bankAccountId: bankAccount.id,
      plaidTransactionId: 'txn-1',
      amount: 15.99,
      date: new Date('2024-01-15'),
      merchantName: 'Netflix',
      category: 'Entertainment',
      description: 'Netflix subscription',
      isRecurring: true,
      isSubscription: true,
    },
    {
      bankAccountId: bankAccount.id,
      plaidTransactionId: 'txn-2',
      amount: 9.99,
      date: new Date('2024-01-20'),
      merchantName: 'Spotify',
      category: 'Entertainment',
      description: 'Spotify Premium',
      isRecurring: true,
      isSubscription: true,
    },
    {
      bankAccountId: bankAccount.id,
      plaidTransactionId: 'txn-3',
      amount: 29.99,
      date: new Date('2024-01-25'),
      merchantName: 'Adobe Creative Cloud',
      category: 'Software',
      description: 'Adobe Creative Cloud',
      isRecurring: true,
      isSubscription: true,
    },
    {
      bankAccountId: bankAccount.id,
      plaidTransactionId: 'txn-4',
      amount: 49.99,
      date: new Date('2024-01-30'),
      merchantName: 'Gym Membership',
      category: 'Fitness',
      description: 'Monthly gym membership',
      isRecurring: true,
      isSubscription: true,
    },
    {
      bankAccountId: bankAccount.id,
      plaidTransactionId: 'txn-5',
      amount: 12.99,
      date: new Date('2024-02-01'),
      merchantName: 'Netflix',
      category: 'Entertainment',
      description: 'Netflix subscription',
      isRecurring: true,
      isSubscription: true,
    },
  ];

  for (const transaction of transactions) {
    await prisma.transaction.create({
      data: transaction,
    });
  }

  console.log('✅ Created demo transactions');

  // Create demo subscriptions
  const subscriptions = [
    {
      userId: demoUser.id,
      name: 'Netflix',
      merchantName: 'Netflix',
      amount: 15.99,
      frequency: 'monthly',
      nextBillingDate: new Date('2024-03-01'),
      isActive: true,
      canCancelOnline: true,
      cancellationUrl: 'https://netflix.com/cancel',
      category: 'Entertainment',
    },
    {
      userId: demoUser.id,
      name: 'Spotify Premium',
      merchantName: 'Spotify',
      amount: 9.99,
      frequency: 'monthly',
      nextBillingDate: new Date('2024-03-20'),
      isActive: true,
      canCancelOnline: true,
      cancellationUrl: 'https://spotify.com/account/subscription',
      category: 'Entertainment',
    },
    {
      userId: demoUser.id,
      name: 'Adobe Creative Cloud',
      merchantName: 'Adobe Creative Cloud',
      amount: 29.99,
      frequency: 'monthly',
      nextBillingDate: new Date('2024-03-25'),
      isActive: true,
      canCancelOnline: true,
      cancellationUrl: 'https://adobe.com/account/subscription',
      category: 'Software',
    },
    {
      userId: demoUser.id,
      name: 'Gym Membership',
      merchantName: 'Gym Membership',
      amount: 49.99,
      frequency: 'monthly',
      nextBillingDate: new Date('2024-03-30'),
      isActive: true,
      canCancelOnline: false,
      category: 'Fitness',
    },
  ];

  for (const subscription of subscriptions) {
    await prisma.subscription.create({
      data: subscription,
    });
  }

  console.log('✅ Created demo subscriptions');

  // Create demo notifications
  const notifications = [
    {
      userId: demoUser.id,
      type: 'subscription_detected',
      title: 'New Subscription Detected',
      message: 'We detected a new subscription: Netflix ($15.99/month)',
      isRead: false,
      metadata: JSON.stringify({
        subscriptionId: 'demo-sub-1',
        merchantName: 'Netflix',
        amount: 15.99,
        frequency: 'monthly',
      }),
    },
    {
      userId: demoUser.id,
      type: 'upcoming_charge',
      title: 'Upcoming Subscription Charge',
      message: 'Netflix will charge $15.99 in 3 days',
      isRead: false,
      metadata: JSON.stringify({
        subscriptionId: 'demo-sub-1',
        merchantName: 'Netflix',
        amount: 15.99,
        daysUntilCharge: 3,
      }),
    },
    {
      userId: demoUser.id,
      type: 'weekly_digest',
      title: 'Weekly Subscription Summary',
      message: 'You have 4 active subscriptions costing $106.96/month',
      isRead: true,
      metadata: JSON.stringify({
        activeSubscriptions: 4,
        monthlyCost: 106.96,
        newSubscriptions: 1,
      }),
    },
  ];

  for (const notification of notifications) {
    await prisma.notification.create({
      data: notification,
    });
  }

  console.log('✅ Created demo notifications');

  console.log('🎉 Database seeded successfully!');
  console.log('\nDemo user credentials:');
  console.log('Email: demo@subscriptionmanager.com');
  console.log('Password: DemoPassword123');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
