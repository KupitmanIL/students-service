import * as service from '../services/studentService';

export const addStudent = async (req,res) => {
    const success = await service.addStudent(req.body);
    if(success){
        return res.status(204).send()
    }else{
        return res.status(409).send()
    }
}

export const findStudent = async (req,res) => {
    const student = await service.findStudent(req.params.id);
    if(student){
        return res.json(student);
    }else{
        return res.status(404).send({
            timestamp: "2021-12-12T10:46:27.581+00:00",
            status: 404,
            error: "Not Found",
            message: `Student with id ${req.params.id} not found`,
            path: req.params
        });
    }
}

export const deleteStudent = async (req,res) => {
    const student = await service.deleteStudent(req.params.id);
    if(student){
        return res.json(student);
    }else{
        return res.status(404).send({
            timestamp: "2021-12-12T10:46:27.581+00:00",
            status: 404,
            error: "Not Found",
            message: `Student with id ${req.params.id} not found`,
            path: `/student/${id}`
        });
    }
}

export const updateStudent = async (req, res) => {
    const student = await service.updateStudent(req.params.id, req.body);
    if (student) {
        return res.json(student);
    }else {
        return res.status(404).send({
            timestamp: "2021-12-12T10:46:27.581+00:00",
            status: 404,
            error: "Not Found",
            message: `Student with id ${req.params.id} not found`,
            path: `/student/${req.params.id}`
        });
    }
};

export const addScore = async (req, res) => {
    const { exam, score } = req.body;
    const student = await service.addScore(req.params.id, exam, score);
    if (student) {
        return res.json(student);
    }else {
        return res.status(404).send({
            timestamp: "2021-12-12T09:08:10.080+00:00",
            status: 404,
            error: "Not Found",
            message: `Student with id ${req.params.id} not found`,
            path: `/score/student/${req.params.id}`
        });
    }
};

export const findStudentByName = async (req, res) => {
    const student = await service.findStudentByName(req.params.name);
    if (student) {
        return res.json(student);
    }else {
        return res.status(404).send({
            timestamp: "2021-12-12T09:08:10.080+00:00",
            status: 404,
            error: "Not Found",
            message: `Student with name ${req.params.name} not found`,
            path: `/students/name/${req.params.name}`
        });
    }
};

export const countStudentsByNames = async (req, res) => {
    let { names } = req.query;
    if (!names) {
        names = [];
    }
    if (!Array.isArray(names)) {
        names = [names];
    }
    const quantity = await service.countStudentsByNames(names);
    return res.json(quantity);
};

export const countStudentsByMinScore = async (req, res) => {
    const { exam, minScore } = req.params;
    const quantity = await service.countStudentsByMinScore(exam, Number(minScore));
    return res.json(students);
};