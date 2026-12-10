const app = require('./src/app')
const connectDB = require('./src/configs/database')
// const redis = require("./src/configs/redis")

connectDB()

app.listen(3000, ()=>{
    console.log('Server is running on port 3000')
})


// const app = require('./src/app');
// const connectDB = require('./src/configs/database');

// const startServer = async () => {
//     try {
//         await connectDB();

//         app.listen(3000, () => {
//             console.log('Server is running on port 3000');
//         });

//     } catch (error) {
//         console.error('Server startup failed:', error.message);
//         process.exit(1);
//     }
// };

// startServer();
