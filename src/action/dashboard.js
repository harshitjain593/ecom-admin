import { toast } from 'react-toastify';
import axios from 'axios';
console.log("Server URL:",import.meta.env.VITE_APP_SERVER_URL);

const server_url = import.meta.env.VITE_APP_SERVER_URL;

export const dashboard = async(query) => {

    try {
      
        const token = localStorage.getItem('token');

      const response = await axios.get(`${server_url}/admin/report/dashboard`, {
        headers: {
          'Authorization':token
        },
       
      });
      console.log(response,"res")
      if (response.data.code === 1) {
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