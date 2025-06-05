/* eslint-disable @typescript-eslint/explicit-member-accessibility */
/* eslint-disable @typescript-eslint/no-extraneous-class */

import {axiosInstance} from '../../shared/axiosInstance';
import {GenericResponse} from '../../shared/types';

export class DepartmentManagementService {
  static async createDepartment(payload: any): Promise<GenericResponse<any>> {
    try {
      const response = await axiosInstance.post('/departmentInfo', payload);

      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  static async getDepartmentsList(
    clgId: string,
    year: string
  ): Promise<GenericResponse<any>> {
    try {
      const response = await axiosInstance.get(
        `/departmentInfo/filter-by-year/${clgId}?year=${year}`
      );

      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  static async addHodInfo(payload: any): Promise<GenericResponse<any>> {
    try {
      const response = await axiosInstance.put(
        `/departmentInfo/${payload?._id}`,
        payload
      );

      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  static async deleteHodAndDepartment(
    id: string
  ): Promise<GenericResponse<any>> {
    try {
      const response = await axiosInstance.delete(`/departmentInfo/${id}`);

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
        '/departmentInfo/upload',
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
