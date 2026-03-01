const connectDB = require("./db/db");
const app = require("./src/app")

connectDB();



app.listen(3001,()=>{
    console.log("hello from the server");
    
})