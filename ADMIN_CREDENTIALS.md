# Department Admin Credentials

## Admin Login Details

All admins use the same password: **12345678**

| Email | Department | Dashboard Access |
|-------|-----------|------------------|
| admin1@gmail.com | Sewage | Sewage complaints only |
| admin2@gmail.com | Electricity | Electricity complaints only |
| admin3@gmail.com | Road & Transport | Road & Transport complaints only |
| admin4@gmail.com | Disaster | Disaster complaints only |
| admin5@gmail.com | Miscellaneous | Miscellaneous complaints only |

## How It Works

1. Each admin logs in with their email and password
2. They are automatically directed to `/dashboard`
3. The dashboard filters and shows only complaints from their assigned department
4. Citizens select the department when submitting complaints

## Setup

Run this command to seed/update the admin users:
```bash
cd backend
npm run seed:admins
```

This will create or update all 5 department admins in the database.
