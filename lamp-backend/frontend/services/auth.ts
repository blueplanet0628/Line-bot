import { PATH, STORAGE_KEY } from '@/constants';
import { handleShowError } from '@/utils';
import axios from 'axios';
import axiosApi from './axiosApi';

export const logout = async () => {
  localStorage.clear();
  window.location.href = PATH.LOGIN;
};

export const getMe = async () => {
  try {
    const response = await axiosApi.get('api/public/user/me');
    console.log("getMe function:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching Me:", error);
    return null;
  }
}