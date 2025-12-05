import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt"; // or use 'bcryptjs' if you prefer pure-JS

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      minlength: 1, // lowercased
      maxlength: 30, // lowercased
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
      maxlength: 80,
      select: false, // don't include hashed password by default
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
  },
  { timestamps: true }
);

// Hash password before save — async function without `next`
userSchema.pre("save", async function () {
  // `this` is the document
  if (!this.isModified("password")) return;
  // await the hash; let errors bubble up to be handled by caller
  this.password = await bcrypt.hash(this.password, 10);
});

// compare passwords — ensure caller loaded password via .select("+password") if using select:false
userSchema.methods.comparePassword = async function (candidatePassword) {
  // If password wasn't selected, this.password may be undefined — guard for that
  if (!this.password)
    throw new Error(
      "Password not available on document. Use .select('+password')."
    );
  return bcrypt.compare(candidatePassword, this.password);
};

export const User = mongoose.model("User", userSchema);
