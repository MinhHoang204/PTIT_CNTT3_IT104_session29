import axios from "axios";
import { Student } from "../types/student";

const API_URL = "http://localhost:8000/student";

export const getAllStudent = async (): Promise<Student[]> => {
  const response = await axios.get<Student[]>(API_URL);
  return response.data;
};

export const deleteStudent = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};
