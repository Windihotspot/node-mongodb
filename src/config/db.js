import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // Connect
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: process.env.DB_NAME,
    });

    console.log("✅ MongoDB connected to:", process.env.DB_NAME);

    // Check if the user has read/write access by creating a dummy collection
    // const testCollection = mongoose.connection.db.collection("user");

    // await testCollection.insertOne({ message: "test", time: new Date() });
    // console.log("✅ Write access confirmed");

    // const doc = await testCollection.findOne({});
    // console.log("✅ Read access confirmed, sample doc:", doc);

    // // Clean up test record
    // await testCollection.deleteMany({});
    // console.log("🧹 Test cleanup complete");

  } catch (err) {
    console.error("❌ MongoDB connection or permission error:", err.message);
    process.exit(1);
  }
};

export default connectDB;
