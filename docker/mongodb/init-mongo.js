// MongoDB initialization script for Schedulo
// This script is run when the MongoDB container starts for the first time

// Switch to the schedulo database
db = db.getSiblingDB('schedulo');

// Create a user for the schedulo application
db.createUser({
  user: 'schedulo_user',
  pwd: 'schedulo_password',
  roles: [
    {
      role: 'readWrite',
      db: 'schedulo'
    }
  ]
});

// Create initial collections with some indexes for better performance
db.createCollection('users');
db.createCollection('events');
db.createCollection('registrations');

// Create indexes for better query performance
db.users.createIndex({ email: 1 }, { unique: true });
db.events.createIndex({ createdAt: -1 });
db.events.createIndex({ startDate: 1 });
db.registrations.createIndex({ eventId: 1 });
db.registrations.createIndex({ userId: 1 });

print('Database initialized successfully for Schedulo application');