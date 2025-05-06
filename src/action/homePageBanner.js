import { toast } from 'react-toastify';
import axios from 'axios';
console.log("Server URL:",import.meta.env.VITE_APP_SERVER_URL);

const server_url = import.meta.env.VITE_APP_SERVER_URL;

export const addHomeBanner = (image) => async (dispatch) => {
  try {
    
    console.log(image,"prod")
    const formData = new FormData();
    for (const key in image) {
      formData.append(key, image[key]);
    }

    const response = await axios.post(`${server_url}/admin/banner/home-page-banner`, image, {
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

export const getHomeBanner = async () => {
  try {
    
    const response = await axios.get(`${server_url}/admin/banner/home-banner`);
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

export const deleteHomeBanner = async(Id) => {
  try {
    const response = await axios.delete(`${server_url}/admin/banner/delete-home-banner/${Id}`);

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

export const updateHomeBanner = async(Id, image,status)  => {
  try {
debugger
    const formData = new FormData();
    for (const key in image) {
      formData.append(key, image[key]);
    }

    const response = await axios.put(`${server_url}/admin/banner/update-home-banner/${Id}`,image, {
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
export const updateHomeBannerStatus = async(Id,status)  => {
  try {
    debugger
console.log(status)
    const response = await axios.put(`${server_url}/admin/banner/update-home-banner-status/${Id}`,{status});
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
