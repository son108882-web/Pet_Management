const express = require('express');
const router = express.Router();
const petController = require('../controllers/petController');

router.get('/', petController.getPetList);

router.get('/add', (req, res) => {
    res.render('pages/add-pet');
});
router.post('/add', petController.addPet);

router.get('/edit/:id', petController.getEditPage);
router.post('/edit/:id', petController.updatePet);

router.post('/delete/:id', petController.deletePet);

router.get('/login', (req, res) => {
    res.render('pages/login'); 
});

router.get('/register', (req, res) => {
    res.render('pages/register'); 
});

module.exports = router;
