/* eslint-disable @typescript-eslint/no-extraneous-class */
import {axiosInstance} from '../shared/axiosInstance';
import {
  GenericResponse,
  InstituteResponse,
  LoginResponse
} from '../shared/types';

export class AuthService {
  public static async login(
    email: string,
    password: string
  ): Promise<GenericResponse<LoginResponse>> {
    try {
      const response = await axiosInstance.post('/instituteInfo/login', {
        officialEmailId: email,
        password
      });

      return response.data;
    } catch (error) {
      console.error('Login error:', error);
      throw new Error('login failed');
    }
  }

  public static async createSchool(
    payload: {
      institutionName: string;
      institutionType: string;
      officialEmailId: string;
      mobileNumber: string;
      branchName: string;
      branchCode: string;
      address: string;
    },
    year: string
  ): Promise<GenericResponse<InstituteResponse>> {
    try {
      const response = await axiosInstance.post('/instituteInfo', {
        ...payload,
        year
      });

      return response.data;
    } catch (error) {
      console.error('error during class creation:', error);
      throw new Error('class creation failed');
    }
  }
}
