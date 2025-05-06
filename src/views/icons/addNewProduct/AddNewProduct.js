import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CFormSelect,
  CPagination,
  CRow,
} from '@coreui/react'
import { AddNewProduct } from '../../../action/productAction'
import { useNavigate } from 'react-router-dom'
import '../../../scss/addProduct.scss';


const AddProduct = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [errors, setErrors] = useState({})

  const [formData, setFormData] = useState({
    product_name: '',
    description: '',
    mrp_price: '',
    selling_price: '',
    SKU: '',
    stock_quantity: '',
    category: '',
    sub_category: '',
    productImage: null,
    // image_gallery: null,
    tag_keywords: '',
    url_slug: '',
    seo_title: '',
    seo_description: '',
    brand: '',
    weight: '',
    dimensions: '',
    material: '',
    color: '',
    care_instruction: '',
    return_policy: '',
    related_products: '',
    shipping_option: '',
  })

  const [productImagePreview, setProductImagePreview] = useState(null)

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
    } else {
      setFormData({
        ...formData,
        [name]: value,
      })
    }
  }
  

  // const handleSubmit = async (e) => {
  //   e.preventDefault()
  //   const validationErrors = {}
  //   if (!formData.product_name.trim()) {
  //     validationErrors.product_name = 'Product Name is required'
  //   }
  //   if (!formData.description.trim()) {
  //     validationErrors.description = 'Description is required'
  //   }
  //   if (!formData.mrp_price) {
  //     validationErrors.mrp_price = 'MRP Price is required'
  //   }
  //   if (!formData.selling_price) {
  //     validationErrors.selling_price = 'Selling Price is required'
  //   }
  //   if (!formData.SKU) {
  //     validationErrors.SKU = 'SKU is required'
  //   }
  //   if (!formData.stock_quantity) {
  //     validationErrors.stock_quantity = 'Stock Quantity is required'
  //   }
  //   if (!formData.category.trim()) {
  //     validationErrors.category = 'Category is required'
  //   }
  //   if (!formData.sub_category.trim()) {
  //     validationErrors.sub_category = 'Sub Category is required'
  //   }
  //   if (!formData.productImage) {
  //     validationErrors.productImage = 'Product Image is required'
  //   }
  //   if (!formData.seo_title.trim()) {
  //     validationErrors.seo_title = 'SEO Title is required'
  //   }
  //   if (!formData.seo_description.trim()) {
  //     validationErrors.seo_description= 'SEO Description is required'
  //   }
  //   if (!formData.tag_keywords.trim()) {
  //     validationErrors.tag_keywords = 'tag keywords is required'
  //   }
  //   if (!formData.url_slug.trim()) {
  //     validationErrors.url_slug = 'url slug is required'
  //   }
  //   if (!formData.care_instruction.trim()) {
  //     validationErrors.care_instruction = 'care instructions is required'
  //   }
  //   if (!formData.return_policy.trim()) {
  //     validationErrors.return_policy = 'return policy is required'
  //   }
  //   if (!formData.shipping_option.trim()) {
  //     validationErrors.shipping_option= 'shipping option is required'
  //   }
  //   // Set errors and return if there are validation errors
  //   if (Object.keys(validationErrors).length > 0) {
  //     setErrors(validationErrors)
  //     return
  //   }
  //   try {
  //     const response = await dispatch(AddNewProduct(formData))
  //     console.log(response, 'res')
  //     if (response && response.code === 1) {
  //       navigate('/product-list')
  //     }
  //   } catch (error) {
  //     console.log(error)
  //   }
  // }
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Perform validation
    const validationErrors = {};

    if (!formData.product_name.trim()) {
      validationErrors.product_name = 'Product Name is required';
    }
    if (!formData.description.trim()) {
      validationErrors.description = 'Description is required';
    }
    if (!formData.mrp_price) {
      validationErrors.mrp_price = 'MRP Price is required';
    }
    if (!formData.selling_price) {
      validationErrors.selling_price = 'Selling Price is required';
    }
    if (!formData.SKU) {
      validationErrors.SKU = 'SKU is required';
    }
    if (!formData.stock_quantity) {
      validationErrors.stock_quantity = 'Stock Quantity is required';
    }
    if (!formData.category.trim()) {
      validationErrors.category = 'Category is required';
    }
    if (!formData.sub_category.trim()) {
      validationErrors.sub_category = 'Sub Category is required';
    }
    if (!formData.productImage) {
      validationErrors.productImage = 'Product Image is required';
    }
    if (!formData.seo_title.trim()) {
      validationErrors.seo_title = 'SEO Title is required';
    }
    if (!formData.seo_description.trim()) {
      validationErrors.seo_description = 'SEO Description is required';
    }
    if (!formData.tag_keywords.trim()) {
      validationErrors.tag_keywords = 'Tag Keywords is required';
    }
    if (!formData.url_slug.trim()) {
      validationErrors.url_slug = 'URL Slug is required';
    }
    if (!formData.care_instruction.trim()) {
      validationErrors.care_instruction = 'Care Instruction is required';
    }
    if (!formData.return_policy.trim()) {
      validationErrors.return_policy = 'Return Policy is required';
    }
    if (!formData.shipping_option.trim()) {
      validationErrors.shipping_option = 'Shipping Option is required';
    }

    // Set errors and return if there are validation errors
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      // Dispatch action to add new product
      const response = await dispatch(AddNewProduct(formData));
      console.log(response, 'res');
      if (response && response.code === 1) {
        // Redirect to product list page on success
        navigate('/product-list');
        window.location.reload()
      }
    } catch (error) {
      console.log(error);
    }
  };


  return (
    <>
      <CContainer>

        <CCard className="mt-4">
          <h2 className='add-new-product'>Add New Product</h2>
          {/* <CCardHeader className="text-center add-product-container">
        
          </CCardHeader>  */}
          <CCardBody>
            <CForm onSubmit={handleSubmit}>
              <CRow className="mb-3 mb-6">
                <h4 className="mb-3">Product Detail</h4>
                <CCol md={3} className="mb-3">
                  {/* <label htmlFor="product_name">
                    <b>Product Name</b>
                  </label> */}
                  <CFormInput
                    type="text"
                    name="product_name"
                    placeholder="Product Name"
                    value={formData.product_name}
                    onChange={handleChange}
                    className={errors.product_name ? 'is-invalid' : ''}
                  />
                  {errors.product_name && (
                    <div className="invalid-feedback">{errors.product_name}</div>
                  )}
                </CCol>






              </CRow>
              <CRow className="mb-3">
                <CCol md={3}>
                  {/* <label htmlFor="mrp_price">
                    <b>MRP Price</b>
                  </label> */}
                  <CFormInput
                    type="number"
                    name="mrp_price"
                    placeholder="MRP Price"
                    value={formData.mrp_price}
                    onChange={handleChange}
                    className={errors.mrp_price ? 'is-invalid' : ''}
                  />
                  {errors.mrp_price && (
                    <div className="invalid-feedback">{errors.mrp_price}</div>
                  )}
                </CCol>
                <CCol md={3}>



                  {/* <label htmlFor="selling_price">
                    <b>Selling Price</b>
                  </label> */}
                  <CFormInput
                    type="number"
                    name="selling_price"
                    placeholder="Selling Price"
                    value={formData.selling_price}
                    onChange={handleChange}
                    className={errors.selling_price ? 'is-invalid' : ''}
                  />
                  {errors.selling_price && (
                    <div className="invalid-feedback">{errors.selling_price}</div>
                  )}
                </CCol>
                <CCol md={3}>
                  {/* <label htmlFor="SKU">
                    <b>SKU</b>
                  </label> */}
                  <CFormInput
                    type="number"
                    name="SKU"
                    placeholder="SKU"
                    value={formData.SKU}
                    onChange={handleChange}
                    className={errors.SKU ? 'is-invalid' : ''}
                  />
                  {errors.SKU && (
                    <div className="invalid-feedback">{errors.SKU}</div>
                  )}
                </CCol>
                <CCol md={3}>
                  {/* <label htmlFor="stock_quantity">
                    <b>Stock Quantity</b>
                  </label> */}
                  <CFormInput
                    type="number"
                    name="stock_quantity"
                    placeholder="Stock Quantity"
                    value={formData.stock_quantity}
                    onChange={handleChange}
                    className={errors.stock_quantity ? 'is-invalid' : ''}
                  />
                  {errors.stock_quantity && (
                    <div className="invalid-feedback">{errors.stock_quantity}</div>
                  )}
                </CCol>
              </CRow>
              <CRow className="mb-3">

                {/*                
<CCol md={12} className="description-container" >
<label htmlFor="description">
  <b>Description</b>
</label>
<CFormInput
  type="text"
  name="description"
  placeholder="Description"
  value={formData.description}
  onChange={handleChange}
  className={errors.description ? 'is-invalid' : ''}
/>
{errors.description && (
  <div className="invalid-feedback">{errors.description}</div>
)}
</CCol> */}

                <CCol md={12} className="description-container mb-3">
                  <CFormInput
                    type="text"
                    name="description"
                    placeholder="Description"
                    value={formData.description}
                    onChange={handleChange}
                    className={`description-input ${errors.description ? 'is-invalid' : ''}`}
                  />
                  {errors.description && (
                    <div className="invalid-feedback">{errors.description}</div>
                  )}
                </CCol>

              </CRow>
              <CRow className="mb-3">
                <CCol md={6}>
                  <label htmlFor="productImage">
                    <b>Product Image</b>
                  </label>
                  <CFormInput
                    type="file"
                    name="productImage"
                    placeholder="Product Image"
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




                {/* <CCol md={6}>
                  <label htmlFor="image_gallery">
                    <b>Product Multiple Images</b>
                  </label>
                  <CFormInput
                    type="file"
                    name="image_gallery"
                    placeholder="Product Gallery"
                    onChange={handleChange}
                  />
                </CCol> */}
              </CRow>
              <CRow className="mb-3">
                <h4 className="mb-3">Categorization</h4>
                <CCol md={6}>
                  {/* <label htmlFor="category">
                    <b>Category</b>
                  </label> */}
                  <CFormInput
                    type="text"
                    name="category"
                    placeholder="Category"
                    value={formData.category}
                    onChange={handleChange}
                    className={errors.category ? 'is-invalid' : ''}
                  />
                  {errors.category && (
                    <div className="invalid-feedback">{errors.category}</div>
                  )}
                </CCol>
                <CCol md={6}>
                  {/* <label htmlFor="sub_category">
                    <b>Sub Category</b>
                  </label> */}
                  <CFormInput
                    type="text"
                    name="sub_category"
                    placeholder="Sub Category"
                    value={formData.sub_category}
                    onChange={handleChange}
                    className={errors.sub_category ? 'is-invalid' : ''}
                  />
                  {errors.sub_category && (
                    <div className="invalid-feedback">{errors.sub_category}</div>
                  )}
                </CCol>
              </CRow>
              <CRow className="mb-3">
                <h4 className="mb-3">SEO Information</h4>
                <CCol md={3}>
                  {/* <label htmlFor="seo_title">
                    <b>SEO Title</b>
                  </label> */}
                  <CFormInput
                    type="text"
                    name="seo_title"
                    placeholder="SEO Title"
                    value={formData.seo_title}
                    onChange={handleChange}
                    className={errors.seo_title ? 'is-invalid' : ''}
                  />
                  {errors.seo_title && (
                    <div className="invalid-feedback">{errors.seo_title}</div>
                  )}
                </CCol>
                <CCol md={3}>
                  {/* <label htmlFor="seo_description">
                    <b>SEO Description</b>
                  </label> */}
                  <CFormInput
                    type="text"
                    name="seo_description"
                    placeholder="SEO description"
                    value={formData.seo_description}
                    onChange={handleChange}
                    className={errors.seo_description ? 'is-invalid' : ''}
                  />
                  {errors.seo_description && (
                    <div className="invalid-feedback">{errors.seo_description}</div>
                  )}
                </CCol>
                <CCol md={3}>
                  {/* <label htmlFor="tag_keywords">
                    <b>Tag/Keywords</b>
                  </label> */}
                  <CFormInput
                    type="text"
                    name="tag_keywords"
                    placeholder="Tag/Keywords"
                    value={formData.tag_keywords}
                    onChange={handleChange}
                    className={errors.tag_keywords ? 'is-invalid' : ''}
                  />
                  {errors.tag_keywords && (
                    <div className="invalid-feedback">{errors.tag_keywords}</div>
                  )}
                </CCol>
                <CCol md={3}>
                  {/* <label htmlFor="url_slug">
                    <b>Url Slug</b>
                  </label> */}
                  <CFormInput
                    type="text"
                    name="url_slug"
                    placeholder="Url Slug"
                    value={formData.url_slug}
                    onChange={handleChange}
                    className={errors.url_slug ? 'is-invalid' : ''}
                  />
                  {errors.url_slug && (
                    <div className="invalid-feedback">{errors.url_slug}</div>
                  )}
                </CCol>
              </CRow>
              <CRow className="mb-3">
                <h4 className="mb-3">Additional Information</h4>
                <CCol md={2}>
                  {/* <label htmlFor="brand">
                    <b>Brand</b>
                  </label> */}
                  <CFormInput
                    type="text"
                    name="brand"
                    placeholder="Brand"
                    value={formData.brand}
                    onChange={handleChange}
                    className={errors.brand ? 'is-invalid' : ''}
                  />
                  {errors.brand && (
                    <div className="invalid-feedback">{errors.brand}</div>
                  )}
                </CCol>
                <CCol md={2}>
                  {/* <label htmlFor="weight">
                    <b>Weight</b>
                  </label> */}
                  <CFormInput
                    type="number"
                    name="weight"
                    placeholder="Weight"
                    value={formData.weight}
                    onChange={handleChange}
                    className={errors.weight ? 'is-invalid' : ''}
                  />
                  {errors.weight && (
                    <div className="invalid-feedback">{errors.weight}</div>
                  )}
                </CCol>
                <CCol md={2}>
                  {/* <label htmlFor="dimensions">
                    <b>Dimensional</b>
                  </label> */}
                  <CFormInput
                    type="text"
                    name="dimensions"
                    placeholder="Dimensional *"
                    value={formData.dimensions}
                    onChange={handleChange}
                    className={errors.dimensions ? 'is-invalid' : ''}
                  />
                  {errors.dimensions && (
                    <div className="invalid-feedback">{errors.dimensions}</div>
                  )}
                </CCol>

                <CCol md={2}>
                  {/* <label htmlFor="material">
                    <b>Material</b>
                  </label> */}
                  <CFormInput
                    type="text"
                    name="material"
                    placeholder="Material"
                    value={formData.material}
                    onChange={handleChange}
                    className={errors.material ? 'is-invalid' : ''}
                  />
                  {errors.material && (
                    <div className="invalid-feedback">{errors.material}</div>
                  )}
                </CCol>
                <CCol md={2}>
                  {/* <label htmlFor="color">
                    <b>Product Color</b>
                  </label> */}
                  <CFormInput
                    type="text"
                    name="color"
                    placeholder="color"
                    value={formData.color}
                    onChange={handleChange}
                    className={errors.color ? 'is-invalid' : ''}
                  />
                  {errors.color && (
                    <div className="invalid-feedback">{errors.color}</div>
                  )}
                </CCol>
              </CRow>
              {/* <CRow>
              
              </CRow> */}
              {/* <CRow className="mb-3 width-50" >
                
              </CRow> */}
              <CRow className="mb-3">
                <h4 className="mb-3">Other Details</h4>
                <CCol md={6}>
                  {/* <label htmlFor="care_instruction">
                    <b>Care Instruction</b>
                  </label> */}
                  <CFormInput
                    type="text"
                    name="care_instruction"
                    placeholder="Care Instruction"
                    value={formData.care_instruction}
                    onChange={handleChange}
                    className={errors.care_instruction ? 'is-invalid' : ''}
                  />
                  {errors.care_instruction && (
                    <div className="invalid-feedback">{errors.care_instruction}</div>
                  )}
                </CCol>
                <CCol md={6}>
                  {/* <label htmlFor="return_policy">
                    <b>Return Policy</b>
                  </label> */}
                  <CFormInput
                    type="text"
                    name="return_policy"
                    placeholder="Return Policy"
                    value={formData.return_policy}
                    onChange={handleChange}
                    className={errors.return_policy ? 'is-invalid' : ''}
                  />
                  {errors.return_policy && (
                    <div className="invalid-feedback">{errors.return_policy}</div>
                  )}
                </CCol>
              </CRow>
              <CRow className="mb-3">
                <CCol md={6}>
                  {/* <label htmlFor="shipping_option">
                    <b>Shipping Option</b>
                  </label> */}
                  <CFormInput
                    type="text"
                    name="shipping_option"
                    placeholder="Shipping Option"
                    value={formData.shipping_option}
                    onChange={handleChange}
                    className={errors.shipping_option ? 'is-invalid' : ''}
                  />
                  {errors.shipping_option && (
                    <div className="invalid-feedback">{errors.shipping_option}</div>
                  )}
                </CCol>
              </CRow>
              <CRow className="mt-4">
                <CCol className='text-center'>
                  {/* <CButton type="submit" color="success" size="lg" className='button-add-new-product'>
                    ADD NEW PRODUCT
                  </CButton> */}
                  <CButton
                    type="submit"
                    size="lg"
                    style={{ backgroundColor: '#d19c00', color: 'white' }}
                  >
                    ADD NEW PRODUCT
                  </CButton>
                </CCol>
              </CRow>
            </CForm>
          </CCardBody>
        </CCard>
      </CContainer>
    </>
  )
}

export default AddProduct

