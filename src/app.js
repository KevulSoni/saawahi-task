const express = require('express');
const connectDB = require('../src/db/connection')
const userRouter = require('../src/routes/user.routes')
const taskRouter = require('../src/routes/task.routes')
const app = express();
app.use(express.json());

connectDB()

app.use('/api', userRouter)
app.use('/api', taskRouter)


module.exports = app