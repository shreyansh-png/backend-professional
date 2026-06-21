import dotenv from "dotenv";
import  connectDB  from "./db/index.js";

dotenv.config({
    path: "./env"
});


console.log("MONGO_URL =", process.env.MONGO_URL);

connectDB()
.then(()=> {
    app.listen(process.env.PORT || 8000,()=>{
        console.log(`server is running at port :${process.env.PORT}`);
    })
})
.catch((err) =>{
    console.log("mongo db conn failed !!!",err);
})







/*

(async () =>{
    try{
        await mongoose.connect(`${process.env.MONGO_URL}/${DB_NAME}`);
        app.on("error", (err) => {
            console.log("Error: ", err);
            throw err;
        });
        app.listen(process.env.PORT, () => {
            console.log(`Server is running on port ${process.env.PORT}`);
        });
    }
    catch(error){
        console.log("Error: ",error);
        throw err
    }
})()


*/






