import React from 'react'
import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CForm,
  CFormInput,
  CFormLabel,
  CRow,
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CPagination,
  CPaginationItem,
} from '@coreui/react'

const FormControl = () => {
  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardHeader>
            <strong>Subscribe</strong>
          </CCardHeader>
          <CCardBody>
            <CRow className="mb-3">
              <CCol>
                <CButton color="warning" className="mr-2">COPY</CButton>
                <CButton color="warning" className="mr-2">CSV</CButton>
                <CButton color="warning" className="mr-2">EXCEL</CButton>
                <CButton color="warning" className="mr-2">PDF</CButton>
                <CButton color="warning" className="mr-2">PRINT</CButton>
              </CCol>
              <CCol md={8} className="d-flex justify-content-end">
                <CForm className="d-flex align-items-center">
                  <CFormLabel className="me-2 mb-0">Entries</CFormLabel>
                  <CFormInput type="number" placeholder="Entries" className="me-3" />
                  <CFormLabel className="me-2 mb-0">Search</CFormLabel>
                  <CFormInput type="text" placeholder="Search" />
                </CForm>
              </CCol>
            </CRow>
            <CTable striped>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>S.No</CTableHeaderCell>
                  <CTableHeaderCell>Date</CTableHeaderCell>
                  <CTableHeaderCell>Name</CTableHeaderCell>
                  <CTableHeaderCell>Email</CTableHeaderCell>
                  <CTableHeaderCell>Address</CTableHeaderCell>
                  <CTableHeaderCell>Action</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                <CTableRow>
                  <CTableDataCell>1</CTableDataCell>
                  <CTableDataCell>20/05/2024</CTableDataCell>
                  <CTableDataCell>Shubham</CTableDataCell>
                  <CTableDataCell>shubham@gmail.com</CTableDataCell>
                  <CTableDataCell>Delhi</CTableDataCell>
                  <CTableDataCell>
                    <CButton color="warning">ANSWER</CButton>
                  </CTableDataCell>
                </CTableRow>
              </CTableBody>
            </CTable>
            <CPagination className="justify-content-center">
              <CPaginationItem disabled>Previous</CPaginationItem>
              <CPaginationItem active>1</CPaginationItem>
              <CPaginationItem>2</CPaginationItem>
              <CPaginationItem>3</CPaginationItem>
              <CPaginationItem>4</CPaginationItem>
              <CPaginationItem>5</CPaginationItem>
              <CPaginationItem>...</CPaginationItem>
              <CPaginationItem>10</CPaginationItem>
              <CPaginationItem>Next</CPaginationItem>
            </CPagination>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default FormControl
