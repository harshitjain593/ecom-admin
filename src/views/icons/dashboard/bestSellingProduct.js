import React from 'react';
import {
  CCard,
  CCardHeader,
  CCardBody,
  CTable,
  CTableHead,
  CTableBody,
  CTableRow,
  CTableHeaderCell,
  CTableDataCell,
  CButton,
} from '@coreui/react';
import { useNavigate } from 'react-router-dom'; 

const BestSellingProduct = ({ bestSellingProducts }) => {
  console.log(bestSellingProducts,"best ")
  const navigate = useNavigate();

  if (!bestSellingProducts || !Array.isArray(bestSellingProducts) || bestSellingProducts.length === 0) {
    return null; 
  }

  const rows = bestSellingProducts.map(product => ({
    productImage: product.product.productImage,
    product_name: product.product.product_name,
    stock_quantity: product.product.stock_quantity,
    category: product.product.category,
    selling_price: product.product.selling_price
  }));

  return (
    <CCard>
      <CCardHeader className="d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Best Selling Products</h5>
        <CButton color="link" className="p-0" onClick={() => navigate('/product-list')} style={{ color: 'blue', cursor: 'pointer' }}>
          View All
        </CButton>
      </CCardHeader>
      <CCardBody>
        <CTable hover responsive className="mb-0" align="middle">
          <CTableHead>
            <CTableRow>
              <CTableHeaderCell>Image</CTableHeaderCell>
              <CTableHeaderCell>Title</CTableHeaderCell>
              <CTableHeaderCell>Category</CTableHeaderCell>
              <CTableHeaderCell>Price</CTableHeaderCell>
              <CTableHeaderCell>Quantity</CTableHeaderCell>
            </CTableRow>
          </CTableHead>
          <CTableBody>
            {rows.slice(0, 5).map((item, index) => (
              <CTableRow key={index}>
                <CTableDataCell>
                  <img src={item.productImage} alt={item.product_name} style={{ width: "50px", height: "50px", borderRadius: "30%" }} />
                </CTableDataCell>
                <CTableDataCell>
                  <div className="d-flex flex-column">
                    <strong>{item.product_name}</strong>
                  </div>
                </CTableDataCell>
                <CTableDataCell>{item.category}</CTableDataCell>
                <CTableDataCell>{item.selling_price}</CTableDataCell>
                <CTableDataCell>{item.stock_quantity}</CTableDataCell>
              </CTableRow>
            ))}
          </CTableBody>
        </CTable>
      </CCardBody>
    </CCard>
  );
};

export default BestSellingProduct;
