import React from 'react';
import PropTypes from 'prop-types';
import {
  CCard,
  CCardHeader,
  CTable,
  CTableBody,
  CContainer,
  CTableHead,
  CTableRow,
  CTableDataCell,
  CAvatar,
} from '@coreui/react'; // Adjust based on actual imports and documentation

const RecentOrders = ({ recentOrders }) => {
  console.log(recentOrders, "recentOrders");

  return (
    <CCard>
      <CCardHeader className="d-flex align-items-center" style={{ paddingTop: '1rem' }}>
        <h5 className="me-auto">Recent Orders</h5>
      </CCardHeader>
      <CContainer>
        <CTable className="min-w-800" aria-label="table in dashboard">
          <CTableHead>
            <CTableRow>
              <CTableDataCell>Image</CTableDataCell>
              <CTableDataCell>Title</CTableDataCell>
              <CTableDataCell>Price</CTableDataCell>
              <CTableDataCell>Order Id</CTableDataCell>
              <CTableDataCell>Status</CTableDataCell>
            </CTableRow>
          </CTableHead>
          <CTableBody>
            {recentOrders && recentOrders.map((order, orderIndex) => (
              order.products && order.products.map((productItem, productIndex) => (
                productItem.product && (
                  <CTableRow hover key={`${orderIndex}-${productIndex}`}>
                    <CTableDataCell>
                      <CAvatar src={productItem.product.productImage} alt={productItem.product.product_name} />
                    </CTableDataCell>
                    <CTableDataCell>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontWeight: '500', fontSize: '0.875rem' }}>{productItem.product.product_name}</span>
                        <span style={{ fontSize: '0.75rem' }}>{productItem.product.brand}</span>
                      </div>
                    </CTableDataCell>
                    <CTableDataCell>{productItem.product.selling_price}</CTableDataCell>
                    <CTableDataCell>{order.orderNumber}</CTableDataCell>
                    <CTableDataCell>
                      <span className="badge bg-success">{order.trackingInfo[0].status}</span>
                    </CTableDataCell>
                  </CTableRow>
                )
              ))
            ))}
          </CTableBody>
        </CTable>
      </CContainer>
    </CCard>
  );
};

RecentOrders.propTypes = {
  recentOrders: PropTypes.arrayOf(PropTypes.shape({
    orderNumber: PropTypes.string.isRequired,
    products: PropTypes.arrayOf(PropTypes.shape({
      product: PropTypes.shape({
        product_name: PropTypes.string.isRequired,
        brand: PropTypes.string,
        selling_price: PropTypes.number,
        productImage: PropTypes.string,
      }),
    })),
  })),
};

RecentOrders.defaultProps = {
  recentOrders: [],
};

export default RecentOrders;
