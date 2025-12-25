const express = require('express');
const router = express.Router();

const city = require('../controllers/cities.controller');

router.post('/' , city.creatCity);
router.get('/', city.getCity);
router.get('/:id', city.getcityByid);
router.put('/:id', city.updateCity);
router.delete('/:id' , city.deletCity);

module.exports = router;