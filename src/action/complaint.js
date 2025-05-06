import { toast } from 'react-toastify';
import axios from 'axios';
console.log("Server URL:",import.meta.env.VITE_APP_SERVER_URL);

const server_url = import.meta.env.VITE_APP_SERVER_URL;

export const getComplaint = async(query) => {

    try {
        const token = localStorage.getItem('token');

      const response = await axios.get(`${server_url}/mobileApi/complaint/complaints?page=${query.page}&limit=${query.limit}&search=${query.search}&fromDate=${query.fromDate}&toDate=${query.toDate}`, {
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

  export const updateStatus = async(Id,data)  => {
    try {
        debugger
        const token = localStorage.getItem('token');
        const response = await axios.put(`${server_url}/mobileApi/complaint/update-complaint/${Id}`,{resolution:data},{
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

  export const updateComplaintStatus = async(Id,status)  => {
    try {
        debugger
        const token = localStorage.getItem('token');
        const response = await axios.put(`${server_url}/mobileApi/complaint/update-complaint/${Id}`,{status:status},{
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