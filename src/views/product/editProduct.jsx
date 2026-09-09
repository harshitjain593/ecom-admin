import React, { useState, useEffect, useCallback } from 'react'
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
import { AddNewProduct } from '../../action/productAction'
import { useNavigate } from 'react-router-dom'
import '../../scss/addProduct.scss';
import { updateProduct, getProduct,updateColor,AddNewVariant,deleteColorVariant} from '../../action/productAction'

const EditProduct = ({ editProductModalVisible, setEditProductModalVisible, categories, product, fetchProduct, query }) => {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [subcategories, setSubcategories] = useState([])
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false);
  const [productImagePreview, setProductImagePreview] = useState(null)
  const [imagePreviews, setImagePreviews] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [modalColorOption, setModalColorOption] = useState({
    colorName: '',
    productName:'',
    stock_quantity:'',
    SKU:'',
    product_image_preview: '',
    imageGalleryPreviews: [],
    imageGallery:[],
});
    const [colorOptions, setColorOptions] = useState([]);
  const [modalColorOptionIndex, setModalColorOptionIndex] = useState(null);
  console.log(modalColorOption,"modalcolor",colorOptions)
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
    return_policy: [],
    highlight: [],
    shipping_option: '',
    color: '',
    image_gallery: [],
    salesPackage: '',
    netQuantity: '',
    colorOption: [],
    sizes: [],
  })
  const [sizeInput, setSizeInput] = useState('')
console.log(colorOptions,"color")
  useEffect(() => {
    if (product) {
      console.log(product, "product")
      setFormData({
        ...product,
        return_policy: product.return_policy || [''],
    highlight: product.highlight || [''],
        colorOption: product.colorOption,
        productImage: '',
        image_gallery: [],
        sizes: Array.isArray(product.sizes) ? product.sizes : [],
      });
      setSizeInput('');
      setProductImagePreview(product.productImage);
      setColorOptions(product.colorOption)
      setImagePreviews(product.image_gallery);
      setSelectedCategory(product.category);
      if (product.category) {
        handleCategoryChange(product.category);
      }
    }
  }, [product]);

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
    const { name, value, files } = e.target;
    if (files && files.length > 0) {
      const newFiles = Array.from(files);
      const newPreviews = newFiles.map((file) => URL.createObjectURL(file));

      setImagePreviews((prevPreviews) => [...prevPreviews, ...newPreviews]);
      setFormData((prevFormData) => ({
        ...prevFormData,
        [name]: newFiles
      }));
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const handleCategoryChange = (categoryId) => {
    const selectedCategory = categories.find((category) => category.name === categoryId);
    setSelectedCategory(categoryId);
    setFormData((prevFormData) => ({
      ...prevFormData,
      category: categoryId,
      sub_category: ''
    }));

    if (selectedCategory) {
      setSubcategories(selectedCategory.subcategories);
    } else {
      setSubcategories([]);
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({
        ...formData,
        [name]: files[0]
      });
      if (name === 'productImage') {
        setProductImagePreview(URL.createObjectURL(files[0]));
      }
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const handleSubmit = async () => {
    const dataToSubmit = {
      ...formData,
    }
    const result = await updateProduct(product._id, dataToSubmit)
    if (result) {
      fetchProduct(query)
      setEditProductModalVisible(false)
    }
  }
 

  const handleEditColorOption = (index) => {
    if (index !== null) {
      setModalColorOption({
        ...index,
        product_image_preview: index.product_image,
        imageGalleryPreviews: index.imageGallery || []
      });
      setModalColorOptionIndex(index._id);
    } else {
      // Initialize the modal with empty values for adding a new color
      setModalColorOption({
        colorName: '',
        productName: '',
        stock_quantity: '',
        SKU: '',
        product_image_preview: '',
        imageGalleryPreviews: []
      });
      setModalColorOptionIndex(null);
    }
    setIsModalOpen(true);
  };
  

  const handleColorModalChange = (field, e) => {
    const updatedModalColorOption = { ...modalColorOption };
  
    if (field === 'product_image') {
      const file = e.target.files[0];
      console.log('Product Image File:', file);
      updatedModalColorOption.product_image = file;
      updatedModalColorOption.product_image_preview = URL.createObjectURL(file);
    } else if (field === 'imageGallery') {
      const files = Array.from(e.target.files);
      console.log('Image Gallery Files:', files);
      updatedModalColorOption.imageGallery = files;
      updatedModalColorOption.imageGalleryPreviews = files.map(file =>
        URL.createObjectURL(file)
      );
    } else {
      updatedModalColorOption[field] = e.target.value;
    }
  
    console.log(updatedModalColorOption, '>>>up');
    setModalColorOption(updatedModalColorOption);
  };
  
  




const handleSaveColorModal = async () => {
  let updatedColorOptions;
  if (modalColorOption) {
    // let updatedColorOptions = [...colorOptions];

    if (modalColorOptionIndex !== null) {
      // Update existing color option
     updatedColorOptions = {
        ...modalColorOption,
        product_image: modalColorOption.product_image,
        imageGallery: modalColorOption.imageGallery
      };

      const result = await updateColor(product._id, updatedColorOptions);
      if (result) {
        setColorOptions(updatedColorOptions);
        fetchProduct(query);
        setIsModalOpen(false);
        setModalColorOption({});
        setModalColorOptionIndex(null);
      }
    } else {
      updatedColorOptions={
        ...modalColorOption,
        product_image: modalColorOption.product_image,
        imageGallery: modalColorOption.imageGallery
      };

      const result = await AddNewVariant(product._id, updatedColorOptions);
      if (result) {
        setColorOptions(updatedColorOptions);
        fetchProduct(query);
        setIsModalOpen(false);
        setModalColorOption({});
        setModalColorOptionIndex(null);
      }
    }
  }
};

const handleDeleColorOption=async(index)=>{
  const result = await deleteColorVariant(product._id, index);

  if (result) {
    fetchProduct(query);
  }
}

  const handleFieldChange = (fieldName, index, value) => {
    setFormData(prevFormData => {
      const updatedField = [...prevFormData[fieldName]];
      updatedField[index] = value;  
      return { ...prevFormData, [fieldName]: updatedField }; 
    });
  };
  
  
  const addField = (fieldName) => {
    setFormData(prevFormData => ({
      ...prevFormData,
      [fieldName]: [...prevFormData[fieldName], '']  
    }));
  };
  
  const removeField = (fieldName, index) => {
    setFormData(prevFormData => ({
      ...prevFormData,
      [fieldName]: prevFormData[fieldName].filter((_, i) => i !== index)  
    }));
  };
  
  return (
    <CModal
      visible={editProductModalVisible}
      onClose={() => setEditProductModalVisible(false)}
      size="xl"
    >
      <CModalHeader closeButton style={{ color: 'black', lineHeight: '1.2', fontWeight: '500' }}>
        <CModalTitle>Update Product</CModalTitle>
      </CModalHeader>
      <CModalBody style={{ maxHeight: '80vh', overflowY: 'auto' }}>
        <CForm>
          <CRow>
            <CCol xs="12" md="6">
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
                label={
                  <span style={{ color: '#969ba0' }}>
                    MRP Price <span style={{ color: 'red' }}>*</span>
                  </span>
                }
                name="mrp_price"
                type='number'
                value={formData.mrp_price}
                onChange={handleAddProductChange}
                className={errors.mrp_price ? 'is-invalid' : ''}
              />
              {errors.mrp_price && <div className="invalid-feedback">{errors.mrp_price}</div>}
            </CCol>
            <CCol xs="12" md="6">
              <CFormInput
                label={
                  <span>
                    Selling Price <span style={{ color: 'red' }}>*</span>
                  </span>
                }
                name="selling_price"
                type='number'
                value={formData.selling_price}
                onChange={handleAddProductChange}
                className={errors.selling_price ? 'is-invalid' : ''}
              />
              {errors.selling_price && (
                <div className="invalid-feedback">{errors.selling_price}</div>
              )}
            </CCol>

          </CRow>
          <CRow>
            <CCol xs="12" md="6">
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
            <CCol xs="12" md="6">
              <CFormInput
                label={
                  <span>
                    Stock Quantity <span style={{ color: 'red' }}>*</span>
                  </span>
                }
                name="stock_quantity"
                type='number'
                value={formData.stock_quantity}
                onChange={handleAddProductChange}
                className={errors.stock_quantity ? 'is-invalid' : ''}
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
              <CFormTextarea
                label={
                  <span>
                    Care Instruction <span style={{ color: 'red' }}>*</span>
                  </span>
                }
                name="netQuantity"
                value={formData.care_instruction}
                onChange={handleAddProductChange}
              />

            </CCol>

          </CRow>
          <CRow>
  <CCol xs="12" md="6">
    <CFormLabel htmlFor="highlight">Highlight</CFormLabel>
    {formData.highlight.map((highlightItem, index) => (
      <div key={index} className="d-flex align-items-center mb-2">
        <CFormInput
          type="text"
          value={highlightItem}
          onChange={(e) => handleFieldChange('highlight', index, e.target.value)}
        />
        <CButton color="danger" size="sm" onClick={() => removeField('highlight', index)}>Remove</CButton>
      </div>
    ))}
    <CButton color="primary" onClick={() => addField('highlight')}>Add Highlight</CButton>
  </CCol>

  <CCol xs="12" md="6">
    <CFormLabel htmlFor="return_policy">Return Policy</CFormLabel>
    {formData.return_policy.map((returnPolicyItem, index) => (
      <div key={index} className="d-flex align-items-center mb-2">
        <CFormInput
          type="text"
          value={returnPolicyItem}
          onChange={(e) => handleFieldChange('return_policy', index, e.target.value)}
        />
        <CButton color="danger" size="sm" onClick={() => removeField('return_policy', index)}>Remove</CButton>
      </div>
    ))}
    <CButton color="primary" onClick={() => addField('return_policy')}>Add Return Policy</CButton>
  </CCol>
</CRow>


          {product.colorOption.map((colorOption, index) => (
            <CCard key={index} className="mb-3">
              <CCardHeader className="bg-light d-flex justify-content-between">
                <strong>Color Option {index + 1}</strong>
                <CButton color="info" onClick={() => handleEditColorOption(colorOption, index)}> Edit</CButton>
                <CButton color="danger" onClick={() => handleDeleColorOption(colorOption._id)}>Delete</CButton>
              </CCardHeader>
              <CCardBody>
                <CRow className="align-items-center">
                  <CCol md={6}>
                    <CFormLabel>Color Name</CFormLabel>
                    <CFormInput
                      type="text"
                      placeholder="Enter Color Name"
                      value={colorOption.colorName}
                      disabled
                    />
                  </CCol>
                  <CCol md={6}>
                    <CFormLabel>Product Name</CFormLabel>
                    <CFormInput
                      type="text"
                      placeholder="Enter Product Name"
                      value={colorOption.productName}
                      disabled
                    />
                  </CCol>
                </CRow>
                <CRow className="align-items-center">
        <CCol md={6}>
          <CFormLabel>Stock Quantity</CFormLabel>
          <CFormInput
            type="text"
            placeholder="Enter Color Name"
            value={colorOption.stock_quantity || ''}
            disabled

          />
        </CCol>
        <CCol md={6}>
          <CFormLabel>SKU</CFormLabel>
          <CFormInput
            type="text"
            placeholder="Enter Product Name"
            value={colorOption.SKU || ''}
            disabled

          />
        </CCol>
      </CRow>
                <CRow className='d-flex justify-content-start align-items-start mt-2'>
                  <CCol md={6}>
                    <CFormLabel>Product Image</CFormLabel>
                    <img
                      src={colorOption.product_image}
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
                  </CCol>
                  <CCol md={6}>
                    <CFormLabel>Image Gallery</CFormLabel>
                    <div className="d-flex flex-wrap mt-2">
                      {colorOption.imageGallery.map((image, i) => (
                        <img
                          key={i}
                          src={image}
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
              </CCardBody>
            </CCard>
          ))}
          <CModal visible={isModalOpen} onClose={() => setIsModalOpen(false)} size="xl"
          >
            <CModalHeader>
              {/* <CModalTitle>Edit Color Option</CModalTitle> */}
              <CModalTitle>{modalColorOptionIndex !== null ? "Edit Color Option" : "Add New Color Option"}</CModalTitle>

            </CModalHeader>
            <CModalBody>
              <CRow className="align-items-center">
                <CCol md={6}>
                  <CFormLabel>Color Name</CFormLabel>
                  <CFormInput
                    type="text"
                    placeholder="Enter Color Name"
                    value={modalColorOption.colorName || ''}
                  onChange={(e) => handleColorModalChange('colorName', e)}
                  />
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Product Name</CFormLabel>
                  <CFormInput
                    type="text"
                    placeholder="Enter Product Name"
                    value={modalColorOption.productName || ''}
                  onChange={(e) => handleColorModalChange('productName', e)}
                  />
                </CCol>
              </CRow>
              <CRow className="align-items-center">
                <CCol md={6}>
                  <CFormLabel>Stock Quantity</CFormLabel>
                  <CFormInput
                    type="text"
                    placeholder="Enter Stock Quantity"
                    value={modalColorOption.stock_quantity || ''}
                  onChange={(e) => handleColorModalChange('stock_quantity', e)}
                  />
                </CCol>
                <CCol md={6}>
                  <CFormLabel>SKU</CFormLabel>
                  <CFormInput
                    type="text"
                    placeholder="Enter SKU"
                    value={modalColorOption.SKU || ''}
                  onChange={(e) => handleColorModalChange('SKU', e)}
                  />
                </CCol>
              </CRow>
              <CRow className='d-flex align-items-start mt-2'>
                <CCol md={6}>
                  <CFormLabel>Product Image</CFormLabel>
                  <CFormInput
                    type="file"
                    placeholder="Select Product Image"
                    onChange={(e) => handleColorModalChange('product_image', e)}
                  />
                  {modalColorOption.product_image_preview && (
                    <img
                      src={modalColorOption.product_image_preview}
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
                    onChange={(e) => handleColorModalChange('imageGallery', e)}
                  />
                  <div className="d-flex flex-wrap mt-2">
                    {modalColorOption.imageGalleryPreviews &&
                      modalColorOption.imageGalleryPreviews.map((preview, i) => (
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
            </CModalBody>
            <CModalFooter>
              <CButton color="secondary" onClick={() => setIsModalOpen(false)}>
                Cancel
              </CButton>
              <CButton color="primary" onClick={()=>handleSaveColorModal()} >
                Save
              </CButton>
            </CModalFooter>
          </CModal>

          <CButton
  color="primary"
  onClick={() => handleEditColorOption(null)}
>
  Add New Color Variant
</CButton>


          <CModalFooter style={{ borderTop: 'none' }}>
            <CButton color="secondary" onClick={() => setEditProductModalVisible(false)}>
              Cancel
            </CButton>

            <CButton
              color="primary"
              onClick={handleSubmit}
              disabled={isLoading}

            >
              {isLoading ? 'Processing...' : 'Update'}
            </CButton>
          </CModalFooter>
        </CForm>
      </CModalBody>
    </CModal>
  )
}

export default EditProduct

