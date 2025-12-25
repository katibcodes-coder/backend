const express = require('express');
const router = express.Router();

const country = require('../controllers/countries.controller');

router.post('/' , country.creatCountry);
router.get('/' , country.findCountry);
router.get('/:id' , country.findCountryByid);
router.put('/:id' , country.findCountryByidUpdate);
router.delete('/:id' , country.deletCountry);
module.exports = router;