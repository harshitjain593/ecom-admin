import React from 'react';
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
  CButton,
} from '@coreui/react';
import { useNavigate } from 'react-router-dom'; // Ensure correct import

const RecentCustomer = ({ recentCustomer }) => {
  const navigate = useNavigate(); // Use navigate from react-router-dom

  if (!recentCustomer || !Array.isArray(recentCustomer.newCustomer) || recentCustomer.newCustomer.length === 0) {
    return null; // Return null if no valid data is present
  }

  const rows = recentCustomer.newCustomer.map(customer => ({
    imageUrl: customer.image,
    name: customer.name,
    mobile: customer.mobile, // Assuming mobile is a field in the customer object
  }));

  return (
    <CCard>
      <CCardHeader className="d-flex align-items-center" style={{ paddingTop: '1rem' }}>
        <h5 className="me-auto">New Customers</h5>
        <CButton
          color="link"
          className="p-0"
          onClick={() => navigate('/theme/profile')}
          style={{ color: 'blue', cursor: 'pointer' }}
        >
          View All
        </CButton>
      </CCardHeader>
      <CContainer>
        <CTable className="min-w-800" aria-label="table in dashboard">
          <CTableHead>
            <CTableRow>
              <CTableDataCell>Image</CTableDataCell>
              <CTableDataCell>Name</CTableDataCell>
              <CTableDataCell>Mobile</CTableDataCell>
            </CTableRow>
          </CTableHead>
          <CTableBody>
            {rows.slice(0, 5).map((item, index) => (
              <CTableRow hover key={index}>
                <CTableDataCell>
                <div className="reviewer-info" style={{ display: 'flex', alignItems: 'center' }}>
                  {item.profile ? (
                    <img src={item.profile} alt={item.name} style={{ width: '30px', height: '30px', borderRadius: '50%', marginRight: '10px' }} />
                  ) : (
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      backgroundColor: '#d8c3e3',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: '10px',
                      textTransform: 'uppercase',
                      fontSize: '14px'
                    }}>
                      {item.name.charAt(0)}
                    </div>
                  )}
                  <div>
                    {item.name}
                    <br />
                    {item.email}
                  </div>
                </div>                </CTableDataCell>
                <CTableDataCell>{item.name}</CTableDataCell>
                <CTableDataCell>{item.mobile}</CTableDataCell>
              </CTableRow>
            ))}
          </CTableBody>
        </CTable>
      </CContainer>
    </CCard>
  );
};

export default RecentCustomer;
