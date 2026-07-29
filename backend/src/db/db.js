const mongoose = require('mongoose');
const dns = require('node:dns');

// 1. DNS servers ko manually set karein
dns.setServers(['8.8.8.8', '1.1.1.1']);

async function connectDB() {
    try {
        const url = process.env.MONGO_URI;

        // 2. Mongoose ko batayein ke lookup ke liye Node.js ka dns module hi use kare, system network nahi
        await mongoose.connect(url, {
            lookup: dns.lookup, 
            serverSelectionTimeoutMS: 10000 // Slow network par crash hone se bachane ke liye
        });

        console.log("Database Connected Successfully... 🎉");
    } catch (err) {
        console.log("Database is not connected X", err.message);
    }
}

module.exports = connectDB;


// const mongoose = require('mongoose');
// const dns = require('node:dns');

// // 1. Pehle Node.js ke default DNS servers ko force karein ke woh Google aur Cloudflare use karein
// dns.setServers(['8.8.8.8', '1.1.1.1']);

// async function connectDB() {
//     try {
//         const url = process.env.MONGO_URI;

//         // 2. Mongoose connect karte waqt options mein timeout barha dein
//         // Taake slow internet ki wajah se connection crash na ho
//         await mongoose.connect(url, {
//             serverSelectionTimeoutMS: 10000, // 10 seconds tak wait karega resolve karne ka
//             socketTimeoutMS: 45000
//         });

//         console.log("Database Connected Successfully... 🎉");
//     } catch (err) {
//         console.log("Database is not connected X", err.message);
//     }
// }

// module.exports = connectDB;
