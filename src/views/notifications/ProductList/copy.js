import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  getProductList,
  deleteProduct,
  updateProduct,
  AddNewProduct,
} from '../../../action/productAction'
import { Category } from '../../../action/catgory'
import { getSubCategory } from '../../../action/subCategory'
import {CModal,CModalHeader,CModalBody,CModalFooter,CButton,CRow,CCol,CFormInput,CCard,CCardBody,CForm,CContainer,CModalTitle,CFormLabel,CCardHeader,CFormSelect,CIcon} from '@coreui/react'

import CIcon from '@coreui/icons-react'
import { cilNoteAdd, cilPencil, cilPlus, cilTrash } from '@coreui/icons'
import '../../../scss/addProduct.scss'
import Pagination from '../../pagination/pagination'
const ProductList = () => {
  const dispatch = useDispatch()
  const [page, setPage] = useState(1)
  const [errors, setErrors] = useState({})

  const [ItemList, setItemList] = useState([])
  const [TotalPage, setTotalPages] = useState([])
  const [totalProduct,setTotalProduct]=useState([])
  const [colorModals, setColorModals] = useState([
    { colorName: '', productName: '', product_image: '', product_image_preview: '', imageGallery: [], imageGalleryPreviews: [] },
  ])
  const [query, setQuery] = useState({page: page,search: '',fromDate:"",toDate:'',category:'',subcategory:'',sortByPrice:'',limit:10})
  const [addProductModalVisible, setAddProductModalVisible] = useState(false)
  const [categories, setCategories] = useState([])
  const [subcategories, setSubcategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('')
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    product_name: '',
    description: '',
    mrp_price: '',
    selling_price: '',
    SKU: '',
    stock_quantity: '',
    category: '',
    sub_category: '',
    productImage: '',
    image_gallery: '',
    tag_keywords: '',
    url_slug: '',
    seo_title: '',
    seo_description: '',
    brand: '',
    weight: '',
    dimensions: '',
    material: '',
    care_instruction: '',
    return_policy: '',
    shipping_option: '',
    color: '',
    image_gallery: [],
    salesPackage:'',
    netQuantity:''
  })
  const [currentProductId, setCurrentProductId] = useState(null)
  const [productImagePreview, setProductImagePreview] = useState(null)
  const [imagePreviews, setImagePreviews] = useState([])
  const [editColorModalVisible, setEditColorModalVisible] = useState(false);
  const [currentColorIndex, setCurrentColorIndex] = useState(null);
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
  }, [])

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
    console.log(product, "product");

    const updatedColorModals = product.colorOption.map((option) => ({
      ...option,
      product_image_preview: option.product_image,
      imageGalleryPreviews: option.imageGallery.map((img) => img),
    }));

    let updatedFormData = {
      ...product,
      productImagePreview: product.productImage,
      imageGalleryPreviews: product.image_gallery.map((img) => img), 
    };

    setProductImagePreview(updatedFormData.productImagePreview);
    setImagePreviews(updatedFormData.imageGalleryPreviews); 
    setFormData(updatedFormData);
    setColorModals(updatedColorModals);
    setCurrentProductId(product._id);
    setAddProductModalVisible(true);
}


  const handleChange = (e) => {
    const { name, value, files } = e.target
    if (files) {
      setFormData({
        ...formData,
        [name]: files[0],
      })
      if (name === 'productImage') {
        setProductImagePreview(URL.createObjectURL(files[0]))
      }
      if (name === 'image_gallery') {
        const previews = Array.from(files).map((file) => URL.createObjectURL(file))
        setImagePreviews(previews)
      }
    } else {
      setFormData({
        ...formData,
        [name]: value,
      })
    }
  }

  const handleEntriesChange = (e) => {
    setQuery({ ...query, page: 1, entries: parseInt(e.target.value, 10) })
  }

  const handleSubmit = async () => {
    const dataToSubmit = {
      ...formData,
      colorOptions: colorModals,
    }
    const result = await updateProduct(currentProductId, dataToSubmit)
    if (result) {
      fetchProduct(query)
      setAddProductModalVisible(false)
    }
  }

  const handleAddProductChange = (e) => {
    const { name, files } = e.target
    if (files && files.length > 0) {
      const newFiles = Array.from(files)

      const newPreviews = newFiles.map((file) => URL.createObjectURL(file))

      setImagePreviews((prevPreviews) => [...prevPreviews, ...newPreviews])
      setFormData((prevFormData) => ({
        ...prevFormData,
        [name]:
          prevFormData[name] instanceof Array
            ? [...prevFormData[name], ...newFiles]
            : [...newFiles],
      }))
    } else {
      setFormData({
        ...formData,
        [name]: e.target.value,
      })
    }
  }

  const handlePageChange = (newPage) => {
    setPage(newPage)
    setQuery({ ...query, page: newPage });
  };

  const handleAddProductSubmit = async (e) => {
    setIsLoading(true);

    e.preventDefault()

    const validationErrors = {}

    if (!formData.product_name) {
      validationErrors.product_name = 'Product Name is required'
    }
    if (!formData.description) {
      validationErrors.description = 'Description is required'
    }
    if (!formData.mrp_price) {
      validationErrors.mrp_price = 'MRP Price is required'
    }
    if (!formData.selling_price) {
      validationErrors.selling_price = 'Selling Price is required'
    }
    if (!formData.SKU) {
      validationErrors.SKU = 'SKU is required'
    }
    if (!formData.stock_quantity) {
      validationErrors.stock_quantity = 'Stock Quantity is required'
    }
    if (!formData.category) {
      validationErrors.category = 'Category is required'
    }
    if (!formData.sub_category) {
      validationErrors.sub_category = 'Sub Category is required'
    }
    if (!formData.productImage) {
      validationErrors.productImage = 'Product Image is required'
    }
    if (!formData.seo_title) {
      validationErrors.seo_title = 'SEO Title is required'
    }
    if (!formData.seo_description) {
      validationErrors.seo_description = 'SEO Description is required'
    }
    if (!formData.tag_keywords) {
      validationErrors.tag_keywords = 'Tag Keywords is required'
    }
    if (!formData.url_slug) {
      validationErrors.url_slug = 'URL Slug is required'
    }
    if (!formData.care_instruction) {
      validationErrors.care_instruction = 'Care Instruction is required'
    }
    if (!formData.return_policy) {
      validationErrors.return_policy = 'Return Policy is required'
    }
    if (!formData.shipping_option) {
      validationErrors.shipping_option = 'Shipping Option is required'
    }
    // if (!formData.color_option) {
    //   validationErrors.color_option = 'Color Option is required';
    // }

    if (Object.keys(validationErrors).length > 0) {
      console.log('Validation errors:', validationErrors)
      setErrors(validationErrors)
      return
    }

    try {
      console.log('Submitting form data:', formData)
      const dataToSubmit = {
        ...formData,
        colorOptions: colorModals,
      }
      console.log(dataToSubmit, 'dataToSumit')
      const response = await AddNewProduct(dataToSubmit)
      setIsLoading(false);

      if (response && response.code === 1) {
        fetchProduct(query)
        setAddProductModalVisible(false)
        setColorModals('')

      } else {
        console.log('Error adding product:', response)
      }
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const handleAddColorModal = () => {
    setColorModals([
      ...colorModals,
      { colorName: '', productName: '', product_image: '', product_image_preview: '', imageGallery: [], imageGalleryPreviews: [], isEditing: false  },
    ])
  }

  const handleColorModalChange = (index, field, event) => {
    const { files, value } = event.target;
    const updatedColorModals = colorModals.map((modal, i) => {
      if (i === index) {
        if (files && files.length > 0) {
          const newFiles = Array.from(files);
  
          if (field === 'product_image') {
            const newPreview = URL.createObjectURL(newFiles[0]);
            return {
              ...modal,
              isEditing: true,
              product_image: newFiles[0],
              product_image_preview: newPreview,
            };
          } else if (field === 'imageGallery') {
            const newPreviews = newFiles.map((file) => URL.createObjectURL(file));
            return {
              ...modal,
              imageGallery: modal.imageGallery instanceof Array ? [...modal.imageGallery, ...newFiles] : [...newFiles],
              imageGalleryPreviews: modal.imageGalleryPreviews instanceof Array ? [...modal.imageGalleryPreviews, ...newPreviews] : [...newPreviews],
              isEditing: true,

            };
          }
        } else {
          return {
            ...modal,
            [field]: value,
            isEditing: true,

          };
        }
      }
      return modal;
    });
    setColorModals(updatedColorModals);
  };

  const handleRemoveColorModal = (index) => {
    setColorModals(colorModals.filter((_, i) => i !== index))
  } 
  const resetFilters = () => {
    setQuery({
      page: 1,
      search: "",
      fromDate: "",
      toDate: "",
      limit: 10 ,
      sortByPrice:''
    });
  };
  const handleEditColorModal = (index) => {
    setCurrentColorIndex(index);
    setEditColorModalVisible(true);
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
            id="availability"
            value={query.availability}
            onChange={(e) => setQuery({ ...query, availability: e.target.value })}
          >
            <option value="">Sort by Availability</option>
            <option value="available">Available</option>
            <option value="outOfStock">Out of Stock</option>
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

      {/* <div className="pagination" style={{ display: 'flex', justifyContent: 'center', marginBottom: '100px', marginTop: '0px' }}>
          <button className="page-link" style={{ margin: '0 5px', padding: '8px 12px', border: '1px solid #ddd', borderRadius: '100%', cursor: 'pointer' }} onClick={() => handlePageChange(query.page - 1)} disabled={query.page === 1}>&laquo;</button>
          <button className="page-link active" style={{ margin: '0 5px', padding: '8px 12px', border: '1px solid #6c63ff', backgroundColor: 'grey', color: 'white', borderRadius: '50%', cursor: 'pointer' }}>{query.page}</button>
          <button className="page-link" style={{ margin: '0 5px', padding: '8px 12px', border: '1px solid #ddd', borderRadius: '50%', cursor: 'pointer' }} onClick={() => handlePageChange(query.page + 1)} disabled={query.page === TotalPage}>&raquo;</button>
        </div> */}
         <Pagination
        currentPage={page}
        totalPages={TotalPage}
        onPageChange={handlePageChange}
      />

      <CModal
        visible={addProductModalVisible}
        onClose={() => setAddProductModalVisible(false)}
        size="xl"
      >
        <CModalHeader closeButton style={{ color: 'black', lineHeight: '1.2', fontWeight: '500' }}>
          <CModalTitle>{currentProductId ? 'Edit Product' : 'Add New Product'}</CModalTitle>
        </CModalHeader>
        <CModalBody style={{ maxHeight: '80vh', overflowY: 'auto' }}>
          <CForm>
            <CRow>
              <CCol xs="12" md="4">
                <CFormInput
                  label={
                    <span style={{ color: '#969ba0' }}>
                      Product Name <span style={{ color: 'red' }}>*</span>
                    </span>
                  }
                  name="product_name"
                  value={formData.product_name}
                  onChange={handleAddProductChange}
                  className={errors.product_name ? 'is-invalid' : ''}
                />
                {errors.product_name && (
                  <div className="invalid-feedback">{errors.product_name}</div>
                )}
              </CCol>
              <CCol xs="12" md="8">
                <CFormInput
                  label={
                    <span>Description <span style={{ color: 'red' }}>*</span></span>
                  }
                  name="description"
                  value={formData.description}
                  onChange={handleAddProductChange}
                  className={`description-input ${errors.description ? 'is-invalid' : ''}`}
                />
                {errors.description && <div className="invalid-feedback">{errors.description}</div>}
              </CCol>
            </CRow>
            <CRow>
              <CCol xs="12" md="3">
                <CFormInput
                  label={
                    <span style={{ color: '#969ba0' }}>
                      MRP Price <span style={{ color: 'red' }}>*</span>
                    </span>
                  }
                  name="mrp_price"
                  value={formData.mrp_price}
                  onChange={handleAddProductChange}
                  className={errors.mrp_price ? 'is-invalid' : ''}
                />
                {errors.mrp_price && <div className="invalid-feedback">{errors.mrp_price}</div>}
              </CCol>
              <CCol xs="12" md="3">
                <CFormInput
                  label={
                    <span>
                      Selling Price <span style={{ color: 'red' }}>*</span>
                    </span>
                  }
                  name="selling_price"
                  value={formData.selling_price}
                  onChange={handleAddProductChange}
                  className={errors.selling_price ? 'is-invalid' : ''}
                />
                {errors.selling_price && (
                  <div className="invalid-feedback">{errors.selling_price}</div>
                )}
              </CCol>
              <CCol xs="12" md="3">
                <CFormInput
                  label={
                    <span>
                      SKU <span style={{ color: 'red' }}>*</span>
                    </span>
                  }
                  name="SKU"
                  value={formData.SKU}
                  onChange={handleAddProductChange}
                  className={errors.SKU ? 'is-invalid' : ''}
                />
                {errors.SKU && <div className="invalid-feedback">{errors.SKU}</div>}
              </CCol>
              <CCol xs="12" md="3">
                <CFormInput
                  label={
                    <span>
                      Stock Quantity <span style={{ color: 'red' }}>*</span>
                    </span>
                  }
                  name="stock_quantity"
                  value={formData.stock_quantity}
                  onChange={handleAddProductChange}
                  className={errors.stock_quantity ? 'is-invalid' : ''}
                />
                {errors.stock_quantity && (
                  <div className="invalid-feedback">{errors.stock_quantity}</div>
                )}
              </CCol>
            </CRow>
            <CRow></CRow>
            <CRow>
              <CCol xs="12" md="6">
                <CFormLabel htmlFor="category" style={{ color: '#969ba0' }}>
                  Category <span style={{ color: 'red' }}>*</span>
                </CFormLabel>
                <CFormSelect
                  custom
                  name="category"
                  id="category"
                  value={formData.category}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className={errors.category ? 'is-invalid' : ''}
                >
                  <option value="">Select Category</option>
                  {categories.map((category) => (
                    <option key={category.name} value={category.name}>
                      {category.name}
                    </option>
                  ))}
                </CFormSelect>
                {errors.category && <div className="invalid-feedback">{errors.category}</div>}
              </CCol>
              <CCol>
                <CFormLabel htmlFor="sub_category" style={{ color: '#969ba0' }}>
                  Sub Category <span style={{ color: 'red' }}>*</span>
                </CFormLabel>
                <CFormSelect
                  custom
                  name="sub_category"
                  id="sub_category"
                  value={formData.sub_category}
                  onChange={(e) => setFormData({ ...formData, sub_category: e.target.value })}
                  className={errors.sub_category ? 'is-invalid' : ''}
                >
                  <option value="">Select Sub Category</option>
                  {subcategories.map((subcategory) => (
                    <option key={subcategory._id} value={subcategory.subcategory}>
                      {subcategory.subcategory}
                    </option>
                  ))}
                </CFormSelect>
                {errors.sub_category && (
                  <div className="invalid-feedback">{errors.sub_category}</div>
                )}
              </CCol>
            </CRow>

            <CRow>
              <CCol xs="12" md="6">
                <CFormInput
                  label={
                    <span style={{ color: '#969ba0' }}>
                      Product Image <span style={{ color: 'red' }}>*</span>
                    </span>
                  }
                  type="file"
                  name="productImage"
                  onChange={handleChange}
                  className={errors.productImage ? 'is-invalid' : ''}
                />
                {errors.productImage && (
                  <div className="invalid-feedback">{errors.productImage}</div>
                )}
                {productImagePreview && (
                  <div className="mt-3">
                    <img
                      src={productImagePreview}
                      alt="Product Preview"
                      style={{ maxHeight: '200px', maxWidth: '100%' }}
                    />
                  </div>
                )}
              </CCol>
              <CCol>
                <CFormLabel>
                  Image Gallery <span style={{ color: 'red' }}>*</span>
                </CFormLabel>
                <CFormInput
                  type="file"
                  name="image_gallery"
                  multiple
                  onChange={handleAddProductChange}
                />
                {/* Display selected images */}
                {imagePreviews.length > 0 && (
                  <div style={{ marginTop: '10px' }}>
                    <p>Selected Images:</p>
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                      {imagePreviews.map((preview, index) => (
                        <div
                          key={index}
                          style={{ width: '100px', height: '100px', position: 'relative' }}
                        >
                          <img
                            src={preview}
                            alt={`Selected Preview ${index}`}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {errors.image_gallery && (
                  <div style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>
                    {errors.image_gallery}
                  </div>
                )}
              </CCol>
            </CRow>
            <CRow>
              <CCol xs="12" md="6">
                <CFormInput
                  label={
                    <span>
                      Tag Keywords <span style={{ color: 'red' }}>*</span>
                    </span>
                  }
                  name="tag_keywords"
                  value={formData.tag_keywords}
                  onChange={handleAddProductChange}
                />
              </CCol>
              <CCol xs="12" md="6">
                <CFormInput
                  label={
                    <span>
                      URL Slug <span style={{ color: 'red' }}>*</span>
                    </span>
                  }
                  name="url_slug"
                  value={formData.url_slug}
                  onChange={handleAddProductChange}
                />
              </CCol>
            </CRow>
            <CRow>
              <CCol xs="12" md="6">
                <CFormInput
                  label={
                    <span>
                      SEO Title <span style={{ color: 'red' }}>*</span>
                    </span>
                  }
                  name="seo_title"
                  value={formData.seo_title}
                  onChange={handleAddProductChange}
                />
              </CCol>
              <CCol xs="12" md="6">
                <CFormInput
                  label={
                    <span>
                      SEO Description <span style={{ color: 'red' }}>*</span>
                    </span>
                  }
                  name="seo_description"
                  value={formData.seo_description}
                  onChange={handleAddProductChange}
                />
              </CCol>
            </CRow>
            <CRow>
              <CCol xs="12" md="3">
                <CFormInput
                  label={
                    <span>
                      Brand <span style={{ color: 'red' }}>*</span>
                    </span>
                  }
                  name="brand"
                  value={formData.brand}
                  onChange={handleAddProductChange}
                  className={errors.brand ? 'is-invalid' : ''}
                />
                {errors.brand && <div className="invalid-feedback">{errors.brand}</div>}
              </CCol>
              <CCol xs="12" md="2">
                <CFormInput
                  label={
                    <span>
                      Weight <span style={{ color: 'red' }}>*</span>
                    </span>
                  }
                  name="weight"
                  value={formData.weight}
                  onChange={handleAddProductChange}
                />
                {errors.weight && <div className="invalid-feedback">{errors.weight}</div>}
              </CCol>
              <CCol xs="12" md="3">
                <CFormInput
                  label={
                    <span>
                      Dimensions <span style={{ color: 'red' }}>*</span>
                    </span>
                  }
                  name="dimensions"
                  value={formData.dimensions}
                  onChange={handleAddProductChange}
                />
                {errors.dimensions && <div className="invalid-feedback">{errors.dimensions}</div>}
              </CCol>
              <CCol xs="12" md="2">
                <CFormInput
                  label={
                    <span>
                      {' '}
                      Product Color <span style={{ color: 'red' }}>*</span>
                    </span>
                  }
                  name="color"
                  value={formData.color}
                  onChange={handleAddProductChange}
                  className={errors.color ? 'is-invalid' : ''}
                />
                {errors.color && <div className="invalid-feedback">{errors.color}</div>}
              </CCol>

              <CCol xs="12" md="2">
                <CFormInput
                  label={
                    <span>
                      Material <span style={{ color: 'red' }}>*</span>
                    </span>
                  }
                  name="material"
                  value={formData.material}
                  onChange={handleAddProductChange}
                />
                {errors.material && <div className="invalid-feedback">{errors.material}</div>}
              </CCol>
            </CRow>
            <CRow>
              <CCol xs="12" md="6">
              <CFormInput
                  label={
                    <span>
                      Sales Package <span style={{ color: 'red' }}>*</span>
                    </span>
                  }
                  name="salesPackage"
                  value={formData.salesPackage}
                  onChange={handleAddProductChange}
                />
                </CCol>

                <CCol xs="12" md="6">
                <CFormInput
                  label={
                    <span>
                     Net Quantity <span style={{ color: 'red' }}>*</span>
                    </span>
                  }
                  name="netQuantity"
                  value={formData.netQuantity}
                  onChange={handleAddProductChange}
                />
                
              </CCol>
            </CRow>
            <CRow>
              <CCol xs="12" md="6">
                <CFormInput
                  label={
                    <span>
                      Care Instructions <span style={{ color: 'red' }}>*</span>
                    </span>
                  }
                  name="care_instruction"
                  value={formData.care_instruction}
                  onChange={handleAddProductChange}
                />

               
              </CCol>
              <CCol xs="12" md="6">
                <CFormInput
                  label={
                    <span>Return Policy <span style={{ color: 'red' }}>*</span></span>
                  }
                  name="return_policy"
                  value={formData.return_policy}
                  onChange={handleAddProductChange}
                  className={errors.return_policy ? 'is-invalid' : ''}
                />
                {errors.return_policy && (
                  <div className="invalid-feedback">{errors.return_policy}</div>
                )}
              </CCol>
            </CRow>
            <CRow>
              <CCol xs="12" md="6">
                <CFormInput
                  label={
                    <span style={{ color: '#969ba0' }}>
                      Shipping Option <span style={{ color: 'red' }}>*</span>
                    </span>
                  }
                  name="shipping_option"
                  value={formData.shipping_option}
                  onChange={handleAddProductChange}
                />
              </CCol>
            </CRow>
             <CRow className="mb-3">
              <CCol>
                <CButton color="primary" onClick={handleAddColorModal}>
                  <CIcon icon={cilPlus} className="mr-2" />
                  Add Color
                </CButton>
              </CCol>
            </CRow>
            {colorModals.map((modal, index) => (
  <CCard
    key={index}
    className="mb-3"
    
  >
    <CCardHeader className="bg-light">
      <strong>Color Option {index + 1}</strong>
    </CCardHeader>
    <CCardBody>
      <CRow className="align-items-end">
        <CCol md={3}>
          <CFormLabel>Color Name</CFormLabel>
          <CFormInput
            type="text"
            placeholder={`Enter Color Name`}
            value={modal.colorName || ''}
            onChange={(e) => handleColorModalChange(index, 'colorName', e)}
          />
        </CCol>
        <CCol md={3}>
          <CFormLabel>Product Name</CFormLabel>
          <CFormInput
            type="text"
            placeholder={`Enter Product Name`}
            value={modal.productName || ''}
            onChange={(e) =>
              handleColorModalChange(index, 'productName', e)
            }
          />
        </CCol>
        <CCol md={3}>
          <CFormLabel>Product Image</CFormLabel>
          <CFormInput
            type="file"
            placeholder={`Select Product Image`}
            onChange={(e) =>
              handleColorModalChange(index, 'product_image', e)
            }
          />
          {modal.product_image_preview && (
            <img
              src={modal.product_image_preview}
              alt="Product"
            />
          )}
        </CCol>
        <CCol md={3}>
          <CFormLabel>Image Gallery</CFormLabel>
          <CFormInput
            type="file"
            multiple
            placeholder={`Select Image Gallery `}
            onChange={(e) =>
              handleColorModalChange(index, 'imageGallery', e)
            }
          />
          {modal.imageGalleryPreviews &&
            modal.imageGalleryPreviews.map((preview, i) => (
              <img
                key={i}
                src={preview}
                alt={`Gallery ${i}`}
                style={{ width: '100px', height: '100px' }}
              />
            ))}
        </CCol>
        <CCol md={12} className="text-end mt-2">
        {modal.isEditing ? (
            <CButton
              color="primary"
              onClick={() => handleUpdateColorModal(index)}
            >
              Update
            </CButton>
          ) : (
            <CButton
              color="primary"
              onClick={() => handleSaveColorModal(index)}
            >
              Save
            </CButton>
          )}
          <CButton color="danger" onClick={() => handleRemoveColorModal(index)}>
            Remove
          </CButton>
        </CCol>
      </CRow>
    </CCardBody>
  </CCard>
))} <CRow> 
             {colorModals.map((colorModal, index) => (
              <CCol xs="12" md="6" key={index}>
                <CCard className="mb-3">
                  <CCardHeader>
                    <strong>Color Option {index + 1}</strong>
                    <CButton
                      size="sm"
                      color="primary"
                      className="float-end"
                      onClick={() => handleEditColorModal(index)}
                    >
                      Edit
                    </CButton>
                  </CCardHeader>
                  <CCardBody>
                    <p>Color Name: {colorModal.colorName}</p>
                    <p>Product Name: {colorModal.productName}</p>
                    <p>Product Image: {colorModal.product_image_preview}</p>
                    <div>
                      Image Gallery:
                      <div className="mt-2">
                        {colorModal.imageGalleryPreviews.map((preview, imgIndex) => (
                          <img
                            key={imgIndex}
                            src={preview}
                            alt={`Color Gallery ${imgIndex}`}
                            style={{ maxHeight: '50px', marginRight: '5px' }}
                          />
                        ))}
                      </div>
                    </div>
                  </CCardBody>
                </CCard>
              </CCol>
            ))}
          </CRow> 
          <CModal
            visible={editColorModalVisible}
            onClose={() => setEditColorModalVisible(false)}
            size="lg"
          >
            <CModalHeader closeButton>
              <CModalTitle>Edit Color Option</CModalTitle>
            </CModalHeader>
            <CModalBody>
              {currentColorIndex !== null && (
                <CForm>
                  <CRow>
                    <CCol xs="12" md="6">
                      <CFormInput
                        label="Color Name"
                        name="colorName"
                        value={colorModals[currentColorIndex].colorName}
                        onChange={(e) => handleColorModalChange(currentColorIndex, 'colorName', e)}
                      />
                    </CCol>
                    <CCol xs="12" md="6">
                      <CFormInput
                        label="Product Name"
                        name="productName"
                        value={colorModals[currentColorIndex].productName}
                        onChange={(e) => handleColorModalChange(currentColorIndex, 'productName', e)}
                      />
                    </CCol>
                  </CRow>
                  <CRow>
                    <CCol xs="12" md="6">
                      <CFormInput
                        label="Product Image"
                        type="file"
                        name="product_image"
                        onChange={(e) => handleColorModalChange(currentColorIndex, 'product_image', e)}
                      />
                      {colorModals[currentColorIndex].product_image_preview && (
                        <div className="mt-3">
                          <img
                            src={colorModals[currentColorIndex].product_image_preview}
                            alt="Product"
                            style={{ maxHeight: '100px' }}
                          />
                        </div>
                      )}
                    </CCol>
                    <CCol xs="12" md="6">
                      <CFormInput
                        label="Image Gallery"
                        type="file"
                        name="imageGallery"
                        multiple
                        onChange={(e) => handleColorModalChange(currentColorIndex, 'imageGallery', e)}
                      />
                      <div className="mt-3">
                        {colorModals[currentColorIndex].imageGalleryPreviews.map((preview, index) => (
                          <img
                            key={index}
                            src={preview}
                            alt={`Gallery ${index}`}
                            style={{ maxHeight: '100px', marginRight: '10px' }}
                          />
                        ))}
                      </div>
                    </CCol>
                  </CRow>
                  <CRow>
                    <CCol xs="12">
                      <CButton
                        className="mt-3"
                        color="success"
                        onClick={() => handleUpdateColorModal(currentColorIndex)}
                      >
                        Save Changes
                      </CButton>
                    </CCol>
                  </CRow>
                </CForm>
              )}
            </CModalBody>
          </CModal>


            <CModalFooter style={{ borderTop: 'none' }}>
              <CButton color="secondary" onClick={() => setAddProductModalVisible(false)}>
                Cancel
              </CButton>

              <CButton
                color="primary"
                onClick={currentProductId ? handleSubmit : handleAddProductSubmit}
                disabled={isLoading}

              >
      {isLoading ? 'Processing...' : (currentProductId ? 'Update' : 'Add')}
      </CButton>
            </CModalFooter>
          </CForm>
        </CModalBody>
      </CModal>
    </>
  )
}

export default ProductList
