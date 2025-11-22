import mongoose from "mongoose"

export const connectDB = async () => {
    await mongoose.connect("your_mongoose_connect")
    .then(() => {console.log("DB connected");
    })
}
