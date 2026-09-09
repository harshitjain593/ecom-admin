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
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CFormLabel,
  CModalFooter,
  CFormTextarea
} from '@coreui/react'
import { AddNewProduct, getProduct } from '../../action/productAction'
import { useNavigate } from 'react-router-dom'
import '../../scss/addProduct.scss';
import CIcon from '@coreui/icons-react'
import { cilNoteAdd, cilPencil, cilPlus, cilTrash } from '@coreui/icons'



const AddProduct = ({ addProductModalVisible, setAddProductModalVisible, categories, query, fetchProduct }) => {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [subcategories, setSubcategories] = useState([])
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false);
  const [productImagePreview, setProductImagePreview] = useState(null)
  const [imagePreviews, setImagePreviews] = useState([])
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
    return_policy: [''],
    highlight: [''],
    color: '',
    image_gallery: [],
    salesPackage: '',
    netQuantity: '',
    sizes: [],
  })
  const [sizeInput, setSizeInput] = useState('')

  const [colorModals, setColorModals] = useState([
    { colorName: '', productName: '', product_image: '', product_image_preview: '', imageGallery: [], imageGalleryPreviews: [],SKU:"",stock_quantity:"" },
  ])
  const [currentColorIndex, setCurrentColorIndex] = useState(null);

  const handleAddSize = () => {
    const value = sizeInput.trim();
    if (!value) return;
    setFormData((prev) => ({
      ...prev,
      sizes: [...(prev.sizes || []), value],
    }));
    setSizeInput('');
  };

  const handleRemoveSize = (index) => {
    setFormData((prev) => ({
      ...prev,
      sizes: (prev.sizes || []).filter((_, i) => i !== index),
    }));
  };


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
  const handleImageRemove = (index) => {
    setImagePreviews((prevPreviews) => prevPreviews.filter((_, i) => i !== index));
    setFormData((prevFormData) => {
      const updatedFiles = [...prevFormData.image_gallery];
      updatedFiles.splice(index, 1);
      return {
        ...prevFormData,
        image_gallery: updatedFiles
      };
    });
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
    // if (!formData.seo_title) {
    //   validationErrors.seo_title = 'SEO Title is required'
    // }
    // if (!formData.seo_description) {
    //   validationErrors.seo_description = 'SEO Description is required'
    // }
    // if (!formData.tag_keywords) {
    //   validationErrors.tag_keywords = 'Tag Keywords is required'
    // }
    if (!formData.url_slug) {
      validationErrors.url_slug = 'URL Slug is required'
    }
    if (!formData.care_instruction) {
      validationErrors.care_instruction = 'Care Instruction is required'
    }
    if (!formData.return_policy) {
      validationErrors.return_policy = 'Return Policy is required'
    }
    if (!formData.image_gallery) {
      validationErrors.image_gallery = 'image gallery is required'
    }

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
      // setIsLoading(false);

      if (response && response.code === 1) {
        fetchProduct(query)
        setAddProductModalVisible(false)
        // setColorModals('')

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

  const handleFieldChange = (fieldName, index, value) => {
    const updatedField = [...formData[fieldName]];
    updatedField[index] = value;
    setFormData({ ...formData, [fieldName]: updatedField });
  };

  const addField = (fieldName) => {
    setFormData({ ...formData, [fieldName]: [...formData[fieldName], ''] });
  };

  const removeField = (fieldName, index) => {
    const updatedField = formData[fieldName].filter((_, i) => i !== index);
    setFormData({ ...formData, [fieldName]: updatedField });
  };

  
  return (
    <CModal
      visible={addProductModalVisible}
      onClose={() => setAddProductModalVisible(false)}
      size="xl"
    >
      <CModalHeader closeButton style={{ color: 'black', lineHeight: '1.2', fontWeight: '500' }}>
        <CModalTitle>Add Product</CModalTitle>
      </CModalHeader>
      <CModalBody className="modal-body">
        <CForm>
          <CRow>
            <CCol xs="12" md="6">
            <CFormInput
              
              label="Product Name"
              name="product_name"
              value={formData.product_name}
              onChange={handleAddProductChange}
              className={`form-control ${errors.product_name ? 'is-invalid' : ''}`}
            />
              {errors.product_name && (
                <div className="invalid-feedback">{errors.product_name}</div>
              )}
            </CCol>
            <CCol xs="12" md="6">
            <CFormTextarea
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleAddProductChange}
                className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                rows={3}
              />
              {errors.description && <div className="invalid-feedback">{errors.description}</div>}
            </CCol>
          </CRow>
          <CRow>
            <CCol xs="12" md="6">
            <CFormInput
                label="MRP Price"
                name="mrp_price"
                value={formData.mrp_price}
                onChange={handleAddProductChange}
                className={`form-control ${errors.mrp_price ? 'is-invalid' : ''}`}
              />
              {errors.mrp_price && <div className="invalid-feedback">{errors.mrp_price}</div>}
            </CCol>
            <CCol xs="12" md="6">
            <CFormInput
                label="Selling Price"
                name="selling_price"
                value={formData.selling_price}
                onChange={handleAddProductChange}
                className={`form-control ${errors.selling_price ? 'is-invalid' : ''}`}
              />
              {errors.selling_price && (
                <div className="invalid-feedback">{errors.selling_price}</div>
              )}
            </CCol>
          </CRow>
          <CRow>
            <CCol xs="12" md="6">
              <CFormInput
                label="SKU"
                name="SKU"
                value={formData.SKU}
                onChange={handleAddProductChange}
                className={`form-control ${errors.SKU ? 'is-invalid' : ''}`}
              />
              {errors.SKU && (
                <div className="invalid-feedback">{errors.SKU}</div>
              )}
            </CCol>
            <CCol xs="12" md="6">
              <CFormInput
                label="Stock Quantity"
                name="stock_quantity"
                value={formData.stock_quantity}
                onChange={handleAddProductChange}
                className={`form-control ${errors.stock_quantity ? 'is-invalid' : ''}`}
              />
              {errors.stock_quantity && (
                <div className="invalid-feedback">{errors.stock_quantity}</div>
              )}
            </CCol>
          </CRow>   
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
                        <CButton
                          color="danger"
                          style={{ position: 'absolute', top: '0', right: '0', borderRadius: '50%' }}
                          onClick={() => handleImageRemove(index)}
                        >
                          X
                        </CButton>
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
          {/* <CRow>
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
                    SEO Title <span style={{ color: 'red' }}>*</span>
                  </span>
                }
                name="seo_title"
                value={formData.seo_title}
                onChange={handleAddProductChange}
              />
            </CCol>
          </CRow> */}
          <CRow>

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
            <CCol xs="12" md="6">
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
            </CCol>
          </CRow>
          <CRow>
            <CCol xs="12" md="6">
            <CFormInput
                label="Brand"
                name="brand"
                value={formData.brand}
                onChange={handleAddProductChange}
                className={`form-control ${errors.brand ? 'is-invalid' : ''}`}
              />
              {errors.brand && <div className="invalid-feedback">{errors.brand}</div>}
            </CCol>
            <CCol xs="12" md="6">
            <CFormInput
                label="Size"
                name="size"
                value={formData.size}
                onChange={handleAddProductChange}
                className={`form-control ${errors.size ? 'is-invalid' : ''}`}
              />
              {errors.weight && <div className="invalid-feedback">{errors.weight}</div>}
            </CCol>

          </CRow>
          <CRow>
          <CCol xs="12" md="6">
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
            <CCol xs="12" md="6">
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

          </CRow>
          <CRow>
            
            <CCol xs="12" md="6">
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
          </CRow>
          <CRow>
            <CCol xs="12" md="12">
              <CFormLabel>Sizes</CFormLabel>
              <div className="d-flex mb-2">
                <CFormInput
                  placeholder="e.g. S, M, 42, Free Size"
                  value={sizeInput}
                  onChange={(e) => setSizeInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddSize();
                    }
                  }}
                  className="me-2"
                />
                <CButton color="primary" type="button" onClick={handleAddSize}>
                  +
                </CButton>
              </div>
              <div className="d-flex flex-wrap gap-2">
                {(formData.sizes || []).map((size, index) => (
                  <span
                    key={`${size}-${index}`}
                    className="d-inline-flex align-items-center border rounded px-2 py-1"
                    style={{ background: '#f4f4f4' }}
                  >
                    {size}
                    <button
                      type="button"
                      onClick={() => handleRemoveSize(index)}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        marginLeft: '6px',
                        cursor: 'pointer',
                        lineHeight: 1,
                      }}
                      aria-label={`Remove size ${size}`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </CCol>
          </CRow>
          <CRow>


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
          </CRow>
          <CRow>

            <CCol xs="12" md="6">
        <label>Return Policy</label>  <button type="button" onClick={() => addField('return_policy')}>
          Add Return Policy
        </button>
        {formData.return_policy.map((item, index) => (
          <div key={index} className='d-flex gap-2 mt-1'> 
            <CFormInput
              type="text"
              value={item}
              onChange={(e) => handleFieldChange('return_policy', index, e.target.value)}
              className={`${errors.return_policy ? 'is-invalid' : ''} col-md-8`}

            />
            <button type="button" 
            className='col-md-2'
            style={{fontSize:".8rem"}}
            onClick={() => removeField('return_policy', index)}>
              Remove
            </button>
          </div>
        ))}
       
            </CCol>

            <CCol xs="12" md="6">
        <label>Product Highlight key</label>  <button type="button" onClick={() => addField('highlight')}>
          Add Highlight
        </button>
        {formData.highlight.map((item, index) => (
          <div key={index} className='d-flex gap-2 mt-1'>
            <CFormInput
              type="text"
              value={item}
              onChange={(e) => handleFieldChange('highlight', index, e.target.value)}
              className={`${errors.highlight ? 'is-invalid' : ''} col-md-8`}
            />
            <button type="button" className='col-md-2'
            style={{fontSize:".8rem"}}onClick={() => removeField('highlight', index)}>
              Remove
            </button>
          </div>
        ))}
       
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
  <CCard key={index} className="mb-3">
    <CCardHeader className="bg-light">
      <strong>Color Option {index + 1}</strong>
    </CCardHeader>
    <CCardBody>
      <CRow className="align-items-center">
        <CCol md={6}>
          <CFormLabel>Color Name</CFormLabel>
          <CFormInput
            type="text"
            placeholder="Enter Color Name"
            value={modal.colorName || ''}
            onChange={(e) => handleColorModalChange(index, 'colorName', e)}
          />
        </CCol>
        <CCol md={6}>
          <CFormLabel>Product Name</CFormLabel>
          <CFormInput
            type="text"
            placeholder="Enter Product Name"
            value={modal.productName || ''}
            onChange={(e) => handleColorModalChange(index, 'productName', e)}
          />
        </CCol>
      </CRow>
      <CRow className="align-items-center">
        <CCol md={6}>
          <CFormLabel>Stock Quantity</CFormLabel>
          <CFormInput
            type="text"
            placeholder="Enter Color Name"
            value={modal.stock_quantity || ''}
            onChange={(e) => handleColorModalChange(index, 'stock_quantity', e)}
          />
        </CCol>
        <CCol md={6}>
          <CFormLabel>SKU</CFormLabel>
          <CFormInput
            type="text"
            placeholder="Enter Product Name"
            value={modal.SKU || ''}
            onChange={(e) => handleColorModalChange(index, 'SKU', e)}
          />
        </CCol>
      </CRow>
      <CRow className="d-flex align-items-start mt-2">
        <CCol md={6}>
          <CFormLabel>Product Image</CFormLabel>
          <CFormInput
            type="file"
            placeholder="Select Product Image"
            onChange={(e) => handleColorModalChange(index, 'product_image', e)}
          />
          {modal.product_image_preview && (
            <img
              src={modal.product_image_preview}
              alt="Product"
              style={{
                width: '100px',
                height: '100px',
                objectFit: 'cover',
                borderRadius: '8px',
                marginTop: '10px',
                border: '1px solid #ccc',
                display: 'block',
              }}
            />
          )}
        </CCol>
        <CCol md={6}>
          <CFormLabel>Image Gallery</CFormLabel>
          <CFormInput
            type="file"
            multiple
            placeholder="Select Image Gallery"
            onChange={(e) => handleColorModalChange(index, 'imageGallery', e)}
          />
          <div className="d-flex flex-wrap mt-2">
            {modal.imageGalleryPreviews &&
              modal.imageGalleryPreviews.map((preview, i) => (
                <img
                  key={i}
                  src={preview}
                  alt={`Gallery ${i}`}
                  style={{
                    width: '100px',
                    height: '100px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    margin: '5px',
                    border: '1px solid #ccc',
                  }}
                />
              ))}
          </div>
        </CCol>
      </CRow>
      <CRow>
        <CCol md={12} className="text-end mt-2">
          <CButton color="danger" onClick={() => handleRemoveColorModal(index)}>
            Remove
          </CButton>
        </CCol>
      </CRow>
    </CCardBody>
  </CCard>
))}




          <CModalFooter style={{ borderTop: 'none' }}>
            <CButton color="secondary" onClick={() => setAddProductModalVisible(false)}>
              Cancel
            </CButton>

            <CButton
              color="primary"
              onClick={handleAddProductSubmit}
              // disabled={isLoading}

            >
              ADD
              {/* {isLoading ? 'Processing...' : 'Add'} */}
            </CButton>
          </CModalFooter>
        </CForm>
      </CModalBody>
    </CModal>
  )
}

export default AddProduct
