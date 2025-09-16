import React from 'react'
import { Student } from "../../types/student";
import StudentRow from "./StudentRow";

interface Props {
  students: Student[];
}

export default function StudentTable({ students }: Props) {
  return (
    <div>
        <table className="w-full border-collapse bg-white">
            <thead className="bg-gray-100 border-b">
            <tr>
                <th className="p-2 text-center">
                   <input type="checkbox" />
                </th>
                <th className="p-2 text-left">Tên sinh viên</th>
                <th className="p-2 text-left">Email</th>
                <th className="p-2 text-left">Địa chỉ</th>
                <th className="p-2 text-left">Số điện thoại</th>
                <th className="p-2 text-center">Lựa chọn</th>
            </tr>
            </thead>
            <tbody>
                {students.map((s) => (
                   <StudentRow key={s.id} student={s} />
                ))}
            </tbody>
        </table>    
    </div>
  )
}
