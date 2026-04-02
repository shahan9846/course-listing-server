const express = require('express')
const router = express.Router()
const authMiddleware = require('../middlewares/authMiddleware')
const { addCourse, fetchCourses, fetchCourseById, deleteCourse, editCourse } = require('../controllers/courseController')

router.get('/', authMiddleware, fetchCourses)
router.get('/:id', authMiddleware, fetchCourseById)  
router.post('/', authMiddleware, addCourse)
router.put('/:id', authMiddleware, editCourse)
router.delete('/:id', authMiddleware, deleteCourse)

module.exports = router