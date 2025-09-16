import React, { useEffect, useState } from 'react'
import type { Student } from '../../types/student';
import { getAllStudent } from '../../api/studentApi';

export default function StudentList() {
    const [students, setStudents] = useState<Student[]>([]);

    useEffect(() => {
      const fetchStudents = async () => {
        const data = await getAllStudent();
        setStudents(data);
      };
      fetchStudents();
    }, []);
  return (
    <div>
      <h2>Danh sách sinh viên</h2>
      <table border={1} cellPadding={8} style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên sinh viên</th>
            <th>Email</th>
            <th>Địa chỉ</th>
            <th>SĐT</th>
            <th>Trạng thái</th>
            <th>Ngày tạo</th>
          </tr>
        </thead>
        <tbody>
          {students.map((stu) => (
            <tr key={stu.id}>
              <td>{stu.id}</td>
              <td>{stu.student_name}</td>
              <td>{stu.email}</td>
              <td>{stu.address}</td>
              <td>{stu.phone}</td>
              <td>{stu.status ? "Hoạt động" : "Ngưng"}</td>
              <td>{new Date(stu.created_at).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
