import {Router} from 'express';
import {addStudent, findStudent} from '../controllers/studentController';
import {
    addScore,
    countStudentsByMinScore, countStudentsByNames,
    deleteStudent,
    findStudentByName,
    updateStudent
} from "../service/studentService.js";

const router = new Router();

router.post('/student', addStudent);
router.get('/student/:id', findStudent);
router.delete('/student/:id', deleteStudent);
router.patch('/student/:id', updateStudent);
router.patch('/score/student/:id', addScore);
router.get('/students/name/:name', findStudentByName);
router.get('/quantity/students', countStudentsByNames);
router.get('/students/exam/:exam/minscore/:minScore', countStudentsByMinScore);

export default router;