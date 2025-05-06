import { toast } from 'react-toastify';
import axios from 'axios';
console.log("Server URL:",import.meta.env.VITE_APP_SERVER_URL);

const server_url = import.meta.env.VITE_APP_SERVER_URL;

export const addForgetPasswordBanner = (image) => async (dispatch) => {
  try {
    
    console.log(image,"prod")
    const formData = new FormData();
    for (const key in image) {
      formData.append(key, image[key]);
    }

    const response = await axios.post(`${server_url}/admin/banner/forget-password-banner`, image, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    if (response.data.code === 1) {

      toast.success(response.data.message);
      return response.data;
    } else {
      toast.error(response.data.message);
      return null;
    }
  } catch (error) {
    if (error.response) {
      toast.error(error.response.data.message || 'An error occurred');
      return null;
    } else if (error.request) {
      toast.error('No response received from server');
      return null;
    } else {
      toast.error('An error occurred');
      return null;
    }
  }
};

export const getForgetPasswordBanner = async () => {
  try {
    const response = await axios.get(`${server_url}/admin/banner/forget-password-banner`);
    if (response.data.code === 1) {
      // toast.success(response.data.message)
      return response.data
    } else {
      toast.error(response.data.message);
      return null
    }
  } catch (error) {
    if (error.response) {
      toast.error(error.response.data.message || 'An error occurred');
    } else if (error.request) {
      toast.error('No response received from server');
    } else {
      toast.error('An error occurred');
    }
  }
};

export const deleteForgetPasswordBanner = async(Id) => {
  try {
    const response = await axios.delete(`${server_url}/admin/banner/forget-password-banner/${Id}`);

    if (response.data.code === 1) {
      toast.success(response.data.message);
      return response.data
    } else {
      toast.error(response.data.message);
      return null
    }
  } catch (error) {
    if (error.response) {
      toast.error(error.response.data.message || 'An error occurred');
      return null;
    } else if (error.request) {
      toast.error('No response received from server');
      return null;
    } else {
      toast.error('An error occurred');
    }
  }
};

export const updateForgetPasswordBanner = (Id, image) => async (dispatch) => {
  try {
    debugger
    console.log(Id,image,"uh")
    const formData = new FormData();
    for (const key in image) {
      formData.append(key, image[key]);
    }

    const response = await axios.put(`${server_url}/admin/banner/forget-password-banner/${Id}`, image, {
      headers: {
        'Content-Type': 'multipart/form-data',
      } 
    });
    console.log(response)
    if (response.data.code === 1) {
      toast.success(response.data.message);
      return response.data;
    } else {
      toast.error(response.data.message);
      return null;
    }
  } catch (error) {
    console.log(error)
    if (error.response) {
      toast.error(error.response.data.message || 'An error occurred');
      return null;
    } else if (error.request) {
      toast.error('No response received from server');
      return null;
    } else {
      toast.error('An error occurred');
      return null;
    }
  }
};
