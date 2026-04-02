const Course = require('../models/courseModel')

const fetchCourses = async (req, res) => {
    try {
        const courses = await Course.find()
        res.status(200).json(courses)
    } catch (error) {
        res.status(500).json({ message: 'Courses cannot be fetched' })
    }
}

const addCourse = async (req, res) => {
    try {
        const course = await Course.create({
            ...req.body,
            user: req.user.id,
        })
        res.status(201).json({ message: 'Course created', course })
    } catch (error) {
        res.status(500).json({ message: 'Course cannot be created' })
    }
}



const fetchCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id)

        if (!course) return res.status(404).json({ message: 'Course not found' })

        res.status(200).json(course)
        
    } catch (error) {
        res.status(500).json({ message: 'Cannot fetch course' })
    }
}

const deleteCourse = async (req, res) => {
    try {

        const course = await Course.findById(req.params.id)

        if (!course) {
            res.status(404).json({ message: 'Course not found' })
            return
        }

        if (course.user.toString() !== req.user.id) {
            res.status(403).json({ message: 'Not authorized' })
            return
        }

        await course.deleteOne()
        res.status(200).json({ message: 'Delete successfully' })

    } catch (error) {
        res.status(500).json({ message: 'Cannot delete' })
    }
}

const editCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id)
        if (!course) return res.status(404).json({ message: 'Course not found' })
        if (course.user && course.user.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized' })
        }
        const editedCourse = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true })
        res.status(200).json({ editedCourse, message: 'course updated' })
    } catch (error) {
        res.status(500).json({ message: 'cannot update' })
    }
}

module.exports = { addCourse, fetchCourses, fetchCourseById, deleteCourse, editCourse }