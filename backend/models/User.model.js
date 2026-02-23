// models/User.model.js
// Defines the shape of a User document in MongoDB

import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// Schema = blueprint for the document
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,               // removes extra spaces
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,             // no two users can have same email
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
    },
    role: {
      type: String,
      enum: ["user", "admin"],  // only these two values allowed
      default: "user",
    },
    cart: [
      {
        book: { type: mongoose.Schema.Types.ObjectId, ref: "Book" },
        quantity: { type: Number, default: 1 },
      },
    ],
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
  }
);

// ─── Hash password before saving ─────────────────────────────────────────────
// This is a Mongoose "pre-save hook" — runs automatically before .save()
userSchema.pre("save", async function (next) {
  // Only hash if password was changed (prevents re-hashing on other updates)
  if (!this.isModified("password")) return next();

  const saltRounds = 10; // higher = more secure but slower
  this.password = await bcrypt.hash(this.password, saltRounds);
  next();
});

// ─── Method to compare password during login ─────────────────────────────────
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Create and export the Model (mongoose uses schema to create the collection)
const User = mongoose.model("User", userSchema);
export default User;
