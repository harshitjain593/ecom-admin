import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProductList, deleteProduct, updateProduct } from '../../../action/productAction';
import { CModal, CModalHeader, CModalBody, CModalFooter, CButton, CRow, CCol, CFormInput } from '@coreui/react';

const Alerts = () => {
  const dispatch = useDispatch();
  const { ItemList, TotalPage } = useSelector(state => state.product);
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
    dispatch(getProductList());
  }, [dispatch]);

  const handleDelete = (productId) => {
    dispatch(deleteProduct(productId));
  };

  const handleEdit = (product) => {
    console.log(product,"upda")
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
    console.log(updatedFormData,"update ")
    dispatch(updateProduct(currentProductId, formData));
    setModalVisible(false);
  };
  return (
     <div className="container mt-4">
     +

      <div className="card p-4 mb-4">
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
      </div>

      {/* All Products Section */}
      <h2>All Products</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>S.No</th>
            <th>Product Name</th>
            <th>Category</th>
            <th>Sub Category</th>
            <th>MRP Price</th>
            <th>Selling Price</th>
            <th>Stock Quantity</th>
            <th>Material</th>
            <th>Color</th>
            <th>Image</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {ItemList.map((product, index) => (
            <tr key={product.id}>
              <td>{index + 1}</td>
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
                <button className="btn btn-primary" onClick={() => handleEdit(product)}>Edit</button>
                <button className="btn btn-danger" onClick={() => handleDelete(product._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <nav aria-label="Page navigation example">
        <ul className="pagination">
          {Array.from({ length: TotalPage }, (_, i) => (
            <li className="page-item" key={i}>
              <a className="page-link" href="#" onClick={() => dispatch(getProductList(i + 1))}>
                {i + 1}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <CModal visible={modalVisible} onClose={() => setModalVisible(false)} size="xl">
        <CModalHeader><h1>Update Product</h1></CModalHeader>
        <CModalBody>
          <CRow className="mb-3">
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
              <label htmlFor="category"><b>Category</b></label>
              <CFormInput type="text" name="category" placeholder="Category" value={formData.category} onChange={handleChange} />
            </CCol>
            <CCol md={6}>
              <label htmlFor="sub_category"><b>Sub Category</b></label>
              <CFormInput type="text" name="sub_category" placeholder="Sub Category" value={formData.sub_category} onChange={handleChange} />
            </CCol>
          </CRow>
          <CRow className="mb-3">
            <CCol md={6}>
              <label htmlFor="productImage"><b>Product Image</b></label>
              <CFormInput type="file" name="productImage" placeholder="Product Image" onChange={handleChange} />
            </CCol>
            <CCol md={6}>
              <label htmlFor="image_gallery"><b>Product Image Gallery</b></label>
              <CFormInput type="file" name="image_gallery" placeholder="Product Gallery" onChange={handleChange} />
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

export default Alerts;
