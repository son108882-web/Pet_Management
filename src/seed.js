const mongoose = require('mongoose');
const Pet = require('./models/Pet'); 

async function runSeed() {
    try {
        await mongoose.connect('mongodb://localhost:27017/PetManagementDB');
        const seedData = Array.from({ length: 20 }).map((_, i) => ({
            name: `Thú cưng số ${i + 1}`,
            species: i % 2 === 0 ? "Chó" : "Mèo",
            feedingSchedule: "8h sáng - 6h tối",
            image: `https://loremflickr.com/200/200/pet?lock=${i}`,
            lastVaccination: new Date()
        }));
        await Pet.insertMany(seedData);
        console.log("Thêm thành công 20 bé!");
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}
runSeed();