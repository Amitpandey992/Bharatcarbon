/* eslint-disable @typescript-eslint/naming-convention */
/* eslint-disable @typescript-eslint/no-extraneous-class */
import {axiosInstance} from '../shared/axiosInstance';
import {GenericResponse} from '../shared/types';

export class ResetPasswordService {
  public static async resetPassword(
    id: string,
    new_password: string
  ): Promise<GenericResponse<any>> {
    try {
      const response = await axiosInstance.put(
        '/instituteInfo',
        {
          id,
          new_password
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('accessToken')}`
          }
        }
      );

      return response.data;
    } catch (error) {
      console.error('Reset password error:', error);
      throw new Error('Reset password failed');
    }
  }
}
