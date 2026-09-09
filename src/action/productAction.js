import { toast } from 'react-toastify';
import axios from 'axios';
console.log("Server URL:",import.meta.env.VITE_APP_SERVER_URL);

const server_url = import.meta.env.VITE_APP_SERVER_URL;

const withSizesPayload = (productData) => {
  const payload = { ...productData };
  if (Array.isArray(payload.sizes)) {
    payload.sizes = JSON.stringify(payload.sizes);
  }
  return payload;
};

export const AddNewProduct = async(productData) => {
  try {
    debugger
    console.log(productData,"prod", typeof(productData))
    // const formData = new FormData();
    // for (const key in productData) {
    //   formData.append(key, productData[key]);
    // }

    const response = await axios.post(`${server_url}/admin/product/add-product`, withSizesPayload(productData), {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    if (response.data.code === 1) {

      toast.success(response.data.message);
      return response.data;
      // Optional: Dispatch some action on success
    } else {
      toast.error(response.data.message);
      return null;
    }
  } catch (error) {
    console.log(error,"error")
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

export const getProductList = async (query) => {
  try {
    const response = await axios.get(`${server_url}/admin/product/products?page=${query.page}&fromDate=${query.fromDate}&toDate=${query.toDate}&search=${query.search}&price=${query.sortByPrice}&category=${query.category}&limit=${query.limit}`);
    console.log(response,"res")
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

export const getProduct = async (query) => {
  try {
    const response = await axios.get(`${server_url}/admin/product/products?page=1}`);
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

export const deleteProduct = async(productId) => {
  try {
    const response = await axios.delete(`${server_url}/admin/product/delete-product/${productId}`);

    if (response.data.code === 1) {
      toast.success(response.data.message)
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
      toast.error('An error occurred');
    }
  }
};

export const updateProduct = async(productId, updatedFormData) => {
  try {
    console.log(updatedFormData,"form data for  the api")
    const payload = withSizesPayload(updatedFormData);
    const formData = new FormData();
    for (const key in payload) {
      formData.append(key, payload[key]);
    }

    const response = await axios.put(`${server_url}/admin/product/product/${productId}`, payload, {
      headers: {
        'Content-Type': 'multipart/form-data',
      } // <- Closing parenthesis was missing here
    });
    if (response.data.code === 1) {
      toast.success(response.data.message);
       return response.data
    } else {
      toast.error(response.data.message);
      return null;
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

export const updateColor = async(productId, updatedFormData) => {
  try {
    debugger
    console.log(productId,updatedFormData,"form data for  the api")
    const token = localStorage.getItem('token');

    const response = await axios.put(`${server_url}/admin/product/update-product-color/${productId}/${updatedFormData._id}`, updatedFormData, {
      headers: {
        'Authorization':token,
        'Content-Type': 'multipart/form-data',
      } // <- Closing parenthesis was missing here
    });
    if (response.data.code === 1) {
      toast.success(response.data.message);
       return response.data
    } else {
      toast.error(response.data.message);
      return null;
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

export const AddNewVariant = async(productId, updatedFormData) => {
  try {
    debugger
    console.log(productId,updatedFormData)
    const token = localStorage.getItem('token');

    const response = await axios.post(`${server_url}/admin/product/product-color/${productId}`, updatedFormData, {
      headers: {
        'Authorization':token,
        'Content-Type': 'multipart/form-data',
      }
    });
    if (response.data.code === 1) {
      toast.success(response.data.message);
       return response.data
    } else {
      toast.error(response.data.message);
      return null;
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

export const deleteColorVariant = async(productId,colorId) => {
  try {
    const token = localStorage.getItem('token');

    const response = await axios.delete(`${server_url}/admin/product/delete-product-color/${productId}/${colorId}`, {
      headers: {
        'Authorization':token,
      }
    });

    if (response.data.code === 1) {
      toast.success(response.data.message)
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
      toast.error('An error occurred');
    }
  }
};