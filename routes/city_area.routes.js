const express = require('express');
const router = express.Router();

const city_area = require('../controllers/city_area.controller');

router.post('/' , city_area.creatCity_area);
router.get('/' , city_area.getCity_area);
router.get('/:id' , city_area.getCity_areabyId);
router.put('/:id' , city_area.updatCity_area);
router.delete('/:id' , city_area.deletCity_area);


module.exports = router ;