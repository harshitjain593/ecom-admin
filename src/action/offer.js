import { toast } from 'react-toastify';
import axios from 'axios';
console.log("Server URL:",import.meta.env.VITE_APP_SERVER_URL);

const server_url = import.meta.env.VITE_APP_SERVER_URL;

export const addOffer = async(image) => {
  try {
    debugger
    const token = localStorage.getItem('token');

    const response = await axios.post(`${server_url}/admin/coupon/add-coupon`, image, {
      headers: {
        'Authorization':token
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

export const getOffer = async(query) => {

  try {
    const response = await axios.get(`${server_url}/admin/coupon/coupons?page=${query.page}&search=${query.search}&fromDate=${query.fromDate}&toDate=${query.toDate}`);
    if (response.data.code === 1) {
      // toast.success(response.data.message)
      return response.data
    } else {
      toast.error(response.data.message);
      return null
    }
  } catch (error) {
    console.log(error)
    if (error.response) {
      toast.error(error.response.data.message || 'An error occurred');
    } else if (error.request) {
      toast.error('No response received from server');
    } else {
      toast.error('An error occurred');
    }
  }
};


export const deleteOffer = async(Id) => {
  try {
    const token = localStorage.getItem('token');

    const response = await axios.delete(`${server_url}/admin/coupon/coupon/${Id}`,{
        headers: {
            'Authorization': token,
          },
    });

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

export const updateOffer = async (Id, data) => {
  try {
    const token = localStorage.getItem('token');
    
    const response = await axios.put(`${server_url}/admin/coupon/coupon/${Id}`, data, {
      headers: {
        'Authorization': token, 
        'Content-Type': 'application/json'
      }
    });

    console.log(response);
    if (response.data.code === 1) {
      toast.success(response.data.message);
      return response.data;
    } else {
      toast.error(response.data.message);
      return null;
    }
  } catch (error) {
    console.log(error);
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
  export const updateStatus = async(Id,status)  => {
    try {
        const token = localStorage.getItem('token');
        const response = await axios.put(`${server_url}/admin/coupon/coupon-status/${Id}`,{status:status},{
            headers: {
              'Authorization': token,
            },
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
  
