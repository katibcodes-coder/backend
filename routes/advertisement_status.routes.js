const express = require('express');
const router = express.Router();

const status = require('../controllers/advertisement_status.controller');

router.post('/' , status.creatAdvertisement_status);
router.get('/' , status.getAdvertisement_status);
router.get('/:id' , status.getAdvertisement_statusByid);
router.put('/:id' , status.updateAdvertisement_status);
router.delete('/:id' , status.deletAdvertisement_status);

module.exports = router ;