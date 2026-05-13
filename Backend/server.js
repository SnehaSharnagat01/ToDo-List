import connectDb from './config/database.js'
import app from './src/app.js'
import dotenv from 'dotenv'

connectDb()
let port = process.env.PORT
app.listen(port,()=>{
    console.log('server connected');  
})