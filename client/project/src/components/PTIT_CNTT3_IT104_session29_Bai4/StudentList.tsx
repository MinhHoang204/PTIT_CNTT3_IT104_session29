import React, { useEffect } from 'react'
import { getAllStudent } from '../../api/studentApi';

export default function StudentList() {
    useEffect(() => {
       getAllStudent(); 
    }, []);
  return (
    <div>
        <h2>Danh sách sinh viên</h2>
    </div>
  )
}
