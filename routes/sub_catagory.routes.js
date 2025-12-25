const express = require('express');
const router = express.Router();

const subCatagory = require('../controllers/sub_catagory.controller');

router.post('/' , subCatagory.creatSub_catagory);
router.get('/', subCatagory.getSub_catagory);
router.get('/:id', subCatagory.getSub_catagorybyId);
router.put('/:id', subCatagory.getSub_catagorybyIdUpdate);
router.delete('/:id', subCatagory.deletSubCatagory);

module.exports = router;