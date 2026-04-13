require('dotenv').config()
const app = require('./src/app');


app.listen(process.env.PORT, ()=>{
    console.log(`server is running in port http://localhost:${process.env.PORT}`);
})