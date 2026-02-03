const mongoose = require('mongoose');
const dotenv = require('dotenv');
const colors = require('colors');
const Seller = require('./backend/models/Seller');
const Package = require('./backend/models/Package');

dotenv.config();

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`.cyan.underline);
    } catch (error) {
        console.error(`Error: ${error.message}`.red.underline.bold);
        process.exit(1);
    }
};

const debugData = async () => {
    await connectDB();

    console.log('--- Checking Packages ---');
    const packages = await Package.find({}).limit(2);
    console.log('Packages:', JSON.stringify(packages, null, 2));

    if (packages.length > 0) {
        const sellerId = packages[0].seller_id;
        console.log(`Checking Seller with ID: ${sellerId} (Type: ${typeof sellerId})`);

        // Try finding by _id
        try {
            const sellerById = await Seller.findById(sellerId);
            console.log('Seller by findById:', sellerById);
        } catch (e) {
            console.log('Error finding by ID:', e.message);
        }

        // Try finding by custom id field if it exists
        const sellerByCustomId = await Seller.findOne({ id: sellerId });
        console.log('Seller by custom "id" field:', sellerByCustomId);

        // Just dump first seller to see structure
        const firstSeller = await Seller.findOne({});
        console.log('First Seller Structure:', JSON.stringify(firstSeller, null, 2));
    }

    process.exit();
};

debugData();
