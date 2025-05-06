import { toast } from 'react-toastify';
import axios from 'axios';
console.log("Server URL:",import.meta.env.VITE_APP_SERVER_URL);

const server_url = import.meta.env.VITE_APP_SERVER_URL;

export const addCategory = async(image) => {
  try {
    debugger
    console.log(image,"prod")
    const formData = new FormData();
    for (const key in image) {
      formData.append(key, image[key]);
    }
    const token = localStorage.getItem('token');

    const response = await axios.post(`${server_url}/admin/category/add-category`, image, {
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

export const getCategory = (query) => async (dispatch) => {

  try {
    const response = await axios.get(`${server_url}/admin/category/category-list?page=${query.page}&search=${query.search}&fromDate=${query.fromDate}&toDate=${query.toDate}`);
    if (response.data.code === 1) {
      dispatch({ type: 'CATEGORY_LIST', payload: response.data.result.category });
      dispatch({ type: 'Total_Category', payload: response.data.result.totalPages });
      dispatch({ type: 'TotalCategory', payload: response.data.result.totalcategory });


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

export const Category = async()  => {

  try {
    const response = await axios.get(`${server_url}/admin/category/category`);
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

export const deleteCateory = async(Id) => {
  try {
    const token = localStorage.getItem('token');

    const response = await axios.delete(`${server_url}/admin/category/delete-category/${Id}`,{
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

export const updateCategory = async (Id, categoryData) => {
    try {
      debugger;
      const formData = new FormData();
      formData.append('name', categoryData.name);
  
      // Append image if present
      if (categoryData.image) {
        formData.append('image', categoryData.image);
      }
  
      console.log(formData);
      const token = localStorage.getItem('token');
  
      const response = await axios.put(`${server_url}/admin/category/update-category/${Id}`, formData, {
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

  export const updateStatus = async(Id,status)  => {
    try {
        const token = localStorage.getItem('token');
        const response = await axios.put(`${server_url}/admin/category/update-category-status/${Id}`,{status:status},{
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
  
