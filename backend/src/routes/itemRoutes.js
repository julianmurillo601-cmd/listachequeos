const express = require('express');
const router = express.Router();

const {
    getItem,
    createItem,
} = require('../controllers/itemcontroller');

router.get('/items', getItem);
router.post('/items', createItem);

module.exports = router;
