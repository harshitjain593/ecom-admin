import { toast } from 'react-toastify';
import axios from 'axios';
console.log("Server URL:",import.meta.env.VITE_APP_SERVER_URL);

const server_url = import.meta.env.VITE_APP_SERVER_URL;

export const getOrders = async(query) => {

    try {
        const token = localStorage.getItem('token');

      const response = await axios.get(`${server_url}/admin/order/orders-list?page=${query.page}&limit=${query.limit}&search=${query.search}&fromDate=${query.fromDate}&toDate=${query.toDate}`, {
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

export const updateOrderStatus = async(orderId, status) => {
  try {
    const token = localStorage.getItem('token');
    
    const response = await axios.put(`${server_url}/mobileApi/order/update-order-status/${orderId}`, { 
      status: status
    }, {
      headers: {
        'Authorization': token,
        'Content-Type': 'application/json'
      },
    });
    
    if (response.data.code === 1) {
      toast.success(response.data.message || 'Order status updated successfully');
      return response.data;
    } else {
      toast.error(response.data.message || 'Failed to update order status');
      return null;
    }
  } catch (error) {
    console.log('Error updating order status:', error);
    
    if (error.response) {
      toast.error(error.response.data.message || 'An error occurred while updating order status');
    } else if (error.request) {
      toast.error('No response received from server');
    } else {
      toast.error('An error occurred');
    }
    return null;
  }
};