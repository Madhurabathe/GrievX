import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config({ path: './config/config.env' });

const migrateComplaintIds = async () => {
  try {
    await mongoose.connect(process.env.DB_LOCAL_URI || process.env.DB_URI);
    console.log('Connected to MongoDB');

    const db = mongoose.connection.db;
    const complaintsCollection = db.collection('complaints');
    
    const complaints = await complaintsCollection.find({ complaintId: { $exists: false } }).toArray();
    console.log(`Found ${complaints.length} complaints without complaintId`);

    const existingCount = await complaintsCollection.countDocuments({ complaintId: { $exists: true } });

    for (let i = 0; i < complaints.length; i++) {
      const complaint = complaints[i];
      const complaintId = `C-${String(existingCount + i + 1).padStart(6, '0')}`;
      
      await complaintsCollection.updateOne(
        { _id: complaint._id },
        { $set: { complaintId: complaintId } }
      );
      
      console.log(`✓ Updated complaint ${complaint._id} with ID: ${complaintId}`);
    }

    console.log('\n✅ Migration completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
};

migrateComplaintIds();
