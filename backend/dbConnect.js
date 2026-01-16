import mongoose from 'mongoose'
export const connectDatabase = ()=>{
    let DB_URI = process.env.DB_LOCAL_URI || process.env.DB_URI;

   if(process.env.NODE_ENV === "development") {
       DB_URI = process.env.DB_LOCAL_URI;
   } else if(process.env.NODE_ENV === "production") {
       DB_URI = process.env.DB_URI;
   }

   console.log('Connecting to MongoDB with NODE_ENV:', process.env.NODE_ENV);
   console.log('Using DB_URI:', DB_URI ? 'Connection string found' : 'No connection string');

    mongoose.connect(DB_URI).then((con) =>{
        console.log(`MongoDB Database connected with HOST : ${con.connection?.host}` );
        }).catch((err) => {
            console.error('MongoDB connection error:', err.message);
        });
};