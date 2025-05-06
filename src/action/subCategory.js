import { toast } from 'react-toastify';
import axios from 'axios';
console.log("Server URL:",import.meta.env.VITE_APP_SERVER_URL);

const server_url = import.meta.env.VITE_APP_SERVER_URL;

export const addSubCategory = async(image) => {
  try {
    debugger
    console.log(image,"prod")
    const formData = new FormData();
    for (const key in image) {
      formData.append(key, image[key]);
    }
    const token = localStorage.getItem('token');

    const response = await axios.put(`${server_url}/admin/category/add-subcategory`, image, {
      headers: {
        'Content-Type': 'multipart/form-data',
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

export const getSubCategory = async(query) => {

  try {
    const response = await axios.get(`${server_url}/admin/category/sub-category?page=${query.page}&search=${query.search}&fromDate=${query.fromDate}&toDate=${query.toDate}`);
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



export const deleteSubCateory = async (Id, name) => {
    try {
      const token = localStorage.getItem('token');
  
      const response = await axios({
        method: 'delete',
        url: `${server_url}/admin/category/categories/${Id}`,
        headers: {
          'Authorization': token,
        },
        data: {
          name: name  // Ensure 'name' is defined and passed correctly here
        }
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
      } else if (error.request) {
        toast.error('No response received from server');
      } else {
        toast.error('An error occurred');
      }
      return null;
    }
  };
  

export const updateSubCategory = async (Id, data) => {
    try {
      debugger;

      const token = localStorage.getItem('token');
  
      const response = await axios.put(`${server_url}/admin/category/categories/${Id}`, data, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': token,
        },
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

  export const updateStatus = async(Id,status,categoryName)  => {
    try {
        const token = localStorage.getItem('token');
        const response = await axios.put(`${server_url}/admin/category/update-subcategory-status/${Id}`,{status:status,categoryName:categoryName},{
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
  
