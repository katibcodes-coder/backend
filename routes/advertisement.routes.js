const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

const Advertisement = require('../controllers/advertisement.controller');

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Folder where images are stored
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // e.g. 1691767892345.jpg
  }
});

const upload = multer({ storage });

// Routes
router.post('/', upload.single('Img'), Advertisement.creatAdvertisement);
router.get('/', Advertisement.getAdvertisement);
router.get('/search' , Advertisement.searchAdvertisements);
// Yeh order rakho
router.get("/getLatestAdv", Advertisement.geLatesAdv);
router.get("/category/:id", Advertisement.getAdvertisementsByCategory);
router.get('/:userId', Advertisement.getAdvertisementbyuserId);


router.put('/:id', upload.single('Img'), Advertisement.UpdateAdvertisement);
router.delete('/:id', Advertisement.deletAdvertisment);

module.exports = router;
