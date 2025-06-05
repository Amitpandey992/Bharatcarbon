/* eslint-disable @typescript-eslint/explicit-member-accessibility */
/* eslint-disable @typescript-eslint/no-extraneous-class */
import {axiosInstance} from '../shared/axiosInstance';
import {
  CreateClassStructureRequest,
  ClassStructureResponse,
  GenericResponse,
  UpdateSchoolInfoType,
  InstituteResponse,
  updateClassTeacher
} from '../shared/types';

export class SchoolManagement {
  static async createClassStructure(
    data: CreateClassStructureRequest[]
  ): Promise<ClassStructureResponse> {
    try {
      const response = await axiosInstance.post('/classinfo/bulk', data, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      return response.data;
    } catch (error) {
      console.error('failed creating class structure', error);
      throw new Error('error');
    }
  }

  static async updateSchoolInfo(data: UpdateSchoolInfoType): Promise<any> {
    try {
      const response = await axiosInstance.put('/instituteInfo', data, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('accessToken')}`
        }
      });

      return response.data;
    } catch (error) {
      console.error('failed to update school information', error);
      throw new Error('error');
    }
  }

  static async getClassDetails(
    schoolId: string,
    year: string
  ): Promise<GenericResponse<any>> {
    try {
      const response = await axiosInstance.get(
        `/classinfo/filter-by-year/${schoolId}?year=${year}`
      );

      return response.data;
    } catch (error) {
      console.error('error fetching class range', error);
      throw error;
    }
  }

  static async getInstituteInfo(
    id: string
  ): Promise<GenericResponse<InstituteResponse>> {
    try {
      const response = await axiosInstance.get(`/instituteInfo/${id}`);

      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  static async updateTeachersDetail(
    id: string,
    data: updateClassTeacher
  ): Promise<GenericResponse<ClassStructureResponse>> {
    try {
      const response = await axiosInstance.put(`/classinfo/${id}`, data);

      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  static async uploadXL(file: File): Promise<GenericResponse<any>> {
    try {
      const formData = new FormData();
      formData.append('file', file);
      const response = await axiosInstance.post('/classinfo/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      return response.data;
    } catch (error) {
      console.error(error);
      throw new Error('Error during XL upload');
    }
  }

  static async getClassBySectionList(
    schoolId: string,
    year: string
  ): Promise<GenericResponse<any>> {
    try {
      const response = await axiosInstance.get(
        `/classinfo/allClassBySection/${schoolId}?year=${year}`
      );

      return response.data;
    } catch (error) {
      console.error('error fetching class range', error);
      throw error;
    }
  }

  static async deleteClassAndTeacher(
    id: string
  ): Promise<GenericResponse<any>> {
    try {
      const response = await axiosInstance.delete(`/classinfo/${id}`);

      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }
}
