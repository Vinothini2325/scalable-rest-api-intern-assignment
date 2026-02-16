const express = require('express');
const { createTask, getTasks } = require('../controllers/task.controller');
const auth = require('../middlewares/auth.middleware');
const router = express.Router();
router.post('/', auth, createTask);
router.get('/', auth, getTasks);
module.exports = router;