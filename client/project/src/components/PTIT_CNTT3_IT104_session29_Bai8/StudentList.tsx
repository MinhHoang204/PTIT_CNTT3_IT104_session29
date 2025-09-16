import React, { useEffect, useState } from 'react'
import { deleteStudent, getAllStudent } from '../../api/studentApi';
import DeleteModal from './DeleteModal';
import type { Student } from '../../types/student';

export default function StudentList() {
    const [students, setStudents] = useState<Student[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

    const fetchStudents = async () => {
       const data = await getAllStudent();
       setStudents(data);
    };

    useEffect(() => {
       fetchStudents();
    }, []);

    const handleDeleteClick = (student: Student) => {
       setSelectedStudent(student);
       setIsModalOpen(true);
    };

    const handleConfirmDelete = async () => {
      if (selectedStudent) {
        await deleteStudent(selectedStudent.id);
        setIsModalOpen(false);
        setSelectedStudent(null);
        fetchStudents(); 
      }
    };

  return (
     <div className="p-5">
      <h2 className="text-xl font-bold mb-4">Quản lý sinh viên</h2>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Tên sinh viên</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Địa chỉ</th>
            <th className="p-2 border">Số điện thoại</th>
            <th className="p-2 border">Lựa chọn</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td className="p-2 border">{student.student_name}</td>
              <td className="p-2 border">{student.email}</td>
              <td className="p-2 border">{student.address}</td>
              <td className="p-2 border">{student.phone}</td>
              <td className="p-2 border text-center">
                <button
                  className="text-red-600"
                  onClick={() => handleDeleteClick(student)}
                >
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <DeleteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmDelete}
        studentName={selectedStudent?.student_name}
      />
    </div>
  )
}
