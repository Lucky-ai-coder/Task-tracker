const express = require('express');
const router = express.Router();
const { register,getTask,getTaskById ,updateTask,deleteTask} = require('../controllers/authController');

router.post('/register', register);

router.get('/getTask', getTask);
router.get('/getTask/:id', getTaskById);
router.put('/updateTask/:id', updateTask);
router.delete('/deleteTask/:id', deleteTask);

module.exports = router;
