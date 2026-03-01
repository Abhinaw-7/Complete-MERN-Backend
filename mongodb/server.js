const connectDB = require('./db/db')
const app = require('./src/app')


connectDB();


app.listen(3001,()=>{
    console.log('server is running at port 3001')
})