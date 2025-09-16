import React from 'react'
import { Student } from "../../types/student";
import { Pencil, Trash2 } from "lucide-react";

interface Props {
  student: Student;
}

export default function StudentRow({ student }: Props) {
  return (
    <div>
        <tr className="border-b hover:bg-gray-50">
            <td className="p-2 text-center">
               <input type="checkbox" />
            </td>
            <td className="p-2">{student.student_name}</td>
            <td className="p-2">{student.email}</td>
            <td className="p-2">{student.address}</td>
            <td className="p-2">{student.phone}</td>
            <td className="p-2 flex gap-2 justify-center">
                <button className="text-yellow-500 hover:text-yellow-700">
                   <Pencil size={18} />
                </button>
                <button className="text-red-500 hover:text-red-700">
                   <Trash2 size={18} />
                </button>
            </td>
        </tr>
    </div>
  )
}
