const petService = require('../services/petService');
const { petValidate } = require('../helpers/joiSchema');

const index = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = 5; 
        const { pets, totalPages, currentPage, totalPets } = await petService.getPetsPagination(page, limit);
        
        res.render('pages/pet-list', { 
            pets: pets || [], 
            totalPages: totalPages || 1, 
            currentPage: currentPage || 1,
            totalPets: totalPets || 0, 
            title: "Danh sách thú cưng" 
        });
    } catch (err) { next(err); }
};

const showAdd = (req, res) => {
    res.render('pages/add-pet', { title: 'Thêm thú cưng' });
};

const add = async (req, res, next) => {
    try {
        const { error } = petValidate(req.body);
        if (error) return res.status(400).send(error.details[0].message);
        await petService.createPet(req.body);
        res.redirect('/');
    } catch (err) { next(err); }
};

const showEdit = async (req, res, next) => {
    try {
        const pet = await petService.getPetById(req.params.id);
        if (!pet) return res.redirect('/');
        res.render('pages/edit-pet', { pet, title: 'Sửa thú cưng' });
    } catch (err) { next(err); }
};

const update = async (req, res, next) => {
    try {
        await petService.updatePet(req.params.id, req.body);
        res.redirect('/'); 
    } catch (err) { next(err); }
};

const deletePet = async (req, res, next) => {
    try {
        await petService.deletePet(req.params.id);
        res.redirect('/');
    } catch (err) { next(err); }
};

module.exports = {
    index,
    showAdd,
    add,
    showEdit,
    update,
    deletePet
};