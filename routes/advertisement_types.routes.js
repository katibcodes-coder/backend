const express = require('express');
const router = express.Router();

const types = require('../controllers/advertisement_types.controller');

router.post('/' , types.creatAdvertisement_type);
router.get('/', types.getAdvertisement_type);
router.get('/:id', types.getAdvertisement_typebyId);
router.put('/:id', types.updateAdvertisement_type);
router.delete('/:id', types.deletAdvertisemetn_type);

module.exports = router;