import axios from 'axios';

const processEnv = process.env;

export const axiosInstance = axios.create({
  baseURL: processEnv.REACT_APP_API_URL
});

axiosInstance.interceptors.request.use(
  (config: any) => {
    const accessToken = localStorage.getItem('accessToken');

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  async (error: any) => {
    return await Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    if (!error.response) {
      throw new Error(`Network response was not ok: ${error.message}`);
    }

    return await Promise.reject(error?.response?.data || error?.message);
  }
);

export const bcvAxiosInstance = axios.create({
  baseURL: processEnv.REACT_APP_ME_API_URL
});

bcvAxiosInstance.interceptors.request.use(
  (config: any) => {
    const accessToken = localStorage.getItem('accessToken');

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  async (error: any) => {
    return await Promise.reject(error);
  }
);

bcvAxiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    if (!error.response) {
      throw new Error(`Network response was not ok: ${error.message}`);
    }

    return await Promise.reject(error?.response?.data || error?.message);
  }
);
