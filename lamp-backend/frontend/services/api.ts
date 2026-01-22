import { getLocalStorageWithoutParsing } from '@/utils/local-storage';
import { STORAGE_KEY } from '@/constants';
import { TmMagazineApiFetch } from '@/utils/fetch-API';
import axios from 'axios';
import axiosApi from './axiosApi';

const access_token = getLocalStorageWithoutParsing(STORAGE_KEY.ACCESS_TOKEN);
const API_ENDPOINT = process.env.NEXT_PUBLIC_API_ENDPOINT;

export const createUser = async (fullName: string, email: string, password: string, zipcode:string) => {
  try {
    const response = await axios.post(
      `${API_ENDPOINT}/api/public/user/new-user`,
      {
        fullName,
        email,
        password,
        zipcode
      },
    );
    return response.data;
  } catch (e) {
    return null;
  }
};

export const sign = async (email: string, password: string) => {
  try {
    const response = await axios.post(
      `${API_ENDPOINT}/api/public/user/sign-in`,
      {
        email,
        password
      },
    );

    return response.data;
  } catch (e) {
    return '';
  }
};

export const forgotPassword = async (email: string) => {
  try {
    const response = await axios.post(
      `${API_ENDPOINT}/api/public/user/forgotPassword`,
      {
        email
      },
    );
    return response.data;
  } catch (e) {
    return null;
  }
};

export const verifyEmail = async (mail: string, code: string) => {
  try {
    const response = await axios.post(
      `${API_ENDPOINT}/api/public/user/verifyEmail`,
      {
        mail,
        code
      },
    );
    return response.data;
  } catch (e) {
    return '';
  }
};

export const confirmForgetPasswordLink = async (_id: string, secret: string) => {
  try {
    const response = await axios.post(
      `${API_ENDPOINT}/api/public/user/confirmForgetLink`,
      {
        _id,
        secret
      },
    );
    return response.data;
  } catch (e) {
    return '';
  }
};

export const upgradePassword = async (_id: string, password: string) => {
  try {
    const response = await axios.post(
      `${API_ENDPOINT}/api/public/user/upgradePassword`,
      {
        _id,
        password
      },
    );
    return response.data;
  } catch (e) {
    return '';
  }
};


export const getPlanData = async () => {
  try {
    const response = await axiosApi.get('api/private/plan/fetchPlans');
    console.log("Fetched plans:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching plans:", error);
    return null;
  }
};

export const updatePlanData = async (_id: string, data: any) => {
  try {
    const response = await axiosApi.post('api/private/plan/updatePlan', {
      planId: _id,
      data: data
    });
    console.log("Updated plan:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error updating plan:", error);
    return null;
  }
};
export const createUserByAdmin = async (data:object) => {
  try {
    console.log("createUserByAdmin data:", data);
    const response = await axiosApi.post('api/private/user/createUserByAdmin', data);
    return response.data;
  } catch (error: any) {
    console.error("Error creating user by admin:", error);
    if (error.response?.data) {
      return error.response.data;
    }
    throw error;
  }
};

export const getGeneralSetting = async () => {
  try {
    const response = await axiosApi.get('api/private/system/getGeneralSetting');
    console.log("Fetched getGeneralSetting:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching general setting:", error);
    return [];
  }
}

export const getSecuritySetting = async () => {
  try {
    const response = await axiosApi.get('api/private/system/getSecuritySetting');
    console.log("Fetched getSecuritySetting:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching security setting:", error);
    return [];
  }
}

export const getDataSetting = async () => {
  try {
    const response = await axiosApi.get('api/private/system/getDataSetting');
    console.log("Fetched getDataSetting:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching data setting:", error);
    return [];
  }
}

export const getNoticeSetting = async () => {
  try  {
    const response = await axiosApi.get("api/private/system/getNoticeSetting");
    console.log("Fetched getNoticeSetting:", response.data);
    return response.data;
  } catch (error) { 
    console.error("Error fetching notice settings:", error);
    return { data: [] };
  }
}

export const updateNoticeSetting = async (data: any) => {
  try {
    const response = await axiosApi.post("api/private/system/updateNoticeSetting", {
      data
    });
    console.log("Updated noticeSetting:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error updating notice settings:", error)
  }
}

export const getApiKeys = async () => {
  try {
    const response = await axiosApi.get("api/private/system/getApiKeys");
    console.log("Fetched getApiKeys:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching api keys:", error)
  }
}

export const getApiLimit = async () => {
  try {
    const response = await axiosApi.get("api/private/system/getApiLimit");
    console.log("Fetched getApiLimit:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching api limit:", error)
  }
}

export const updateApiLimit = async () => {
  try {
    const response = await axiosApi.post("api/private/system/updateApiLimit");
    console.log("Updated ApiLimit:", response.data);
    return response.data;
  } catch (error) {

  }
}

export const getUserPermissions = async (userId: string) => {
  try {
    const response = await axiosApi.get("api/public/user/getPermissions?userId="+userId);
    console.log("get User Permissions;", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching api limit:", error);
    return {};
  } 
}

export const getSubAccounts = async (userId: string) => {
  try {
    const response = await axiosApi.get("api/public/user/getSubAccounts?userId="+userId);
    console.log("get sub accounts:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching sub accounts:", error);
    return [];
  }
}

export const createSubAccount = async (data: any) => {
  try {
    const response = await axiosApi.post("api/public/user/createSubAccount", {
      data
    })

    if (response) {
      return response.data;
    }
  } catch (error: any) {
    console.error("Error creating sub account:", error);
    if (error.response?.data?.message === "exist") {
      throw new Error('このメールアドレスは既に使用されています');
    } else if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    } else {
      throw new Error('サブアカウントの作成に失敗しました');
    }
  }
}

export const getSubAccountById = async (id: string) => {
  try {
    const response = await axiosApi.get(`api/public/user/getSubAccount/${id}`);
    console.log("get sub account by id:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching sub account:", error);
    return null;
  }
}

export const updateSubAccount = async (id: string, data: any) => {
  try {
    const response = await axiosApi.put(`api/public/user/updateSubAccount/${id}`, {
      data
    })

    if (response) {
      return response.data;
    }
  } catch (error) {
    console.error("Error updating sub account:", error);
    throw error;
  }
}

export const deleteSubAccount = async (id: string) => {
  try {
    const response = await axiosApi.delete(`api/public/user/deleteSubAccount/${id}`);

    if (response) {
      alert("Subaccount deleted successfully!");
      return response.data;
    }
  } catch (error) {
    console.error("Error deleting sub account:", error);
    throw error;
  }
}

export const getStores = async () => {
  try {
    const response = await axiosApi.get('api/private/store/fetchStores');
    console.log("Fetched stores:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching stores:", error);
    return null;
  }
};

export const getStoreDaySettings = async (storeId: any) => {
  try {
    const response = await axiosApi.get('api/private/store/getStoreDays?storeId=' + storeId);
    console.log("GetStoreDay:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching storeDays:", error);
    return null;
  }
};

export const updateStore = async (storeId: string, data: any) => {
  try {
    console.log("updateStore data:", data);
    const response = await axiosApi.put(`api/private/store/updateStore/${storeId}`, data);
    console.log("Updated store:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error updating store:", error);
    return null;
  }
};

export const getUserById = async (userId: string) => {
  try {
    console.log("user ID", userId)
    const response = await axiosApi.get(`api/public/user/${userId}`);
    console.log("Fetched user data:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching user:", error);
    return null;
  }
};

export const updateUserByAdmin = async (userId: string, data: object) => {
  try {
    const response = await axiosApi.put(`api/public/user/updateUserByAdmin/${userId}`, data);
    return response.data;
  } catch (error) {
    console.error("Error updating user:", error);
    return null;
  }
};

export const deleteUserByAdmin = async (userId: string) => {
  try {
    const response = await axiosApi.delete(`api/public/user/deleteUserByAdmin/${userId}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting user:", error);
    return null;
  }
};

export const getReviews = async (params: {
  storeId?: string;
  surveyId?: string;
  platform?: string;
  rating?: string;
  replyStatus?: string;
  page?: number;
  limit?: number;
}) => {
  try {
    const queryParams = new URLSearchParams();
    
    if (params.storeId) queryParams.append('storeId', params.storeId);
    if (params.surveyId) queryParams.append('surveyId', params.surveyId);
    if (params.platform) queryParams.append('platform', params.platform);
    if (params.rating) queryParams.append('rating', params.rating);
    if (params.replyStatus) queryParams.append('replyStatus', params.replyStatus);
    if (params.page) queryParams.append('page', params.page.toString());
    if (params.limit) queryParams.append('limit', params.limit.toString());
    
    const response = await axiosApi.get(`api/private/reviews?${queryParams.toString()}`);
    console.log("Fetched reviews:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return null;
  }
};