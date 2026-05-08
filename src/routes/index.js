const express = require('express');
const router = express.Router();
const userRoutes = require('./userRoutes'); 
const petController = require('../controllers/petController'); 
const { requireAuth } = require('../middleware/authMiddleware'); 

router.use('/', userRoutes); 

router.use(requireAuth); 

router.get('/', petController.index);
router.get('/add', petController.showAdd);
router.post('/add', petController.add);
router.get('/edit/:id', petController.showEdit);
router.post('/edit/:id', petController.update);
router.get('/delete/:id', petController.deletePet);

module.exports = router;