const express = require("express");
const router = express.Router();

const province = require("../controllers/province.controller");
router.post('/' , province.creatProvince);
router.get('/' , province.findProvince);
router.get('/:id', province.findProvinceByid);
router.put('/:id', province.updateProvince);
router.delete('/:id', province.deletProvince);


module.exports = router;