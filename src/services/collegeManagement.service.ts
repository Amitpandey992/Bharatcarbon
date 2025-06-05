/* eslint-disable @typescript-eslint/explicit-member-accessibility */
/* eslint-disable @typescript-eslint/no-extraneous-class */

import {axiosInstance} from '../shared/axiosInstance';
import {GenericResponse, updateDepartmentInfoType} from '../shared/types';

export class CollegeManagementService {
  static async getDepartmentInfo(id: string): Promise<GenericResponse<any>> {
    try {
      const response = await axiosInstance.get(`/instituteInfo/${id}`);

      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  static async updateDepartment(
    data: updateDepartmentInfoType
  ): Promise<GenericResponse<any>> {
    try {
      const response = await axiosInstance.put('/instituteInfo', data, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('accessToken')}`
        }
      });

      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  static async getDepartmentList(
    clgId: string,
    year: string
  ): Promise<GenericResponse<any>> {
    try {
      const response = await axiosInstance.get(
        `/departmentInfo/allDepartmentByCollege/${clgId}?year=${year}`
      );

      return response.data;
    } catch (error) {
      console.error('error fetching class range', error);
      throw error;
    }
  }
}
