


import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProductList, deleteProduct, updateProduct } from '../../../action/productAction';
import { CModal, CModalHeader, CModalBody, CModalFooter, CButton, CRow, CCol, CFormInput } from '@coreui/react';
import '../../../scss/profile.scss';
import CIcon from '@coreui/icons-react';
import { cilPencil } from '@coreui/icons';
import { cilTrash } from '@coreui/icons';
const ProductList = () => {
  const dispatch = useDispatch();
  const [page, setPage] = useState(1); // State for page number
  const { ItemList, TotalPage } = useSelector(state => state.product);
  const [query, setQuery] = useState({
    page: page,
    searchValue: ""
  })
  console.log(query)
  const [modalVisible, setModalVisible] = useState(false);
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
    shipping_option: ''
  });
  const [currentProductId, setCurrentProductId] = useState(null);

  useEffect(() => {
    dispatch(getProductList(query));
  }, [dispatch, query]);

  const handleDelete = (productId) => {
    dispatch(deleteProduct(productId));
  };

  const handleEdit = (product) => {
    setFormData(product);
    setCurrentProductId(product._id);
    setModalVisible(true);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = () => {
    const updatedFormData = new FormData();
    for (const key in formData) {
      updatedFormData.append(key, formData[key]);
    }
    console.log(updatedFormData, "update ");
    dispatch(updateProduct(currentProductId, formData));
    setModalVisible(false);
  };
  const handlePageChange = (pageNum) => {
    console.log(pageNum, "page")
    setPage(pageNum)
    setQuery({ ...query, page: pageNum });
  };


  return (
   
    <div className="container mt-4">
       <h2>All Products</h2>
       <div style={{display:'flex'}}>
       <button className="btn small"    style={{ backgroundColor: '#d19c00', padding: '4px 8px', color: 'white', border: 'none' }}> COPY</button>
         <button className="btn action small"   style={{ backgroundColor: '#d19c00', padding: '4px 8px', color: 'white', border: 'none' }}>CSV</button>
         <button className="btn action small"   style={{ backgroundColor: '#d19c00', padding: '4px 8px', color: 'white', border: 'none' }}>EXCEL</button>
          <button className="btn action small"    style={{ backgroundColor: '#d19c00', padding: '4px 8px', color: 'white', border: 'none' }}>PDF</button>
         <button className="btn action small"   style={{ backgroundColor: '#d19c00', padding: '4px 8px', color: 'white', border: 'none' }}>PRINT</button>
        <div>
        <button className="btn action small"    style={{ backgroundColor: '#d19c00', padding: '4px 8px', color: 'white', border: 'none' }}>Add Product</button>
        </div>
       </div>
      <h4 className="mb-3">Sort</h4>
      <div className="d-flex justify-content-between">
        <div className="form-group flex-fill mr-3">
          <label htmlFor="category">Category</label>
          <select className="form-control" id="category">
            <option>Category</option>
            <option>Men's Pants</option>
            <option>Men's Kurta</option>
            <option>Saree</option>
            <option>Lengha Choli</option>
          </select>
        </div>
        <div className="form-group flex-fill mx-3">
          <label htmlFor="availability">Availability</label>
          <select className="form-control" id="availability">
            <option>Availability</option>
            <option>Available</option>
            <option>Out of Stock</option>
          </select>
        </div>
        <div className="form-group flex-fill ml-3">
          <label htmlFor="sortByPrice">Sort By Price</label>
          <select className="form-control" id="sortByPrice">
            <option>Sort By Price</option>
            <option>Low to High</option>
            <option>High to Low</option>
          </select>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th className='striped'>S.No</th>
            <th className='striped'>Product Name</th>
            <th className='striped'>Sub Category</th>
            <th className='striped'>Category</th>
            <th className='striped'>MRP Price</th>
            <th className='striped'>Selling Price</th>
            <th className='striped'>Stock Quantity</th>
            <th className='striped'>Material</th>
            <th className='striped'>Color</th>
            <th className='striped'>Image</th>
            <th className='striped'>Action</th>
          </tr>
        </thead>
        <tbody>
          {ItemList.map((product, index) => (
            <tr key={product.id}>
              <td>{(page - 1) * 10 + index + 1}</td>
              <td>{product.product_name}</td>
              <td>{product.category}</td>
              <td>{product.sub_category}</td>
              <td>{product.mrp_price}</td>
              <td>{product.selling_price}</td>
              <td>{product.stock_quantity}</td>
              <td>{product.material}</td>
              <td>{product.color}</td>
              <td><img src={product.productImage} alt={product.product_name} width="50" /></td>
              <td>
                <div className="d-flex">
                  {/* <button className="btn btn-primary mr-2" onClick={() => handleEdit(product)}>
 Edit
    </button> */}


                  <button className="btn mr-2" onClick={() => handleEdit(product)}>
                    <CIcon icon={cilPencil} />
                  </button>
                  <button className=" btn mr-2" onClick={() => handleDelete(product._id)}>
                    <CIcon icon={cilTrash} />
                  </button>
                  {/* <button className="btn btn-danger" onClick={() => handleDelete(product._id)}>Delete</button> */}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <nav>
        <ul className="pagination">
          {Array.from({ length: TotalPage }, (_, i) => i + 1).map((pageNum) => (
            <li key={pageNum} className={`page-item ${page === pageNum ? "active" : ""}`}>
              <button className="page-link" onClick={() => handlePageChange(pageNum)}>
                {pageNum}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <CModal visible={modalVisible} onClose={() => setModalVisible(false)} size="xl">
        <CModalHeader><h1>Update Product</h1></CModalHeader>
        <CModalBody>
          <CRow className="mb-3">
            <h4 className="mb-3">Product Detail</h4>
            <CCol md={6}>
              <label htmlFor="product_name"><b>Product Name</b></label>
              <CFormInput type="text" name="product_name" placeholder="Product Name" value={formData.product_name} onChange={handleChange} />
            </CCol>
            <CCol md={6}>
              <label htmlFor="description"><b>Description</b></label>
              <CFormInput type="text" name="description" placeholder="Description" value={formData.description} onChange={handleChange} />
            </CCol>
          </CRow>
          <CRow className="mb-3">
            <CCol md={6}>
              <label htmlFor="mrp_price"><b>MRP Price</b></label>
              <CFormInput type="text" name="mrp_price" placeholder="MRP Price" value={formData.mrp_price} onChange={handleChange} />
            </CCol>
            <CCol md={6}>
              <label htmlFor="selling_price"><b>Selling Price</b></label>
              <CFormInput type="text" name="selling_price" placeholder="Selling Price" value={formData.selling_price} onChange={handleChange} />
            </CCol>
          </CRow>
          <CRow className="mb-3">
            <CCol md={6}>
              <label htmlFor="SKU"><b>SKU</b></label>
              <CFormInput type="text" name="SKU" placeholder="SKU" value={formData.SKU} onChange={handleChange} />
            </CCol>
            <CCol md={6}>
              <label htmlFor="stock_quantity"><b>Stock Quantity</b></label>
              <CFormInput type="text" name="stock_quantity" placeholder="Stock Quantity" value={formData.stock_quantity} onChange={handleChange} />
            </CCol>
          </CRow>
          <CRow className="mb-3">
            <CCol md={6}>
              <label htmlFor="productImage"><b>Product Image</b></label>
              <CFormInput type="file" name="productImage" placeholder="Product Image" onChange={handleChange} />
              {formData.productImage && typeof formData.productImage === 'string' && (
                <img src={formData.productImage} alt="Product" style={{ maxHeight: '200px', maxWidth: '100%' }}
                />
              )}
            </CCol>
            {/* <CCol md={6}>
              <label htmlFor="image_gallery"><b>Product Image n</b></label>
              <CFormInput type="file" name="image_gallery" placeholder="Product Gallery" onChange={handleChange} />
            </CCol> */}
          </CRow>
          <CRow className="mb-3">
            <h4 className="mb-3">Categorization</h4>

            <CCol md={6}>
              <label htmlFor="category"><b>Category</b></label>
              <CFormInput type="text" name="category" placeholder="Category" value={formData.category} onChange={handleChange} />
            </CCol>
            <CCol md={6}>
              <label htmlFor="sub_category"><b>Sub Category</b></label>
              <CFormInput type="text" name="sub_category" placeholder="Sub Category" value={formData.sub_category} onChange={handleChange} />
            </CCol>
          </CRow>
          <CRow className="mb-3">
            <h4 className="mb-3">SEO Information</h4>

            <CCol md={6}>
              <label htmlFor="seo_title"><b>SEO Title</b></label>
              <CFormInput type="text" name="seo_title" placeholder="SEO Title" value={formData.seo_title} onChange={handleChange} />
            </CCol>
            <CCol md={6}>
              <label htmlFor="seo_description"><b>SEO Description</b></label>
              <CFormInput type="text" name="seo_description" placeholder="SEO description" value={formData.seo_description} onChange={handleChange} />
            </CCol>
          </CRow>
          <CRow className="mb-3">
            <CCol md={6}>
              <label htmlFor="tag_keywords"><b>Tag/Keywords</b></label>
              <CFormInput type="text" name="tag_keywords" placeholder="Tag/Keywords" value={formData.tag_keywords} onChange={handleChange} />
            </CCol>
            <CCol md={6}>
              <label htmlFor="url_slug"><b>Url Slug</b></label>
              <CFormInput type="text" name="url_slug" placeholder="Url Slug" value={formData.url_slug} onChange={handleChange} />
            </CCol>
          </CRow>

          <CRow className="mb-3">
            <h4 className="mb-3">Additional Information</h4>

            <CCol md={6}>
              <label htmlFor="brand"><b>Brand</b></label>
              <CFormInput type="text" name="brand" placeholder="Brand" value={formData.brand} onChange={handleChange} />
            </CCol>
            <CCol md={6}>
              <label htmlFor="weight"><b>Weight</b></label>
              <CFormInput type="text" name="weight" placeholder="Weight" value={formData.weight} onChange={handleChange} />
            </CCol>
          </CRow>
          <CRow className="mb-3">
            <CCol md={6}>
              <label htmlFor="dimensions"><b>Dimensional</b></label>
              <CFormInput type="text" name="dimensions" placeholder="Dimensional *" value={formData.dimensions} onChange={handleChange} />
            </CCol>
            <CCol md={6}>
              <label htmlFor="material"><b>Material</b></label>
              <CFormInput type="text" name="material" placeholder="Material" value={formData.material} onChange={handleChange} />
            </CCol>
          </CRow>
          <CRow className="mb-3">
            <CCol md={6}>
              <label htmlFor="color">
                <b>Product Color</b>
              </label>
              <CFormInput
                type="text"
                name="color"
                placeholder="color"
                value={formData.color}
                onChange={handleChange}
              />
            </CCol>
          </CRow>
          <CRow className="mb-3">
            <h4 className="mb-3">Other Details</h4>

            <CCol md={6}>
              <label htmlFor="care_instruction"><b>Care Instruction</b></label>
              <CFormInput type="text" name="care_instruction" placeholder="Care Instruction" value={formData.care_instruction} onChange={handleChange} />
            </CCol>
            <CCol md={6}>
              <label htmlFor="return_policy"><b>Return Policy</b></label>
              <CFormInput type="text" name="return_policy" placeholder="Return Policy" value={formData.return_policy} onChange={handleChange} />
            </CCol>
          </CRow>
          <CRow className="mb-3">
            <CCol md={6}>
              <label htmlFor="shipping_option"><b>Shipping Option</b></label>
              <CFormInput type="text" name="shipping_option" placeholder="Shipping Option" value={formData.shipping_option} onChange={handleChange} />
            </CCol>
          </CRow>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setModalVisible(false)}>Close</CButton>
          <CButton color="primary" onClick={handleSubmit}>Save changes</CButton>
        </CModalFooter>
      </CModal>
    </div>
  );
}

export default ProductList;