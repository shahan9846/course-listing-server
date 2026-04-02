require('dotenv').config()

const express = require('express')

const server = express()

const cors = require('cors')

server.use(cors())
server.use(express.json())

const PORT = process.env.PORT

const authRoutes = require('./routes/authRoutes')
const coursesRoutes = require('./routes/courseRoutes')

const connectDB = require('./config/db')

connectDB()

server.use('/api/auth', authRoutes)
server.use('/api/courses', coursesRoutes)


server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})