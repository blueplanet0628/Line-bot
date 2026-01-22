import axios from "axios";
import { getLocalStorageWithoutParsing } from '@/utils/local-storage';
import { STORAGE_KEY } from '@/constants';

const API_ENDPOINT = process.env.NEXT_PUBLIC_API_ENDPOINT;

const axiosApi = axios.create({
  baseURL: API_ENDPOINT,
});

axiosApi.interceptors.request.use(
  (config) => {
    const access_token = getLocalStorageWithoutParsing(STORAGE_KEY.ACCESS_TOKEN);

    if (access_token) {
      config.headers.authorization = `Bearer ${access_token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosApi;
