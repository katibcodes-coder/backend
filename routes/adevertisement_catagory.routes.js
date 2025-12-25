const express = require('express');
const router = express.Router();

const catagory = require('../controllers/adevertisement_catagory.controller');

router.post('/' , catagory.creatAdevertisement_catagory);
router.get('/', catagory.getAdevertisement_catagory);
router.get('/:id', catagory.getAdevertisement_catagorybyId);
router.put('/:id', catagory.getAdevertisement_catagorybyIdUpdate);
router.delete('/:id', catagory.deletCatagory);



module.exports = router;