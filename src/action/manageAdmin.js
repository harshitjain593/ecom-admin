import { toast } from 'react-toastify';
import axios from 'axios';
console.log("Server URL:",import.meta.env.VITE_APP_SERVER_URL);

const server_url = import.meta.env.VITE_APP_SERVER_URL;

export const addAdmin = async(image) => {
  try {
    debugger
    const token = localStorage.getItem('token');

    const response = await axios.post(`${server_url}/admin/auth/register`, image, {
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

export const getAllAdmin = async(query) => {

  try {
    const token = localStorage.getItem('token');

    const response = await axios.get(`${server_url}/admin/auth/all-admins?page=${query.page}&limit=${query.entries}&search=${query.search}&fromDate=${query.fromDate}&toDate=${query.toDate}`,{
        headers: {
            'Authorization':token
          },
    });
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


export const deleteAdmin = async(Id) => {
  try {
    const token = localStorage.getItem('token');

    const response = await axios.delete(`${server_url}/admin/auth/admin/${Id}`,{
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

export const updateAdmin = async (Id, data) => {
  try {
    debugger
    const token = localStorage.getItem('token');
    
    const response = await axios.put(`${server_url}/admin/auth/admin/${Id}`, data, {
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