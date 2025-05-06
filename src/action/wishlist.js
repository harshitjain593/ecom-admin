import { toast } from 'react-toastify';
import axios from 'axios';
console.log("Server URL:",import.meta.env.VITE_APP_SERVER_URL);

const server_url = import.meta.env.VITE_APP_SERVER_URL;

export const getWishlist = async(query) => {

    try {
        const token = localStorage.getItem('token');

      const response = await axios.get(`${server_url}/mobileApi/wishlist/wishlists?page=${query.page}&limit=${query.entries}&search=${query.search}&fromDate=${query.fromDate}&toDate=${query.toDate}`, {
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