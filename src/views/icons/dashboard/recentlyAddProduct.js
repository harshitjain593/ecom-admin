// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//   CAvatar,
//   CCard,
//   CCardHeader,
//   CCardBody,
//   CTable,
//   CTableHead,
//   CTableBody,
//   CTableRow,
//   CTableHeaderCell,
//   CTableDataCell,
//   CButton,
// } from '@coreui/react';

// const RecentlyAddedProducts = ({ recentAddProduct }) => {
//   const navigate = useNavigate();

//   if (!recentAddProduct || !Array.isArray(recentAddProduct) || recentAddProduct.length === 0) {
//     return null; // Return null if no valid data is present
//   }
//   const rows = recentAddProduct.recentAddProduct.map(product => ({
//     productImage: product.productImage,
//     product_name: product.product_name,
//     stock_quantity: product.mobile, 
//     category:product.category,
//     selling_price:product.selling_price
//   }));
//   return (
//     <CCard>
//       <CCardHeader className="d-flex justify-content-between align-items-center">
//         <h5 className="mb-0">Recently Added Products</h5>
//         <CButton
//           color="link"
//           className="p-0"
//           onClick={() => navigate('/admin/products')}
//           style={{ color: 'blue', cursor: 'pointer' }}
//         >
//           View All
//         </CButton>
//       </CCardHeader>
//       <CCardBody>
//         <CTable hover responsive className="mb-0" align="middle">
//           <CTableHead>
//             <CTableRow>
//               <CTableHeaderCell>Image</CTableHeaderCell>
//               <CTableHeaderCell>Title</CTableHeaderCell>
//               <CTableHeaderCell>Category</CTableHeaderCell>
//               <CTableHeaderCell>Price</CTableHeaderCell>
//               <CTableHeaderCell>Quantity</CTableHeaderCell>
//             </CTableRow>
//           </CTableHead>
//           <CTableBody>
//             {rows.slice(0, 5).map((item, index) => (
//               <CTableRow key={index}>
//                 <CTableDataCell>
//                   <CAvatar src={item.productImage} alt={item.product_name} />
//                 </CTableDataCell>
//                 <CTableDataCell>
//                   <div className="d-flex flex-column">
//                     <strong>{item.product_name}</strong>
//                   </div>
//                 </CTableDataCell>
//                 <CTableDataCell>{item.category}</CTableDataCell>
//                 <CTableDataCell>{item.selling_price}</CTableDataCell>
//                 <CTableDataCell>{item.stock_quantity}</CTableDataCell>
//               </CTableRow>
//             ))}
//           </CTableBody>
//         </CTable>
//       </CCardBody>
//     </CCard>
//   );
// };

// export default RecentlyAddedProducts;
import React from 'react';
import { CAvatar, CCard, CCardHeader, CCardBody, CTable, CTableHead, CTableBody, CTableRow, CTableHeaderCell, CTableDataCell, CButton } from '@coreui/react';

const RecentlyAddedProducts = ({ recentAddProduct }) => {

  if (!recentAddProduct || !Array.isArray(recentAddProduct.recentAddProduct) || recentAddProduct.recentAddProduct.length === 0) {
    return null; // or render loading indicator or message
  }
console.log("hello")
  const rows = recentAddProduct.recentAddProduct.map(product => ({
    productImage: product.productImage,
    product_name: product.product_name,
    stock_quantity: product.stock_quantity,
    category: product.category,
    selling_price: product.selling_price
  }));

  console.log(rows,"rows")
  return (
    <CCard>
      <CCardHeader className="d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Recently Added Products</h5>
        <CButton color="link" className="p-0" onClick={() => console.log('View All clicked')} style={{ color: 'blue', cursor: 'pointer' }}>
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
                  <img src={item.productImage} alt={item.product_name} style={{width:"50px",height:"50px",borderRadius:"30%"}}/>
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

export default RecentlyAddedProducts;
