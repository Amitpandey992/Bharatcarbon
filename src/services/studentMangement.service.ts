/* eslint-disable @typescript-eslint/explicit-member-accessibility */
/* eslint-disable @typescript-eslint/no-extraneous-class */
import {axiosInstance} from '../shared/axiosInstance';
import {
  GenericResponse,
  studentPayloadType,
  studentResponseType,
  updateCreateStudentType
} from '../shared/types';

export class StudentMangementService {
  static async createStudent(
    data: studentPayloadType
  ): Promise<updateCreateStudentType> {
    try {
      const response = await axiosInstance.post('/studentInfo', data, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      return response.data;
    } catch (error) {
      console.error('failed creating student', error);
      throw new Error('error');
    }
  }

  static async updateStudent(
    id: string,
    data: studentPayloadType
  ): Promise<updateCreateStudentType> {
    try {
      const response = await axiosInstance.put(`/studentInfo/${id}`, data, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      return response.data;
    } catch (error) {
      console.error('failed to update student', error);
      throw new Error('error');
    }
  }

  static async getStudents(): Promise<studentResponseType> {
    try {
      const response = await axiosInstance.get('/studentInfo');

      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  static async getStudentsByClassAndSectionOrDepartment(
    id: string,
    data: any
  ): Promise<studentResponseType> {
    try {
      const response = await axiosInstance.post(
        `/studentInfo/filter/${id}`,
        data
      );

      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  static async deleteStudent(id: string): Promise<GenericResponse<any>> {
    try {
      const response = await axiosInstance.delete(`/studentInfo/${id}`);

      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  static async uploadXL(file: File): Promise<any> {
    try {
      const formData = new FormData();
      formData.append('file', file);
      const response = await axiosInstance.post(
        '/studentInfo/upload',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      );

      return response.data;
    } catch (error) {
      console.error(error);
      throw new Error('Error during XL upload');
    }
  }
}
