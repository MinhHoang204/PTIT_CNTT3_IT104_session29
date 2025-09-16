import React, { useEffect, useState } from 'react'
import { getAllStudent } from '../../api/studentApi';
import { Student } from "../../types/student";
import StudentTable from "./StudentTable";
import { Plus } from "lucide-react";

export default function StudentList() {
    const [students, setStudents] = useState<Student[]>([]);

    useEffect(() => {
        (async () => {
           const data = await getAllStudent();
           setStudents(data);
        })();
    }, []);
  return (
    <div className="border rounded-md shadow bg-white">
      <div className="flex justify-between items-center bg-blue-900 text-white p-4 rounded-t-md">
        <h2 className="text-lg font-bold">
          Quản lý <span className="text-green-300">sinh viên</span>
        </h2>
        <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded flex items-center gap-2">
          <Plus size={16} /> Thêm mới sinh viên
        </button>
      </div>

      <div className="p-4">
        <StudentTable students={students} />
        <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
          <p>Hiển thị {students.length}/10 bản ghi</p>
          <div className="flex gap-2">
            <button className="px-2 py-1 border rounded">Trước</button>
            <button className="px-2 py-1 border rounded">1</button>
            <button className="px-2 py-1 border rounded">2</button>
            <button className="px-2 py-1 border rounded bg-blue-500 text-white">
              3
            </button>
            <button className="px-2 py-1 border rounded">4</button>
            <button className="px-2 py-1 border rounded">5</button>
            <button className="px-2 py-1 border rounded">Sau</button>
          </div>
        </div>
      </div>
    </div>
  )
}
