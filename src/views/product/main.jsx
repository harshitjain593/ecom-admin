import React, { useCallback, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  getProductList,
  deleteProduct,
  updateProduct,
  AddNewProduct,
} from '../../action/productAction'
import { Category } from '../../action/catgory'
import { getSubCategory } from '../../action/subCategory'
import {CModal,CModalHeader,CModalBody,CModalFooter,CButton,CRow,CCol,CFormInput,CCard,CCardBody,CForm,CContainer,CModalTitle,CFormLabel,CCardHeader,CFormSelect,} from '@coreui/react'

import CIcon from '@coreui/icons-react'
import { cilNoteAdd, cilPencil, cilPlus, cilTrash } from '@coreui/icons'
import '../../scss/addProduct.scss'
import Pagination from '../pagination/pagination'
import AddProduct from './addProduct'
import EditProduct from './editProduct'
const Product = () => {
  const [page, setPage] = useState(1)
  const [ItemList, setItemList] = useState([])
  const [TotalPage, setTotalPages] = useState([])
  const [totalProduct,setTotalProduct]=useState([])
  const [query, setQuery] = useState({page: page,search: '',fromDate:"",toDate:'',category:'',subcategory:'',sortByPrice:'',limit:10})
  const [addProductModalVisible, setAddProductModalVisible] = useState(false)
  const [editProductModalVisible, setEditProductModalVisible] = useState(false)
  const [categories, setCategories] = useState([])
  const [subcategories, setSubcategories] = useState([])
  const [product,setProduct]=useState({})
  
  useEffect(() => {
    fetchProduct(query)
  }, [query])

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await Category()
        if (response && response.code === 1) {
          setCategories(response.result.category)
        } else {
          console.error('Failed to fetch categories')
        }
      } catch (error) {
        console.error('Error fetching categories:', error)
      }
    }

    fetchCategories()
  }, [product])

  const fetchProduct = async () => {
    const response = await getProductList(query)
    if (response) {
      setItemList(response.result.products)
      setTotalPages(response.result.totalPages)
      setTotalProduct(response.result.totalProducts)
    }
  }
  const handleCategoryChange = (categoryId) => {
    const selectedCategory = categories.find((category) => category.name === categoryId)
    setSelectedCategory(categoryId)
    setFormData((prevFormData) => ({
      ...prevFormData,
      category: categoryId,
      sub_category: '',
    }))

    if (selectedCategory) {
      setSubcategories(selectedCategory.subcategories)
    } else {
      setSubcategories([])
    }
  }

  const handleDelete = async (productId) => {
    const response = await deleteProduct(productId)
    if (response) {
      fetchProduct(query)
    }
  }

  const handleEdit = (product) => {
    setProduct(product);
    setEditProductModalVisible(true);
}

  const handleEntriesChange = (e) => {
    setQuery({ ...query, page: 1, entries: parseInt(e.target.value, 10) })
  }

  const handlePageChange = (newPage) => {
    setPage(newPage)
    setQuery({ ...query, page: newPage });
  };

  const resetFilters = () => {
    setQuery({page: 1, search: "",fromDate: "",toDate: "",limit: 10 ,sortByPrice:'',category:''});
  };
 
  return (
    <>
      <h2>All Products</h2>
      <div className="d-flex justify-content-between align-items-center flex-wrap p-3 bg-light border rounded">
      <div className="button-group d-flex align-items-center mb-3 mb-md-0">
        <button className="btn btn-outline-primary me-2 mb-2">COPY</button>
        <button className="btn btn-outline-primary me-2 mb-2">CSV</button>
        <button className="btn btn-outline-primary me-2 mb-2">EXCEL</button>
        <button className="btn btn-outline-primary me-2 mb-2">PDF</button>
        <button className="btn btn-outline-primary mb-2">PRINT</button>
      </div>
      <div className="d-flex align-items-center mb-3 mb-md-0 flex-wrap">
        <div className="me-3 mb-3 mb-md-0">
          <CFormSelect
            custom
            name="category"
            id="category"
            value={query.category}
            onChange={(e) => setQuery({ ...query, category: e.target.value })}
          >
            <option value="">Select Category</option>
            {categories.map((category) => (
              <option key={category.name} value={category.name}>
                {category.name}
              </option>
            ))}
          </CFormSelect>
        </div>
        <div className="me-3 mb-3 mb-md-0">
          <CFormSelect
            custom
            id="sortByPrice"
            value={query.sortByPrice}
            onChange={(e) => setQuery({ ...query, sortByPrice: e.target.value })}
          >
            <option value="">Sort By Price</option>
            <option value="low">Low to High</option>
            <option value="high">High to Low</option>
          </CFormSelect>
        </div>
        <div className="me-3 mb-3 mb-md-0">
          <label className="me-2">
            {/* From: */}
            <input
              type="date"
              className="form-control"
              value={query.fromDate}
              onChange={(e) => setQuery({ ...query, fromDate: e.target.value })}
            />
          </label>
          <label>
            {/* To: */}
            <input
              type="date"
              className="form-control"
              value={query.toDate}
              onChange={(e) => setQuery({ ...query, toDate: e.target.value })}
            />
          </label>
        </div>
        <div className="me-3 mb-3 mb-md-0">
          <input
            type="text"
            className="form-control"
            placeholder="Search"
            value={query.search}
            onChange={(e) => setQuery({ ...query, search: e.target.value })}
          />
        </div>
        <CButton
          color="secondary"
          className="me-3 mb-3 mb-md-0"
          onClick={resetFilters}
        >
          Reset
        </CButton>
        <button
          className="btn btn-warning text-white mb-3 mb-md-0"
          style={{
            padding: '8px 10px',
          }}
          onClick={() => {
            setAddProductModalVisible(true);
            setFormData('');
          }}
        >
          + Product
        </button>
      </div>
    </div>

      <div className="table-responsive">
      <table id="example" class="table table-striped w-100">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Sub Category</th>
              <th> MRP Price</th>
              <th>Selling Price</th>
              <th>Stock Quantity</th>
              <th>Material</th>
              <th>Color</th>
              <th >Image</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
          {ItemList.length > 0 ? (

            ItemList.map((product, index) => (
              <tr key={product.id}>
                <td>{(page - 1) * 10 + index + 1}</td>
                <td>{product.product_name}</td>
                <td>{product.category}</td>
                <td>{product.sub_category}</td>
                <td>{product.mrp_price} </td>
                <td>{product.selling_price}</td>
                <td>{product.stock_quantity}</td>
                <td>{product.material}</td>
                <td>{product.color}</td>
                <td><img src={product.productImage} alt="Product" width="40" height="40" /></td>
                <td>
                  <CButton onClick={() => handleEdit(product)} style={{ display: 'flex ' }}>
                    <CIcon icon={cilPencil} style={{ color: 'blue' }} />
                  </CButton>
                  <CButton onClick={() => handleDelete(product._id)}>
                    <CIcon icon={cilTrash} style={{ color: 'red' }} />
                  </CButton>
                </td>
              </tr>
            ))): (
              <tr>
              <td colSpan="11" className="text-center">
                Record not found
              </td>
            </tr>
            )}
          </tbody>
        </table>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: '20px',
        }}
      >
        <div className="entries-info d-flex">
          <strong>Showing {query.page === 1 ? 1 : (query.page - 1) * query.limit + 1} to {Math.min(query.page * query.limit, totalProduct)} of {totalProduct} entries</strong>
        </div>
        <div style={{ marginLeft: 'auto' }}>
          <span>Show</span>
          <select value={query.limit} style={{ marginLeft: '5px' }}onChange={(e) => setQuery({ ...query, limit: e.target.value })}
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
          <span>entries</span>
        </div>
      </div>
         <Pagination
        currentPage={page}
        totalPages={TotalPage}
        onPageChange={handlePageChange}
      />
      {addProductModalVisible && (
  <AddProduct
    addProductModalVisible={addProductModalVisible}
    setAddProductModalVisible={setAddProductModalVisible}
    categories={categories} 
    subcategories={subcategories}
    fetchProduct={fetchProduct}
    query={query}
  />
)}

{editProductModalVisible && (
  <EditProduct
    editProductModalVisible={editProductModalVisible}
    setEditProductModalVisible={setEditProductModalVisible}
    product={product}
    fetchProduct={fetchProduct}
    query={query}
    categories={categories} 
    subcategories={subcategories} 
  />
)}

    </>

  )
}

export default Product
