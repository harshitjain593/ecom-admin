// actions/auths.js
import axios from 'axios';
import { toast } from 'react-toastify';
const server_url = import.meta.env.VITE_APP_SERVER_URL;

export const loginUser = (userData) => async (dispatch) => {
  try {
    debugger
    const response =  await axios.post(`${server_url}/admin/auth/login`, userData);
    console.log(response, "response");

    if (response.data.code === 1) {
      const { token, isUserExist, role } = response.data.result;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(isUserExist)); // Store user data
      localStorage.setItem('role', JSON.stringify(role)); // Store role data
      console.log(localStorage, token, isUserExist, role);// Store user data as a string

      console.log(localStorage,token)
      dispatch({ type: 'LOGIN_SUCCESS', payload: response.data });
      toast.success(response.data.message);
      return response.data;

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
      console.log('Error', error.message);
      toast.error('An error occurred');
    }
    return null;

  }
};




const handleAddOffer = async (e) => {
  e.preventDefault();
  try {
    const couponData = { offerName, discount, expiryDate };
    const addedCoupon = await addCoupon(couponData);
    console.log('Offer Added:', addedCoupon);
    setOfferName('');
    setDiscount('');
    setExpiryDate('');
    setModalVisible(false);
    // Optionally, fetch updated list of coupons or update state
  } catch (error) {
    console.error('Failed to add offer:', error);
    // Handle error as needed, e.g., show error message to user
  }
};
