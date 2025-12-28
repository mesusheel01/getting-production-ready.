import mongoose from "mongoose";

const dbConnect = () => {
    // console.log(process.env.MONGO_URL)
    mongoose.connect(process.env.MONGO_URL)
        .then(() => console.log("Database connected successfully!"))
        .catch((e) => console.log("Database connection failed!", e));
}

// Todo Schema
const todoSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    isCompleted: { type: Boolean, default: false },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

// User Schema
const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true, index: true },
    password: { type: String, required: true },
    todos: [{ type: mongoose.Schema.Types.ObjectId, ref: "Todo" }]
});

export const User = mongoose.model("User", userSchema);
export const Todo = mongoose.model("Todo", todoSchema);

export default dbConnect;
