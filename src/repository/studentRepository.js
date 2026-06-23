import Student from "../model/student.js";

const students = new Map();
let collection;
export const init = db => collection = db.collection('college');

export const createStudent = async ({id, name, password}) => {
    id = String(id);
    const existingStudent = await collection.findOne({_id: id});
    if(existingStudent) {
        return false;
    }
    await collection.insertOne({_id: id, name, password, scores:{}});
    return true;
}

export const findStudentById = async id => {
    return await collection.findOne({ _id: id });
};

export const deleteStudent = id => {
    const student = student.get(id);
    student.delete(id);
    return student;
}

export const updateStudent = (student) => {
    if(student.has(student.id)) {
        student.set(student.id,student);
        return student;
    }
}

export const findStudentsByName = name => [...student.values()].filter(student => student.name.toLowerCase() === name.toLowerCase());

export const countStudentsByNames = names => {
    names  = names.map(names => names.toLowerCase());
    return [...students.values()].filter(student => names.includes(student.name.toLowerCase())).length;
}

export const findStudentsByMinScore = (exam, minScore) => [...student.values()].filter(student => stusent.scores[exam] >= minScore);