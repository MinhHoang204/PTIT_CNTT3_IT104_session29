import React, { useEffect } from 'react'
import { getAllStudent, getStudentById } from '../../api/studentApi';

export default function StudentList() {
    useEffect(() => {
    
       getAllStudent();

       getStudentById(2);

       getStudentById(999);
    }, []);
  return (
    <div>
        <h2>Danh sách sinh viên</h2>
    </div>
  )
}