import React from 'react';
import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CInputGroup,
  CFormSelect,
  CFormInput,
  CRow,
  CTable,
  CTableHead,
  CTableBody,
  CTableRow,
  CTableHeaderCell,
  CTableDataCell,
  CPagination,
  CPaginationItem,
} from '@coreui/react';

const Dropdowns = () => {
  return (
    <>
      <CRow>
        <CCol xs={12}>
          <CCard className="mb-4">
            <CCardHeader>
              <strong>Delivery Order</strong>
            </CCardHeader>
            <CCardBody>
              <div className="d-flex justify-content-between">
                <div>
                  <CButton color="primary">COPY</CButton>
                  <CButton color="primary" className="mx-2">CSV</CButton>
                  <CButton color="primary">EXCEL</CButton>
                  <CButton color="primary" className="mx-2">PDF</CButton>
                  <CButton color="primary">PRINT</CButton>
                </div>
                <CInputGroup className="w-auto">
                  <CFormSelect>
                    <option value="10">10</option>
                    <option value="25">25</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                  </CFormSelect>
                  <CFormInput placeholder="Search" />
                </CInputGroup>
              </div>
              <CTable hover className="mt-3">
                <CTableHead>
                  <CTableRow class="dark">
                    <CTableHeaderCell scope="col">S.No</CTableHeaderCell>
                    <CTableHeaderCell scope="col">Date</CTableHeaderCell>
                    <CTableHeaderCell scope="col">Name</CTableHeaderCell>
                    <CTableHeaderCell scope="col">Email</CTableHeaderCell>
                    <CTableHeaderCell scope="col">ProductName</CTableHeaderCell>
                    <CTableHeaderCell scope="col">Status</CTableHeaderCell>
                    <CTableHeaderCell scope="col">Action</CTableHeaderCell>
                  </CTableRow>
                </CTableHead>
                <CTableBody>
                  <CTableRow>
                    <CTableDataCell>1</CTableDataCell>
                    <CTableDataCell>20/05/2024</CTableDataCell>
                    <CTableDataCell>Shubham</CTableDataCell>
                    <CTableDataCell>shubham@gmail.com</CTableDataCell>
                    <CTableDataCell>Plates</CTableDataCell>
                    <CTableDataCell>Pending</CTableDataCell>
                    <CTableDataCell>
                      <CButton color="warning">UPDATE</CButton>
                    </CTableDataCell>
                  </CTableRow>
                </CTableBody>
              </CTable>
              <CPagination className="d-flex justify-content-end mt-3">
                <CPaginationItem>1</CPaginationItem>
                <CPaginationItem>2</CPaginationItem>
                <CPaginationItem>3</CPaginationItem>
                <CPaginationItem>4</CPaginationItem>
                <CPaginationItem>5</CPaginationItem>
                <CPaginationItem disabled>...</CPaginationItem>
                <CPaginationItem>10</CPaginationItem>
                <CPaginationItem>Next</CPaginationItem>
              </CPagination>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  );
}

export default Dropdowns;
