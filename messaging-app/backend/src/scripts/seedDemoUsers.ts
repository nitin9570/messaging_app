import mongoose from "mongoose";
import config from "@/config";
import User from "@/models/User";
import { hashPassword } from "@/utils/password";

const demoUsers = [
  {
    email: "demo@example.com",
    username: "Demo User",
    password: "password123",
  },
  {
    email: "friend@example.com",
    username: "Demo Friend",
    password: "password123",
  },
];

const run = async () => {
  await mongoose.connect(config.MONGODB_URI);

  for (const demoUser of demoUsers) {
    const existing = await User.findOne({ email: demoUser.email });
    if (existing) {
      existing.username = demoUser.username;
      existing.password = await hashPassword(demoUser.password);
      await existing.save();
      console.log(`updated: ${demoUser.email}`);
      continue;
    }

    await User.create({
      email: demoUser.email,
      username: demoUser.username,
      password: await hashPassword(demoUser.password),
    });

    console.log(`created: ${demoUser.email}`);
  }

  await mongoose.disconnect();
};

run().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
