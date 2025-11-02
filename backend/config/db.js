import mongoose from "mongoose"

export const connectDB = async () => {
    await mongoose.connect("mongodb+srv://ayazsiddiqui0586_db_user:quizapp123@cluster0.ddyf2bj.mongodb.net/QuizApp")
    .then(() => {console.log("DB connected");
    })
}