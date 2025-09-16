import React, { useEffect } from 'react'
import { getAllStudent, getStudentById, createStudent} from '../../api/studentApi';

export default function StudentList() {
    useEffect(() => {
        getAllStudent();

        getStudentById(2);

        const newStudent = {
            student_name: "Nguyễn Văn Nam",
            email: "nam.nguyen@example.com",
            address: "Huế",
            phone: "0911222333",
            status: true,
            created_at: new Date().toISOString()
        };

        createStudent(newStudent);
  }, []);

  return (
    <div>StudentList</div>
  )
}
