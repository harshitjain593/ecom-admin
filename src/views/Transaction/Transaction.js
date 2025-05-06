import React, { useState, useEffect } from 'react';
import {
  CButton,
  CCol,
  CContainer,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CPagination,
  CPaginationItem,
  CFormSelect,
  CModal,
  CModalHeader,
  CModalFooter,
  CModalBody,
  CModalTitle
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilMagnifyingGlass } from '@coreui/icons';

const Transaction = () => {
  

  return (
    <div>

        <h2>Transaction</h2>  
        <div className="d-flex justify-content-between align-items-center flex-wrap p-3 bg-light border rounded">
        <div className="button-group d-flex align-items-center mb-3 mb-md-0">
        <button className="btn btn-outline-primary me-2 mb-2">COPY</button>
        <button className="btn btn-outline-primary me-2 mb-2">CSV</button>
        <button className="btn btn-outline-primary me-2 mb-2">EXCEL</button>
        <button className="btn btn-outline-primary me-2 mb-2">PDF</button>
        <button className="btn btn-outline-primary mb-2">PRINT</button>
      </div>
        <div className='me-3'>
              <CFormInput
                type="date"
                name="fromDate"
                // value={fromDate}
              />
          </div>
          <div className='me-3'>

              <CFormInput
                type="date"
                name="toDate"
                // value={toDate}
              />
          </div>
        <div className='me-3' >
            <CFormInput type="search" placeholder="Search"
            //  value={search} 
            // onChange={handleSearchChange}
            />
        </div>
        <div className='me-3'>  <CButton 
        // onClick={resetFilters}
         style={{backgroundColor:'rgb(209, 156, 0)',color:'whitesmoke'}}>Reset</CButton></div>
       
      
      </div>
     
      
      <div className="table-responsive">
      <table id="example" class="table table-striped w-100">
        <CTableHead>
            <CTableRow>
              <CTableHeaderCell>S.No</CTableHeaderCell>
              <CTableHeaderCell>Date</CTableHeaderCell>
              <CTableHeaderCell>CIN No.</CTableHeaderCell>
              <CTableHeaderCell>Name</CTableHeaderCell>
              <CTableHeaderCell>Mobile No</CTableHeaderCell>
              <CTableHeaderCell>Transaction ID</CTableHeaderCell>
              <CTableHeaderCell>Amount</CTableHeaderCell>
              <CTableHeaderCell>Status</CTableHeaderCell>

            </CTableRow>
          </CTableHead>
          <CTableBody>
          
              <CTableRow> 
                <CTableDataCell >1</CTableDataCell>
                <CTableDataCell ></CTableDataCell>
                <CTableDataCell ></CTableDataCell>
                <CTableDataCell ></CTableDataCell>
                <CTableDataCell ></CTableDataCell>
                <CTableDataCell ></CTableDataCell>
               
               
                <CTableDataCell   >{/* Cancelled By */}</CTableDataCell>
                <CTableDataCell   >{/* Action */}</CTableDataCell>
              </CTableRow>
           
          </CTableBody>
        </table>
      </div>

      
      {/* <CRow className="mt-4">
        <CCol md={6}>
          <p>Showing {orders.length} of {totalPages * itemsPerPage} entries</p>
        </CCol>
        <CCol md={6}>
          <CPagination className="justify-content-end">
            <CPaginationItem disabled={currentPage === 1} onClick={() => handlePageChange(currentPage - 1)}>Previous</CPaginationItem>
            {[...Array(totalPages)].map((_, i) => (
              <CPaginationItem
                key={i + 1}
                active={i + 1 === currentPage}
                onClick={() => handlePageChange(i + 1)}
              >
                {i + 1}
              </CPaginationItem>
            ))}
            <CPaginationItem disabled={currentPage === totalPages} onClick={() => handlePageChange(currentPage + 1)}>Next</CPaginationItem>
          </CPagination>
          
     
        </CCol>
      </CRow> */}
    </div>
  );
};

export default Transaction;

