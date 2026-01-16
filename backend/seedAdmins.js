import mongoose from 'mongoose';
import User from './models/user.js';
import dotenv from 'dotenv';

dotenv.config({ path: './config/config.env' });

const departments = [
  { email: 'admin1@gmail.com', department: 'Sewage' },
  { email: 'admin2@gmail.com', department: 'Electricity' },
  { email: 'admin3@gmail.com', department: 'Road & Transport' },
  { email: 'admin4@gmail.com', department: 'Disaster' },
  { email: 'admin5@gmail.com', department: 'Miscellaneous' }
];

const seedAdmins = async () => {
  try {
    await mongoose.connect(process.env.DB_LOCAL_URI || process.env.DB_URI);
    console.log('Connected to MongoDB');

    for (const dept of departments) {
      const exists = await User.findOne({ email: dept.email });
      if (!exists) {
        await User.create({
          name: `${dept.department} Admin`,
          email: dept.email,
          password: '12345678',
          role: 'admin',
          department: dept.department
        });
        console.log(`✓ Created ${dept.email} - ${dept.department}`);
      } else {
        await User.updateOne({ email: dept.email }, { department: dept.department, role: 'admin' });
        console.log(`✓ Updated ${dept.email} - ${dept.department}`);
      }
    }

    console.log('\n✅ All department admins seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding admins:', error);
    process.exit(1);
  }
};

seedAdmins();
