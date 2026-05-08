const Pet = require('../models/Pet');

class PetService {
    async getAllPets() {
        return await Pet.find(); 
    }

    async createPet(data) {
        return await Pet.create(data);
    }

    async getPetById(id) {
        return await Pet.findById(id);
    }

    async updatePet(id, data) {
        return await Pet.findByIdAndUpdate(id, data, { new: true });
    }

    async deletePet(id) {
        return await Pet.findByIdAndDelete(id);
    }

    async getPetsPagination(page, limit) {
    const skip = (page - 1) * limit;
    
    const [pets, totalPets] = await Promise.all([
        Pet.find().sort({ _id: -1 }).skip(skip).limit(limit),
        Pet.countDocuments()
    ]);

    return {
        pets,
        totalPages: Math.ceil(totalPets / limit),
        currentPage: page,
        totalPets 
    };
}

    
}

module.exports = new PetService();