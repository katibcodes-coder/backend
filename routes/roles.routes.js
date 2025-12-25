const express = require('express');
const router = express.Router();

const roles = require('../controllers/roles.controller');

router.post('/' , roles.creatRole);
router.get('/', roles.findeRole);
router.get('/:id', roles.findroleByid);
router.put('/:id', roles.findeRoleandUPdatebyid);
router.delete('/:id', roles.deletRole);

module.exports = router;