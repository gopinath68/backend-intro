import mongoose from "mongoose";

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is not defined in environment variables");
    }

    const connection = await mongoose.connect(process.env.MONGODB_URI);

    console.log(
      `\n✅ MongoDB connected successfully!\n📌 Host: ${connection.connection.host}\n`
    );

    return connection;
  } catch (error) {
    console.error("❌ MongoDB connection failed:");
    console.error(error.message);
    process.exit(1); // stop the server if DB fails
  }
};

export default connectDB;
