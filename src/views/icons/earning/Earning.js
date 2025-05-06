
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
  CModalBody,
  CModalFooter,
  CForm,
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilMagnifyingGlass, cilTrash, cilPencil, cilPlus, cilCheckCircle, cilBan } from '@coreui/icons';
import '../../../scss/offer.scss';
import { toast } from 'react-toastify';
import { addOffer, getOffer, deleteOffer, updateOffer, updateStatus } from '../../../action/offer';
import { color } from 'chart.js/helpers';
import { Colors } from 'chart.js';

const CoreUIIcons= () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [offerName, setOfferName] = useState('');
  const [discount, setDiscount] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [offers, setOffers] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [currentOffer, setCurrentOffer] = useState(null);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchOffers();
  }, [page, search, fromDate, toDate]);

  const fetchOffers = async () => {
    const query = { page, search, fromDate, toDate };
    const response = await getOffer(query);
    if (response) {
      setOffers(response.result.coupons);
      setTotalPages(response.result.totalPages);
    }
  };


  const handleDeleteOffer = async (id) => {
    const response = await deleteOffer(id);
    if (response) {
      fetchOffers();
    }
  };

  const handleUpdateOffer = async (id, updatedData) => {
    const response = await updateOffer(id, updatedData);
    if (response) {
      fetchOffers();
    }
  };

  const handleStatusToggle = async (id, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    const response = await updateStatus(id, newStatus);
    if (response) {
      fetchOffers();
    }
  };



  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  const handleReset = () => {
    setSearch('');
    setFromDate('');
    setToDate('');
    setPage(1);
    fetchOffers();
  };
  const iconStyles = {
    color: 'red',
  };

  return (
    <div >
        <h2>Earning</h2>  
      <div className="d-flex justify-content-between align-items-center flex-wrap p-3 bg-light border rounded">
      <div className="button-group d-flex align-items-center mb-3 mb-md-0">
        <button className="btn btn-outline-primary me-2 mb-2">COPY</button>
        <button className="btn btn-outline-primary me-2 mb-2">CSV</button>
        <button className="btn btn-outline-primary me-2 mb-2">EXCEL</button>
        <button className="btn btn-outline-primary me-2 mb-2">PDF</button>
        <button className="btn btn-outline-primary mb-2">PRINT</button>
      </div>
          
        <div className='me-3'>
          <CFormInput type="date" placeholder="Start Date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
        </div>
        <div className='me-3'>
          <CFormInput type="date" placeholder="End Date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
        </div>
        <div className='me-3' >
          <CInputGroup className="c-input-group">
            <CFormInput type="search" placeholder="Search" className="c-form-input" value={search} onChange={(e) => setSearch(e.target.value)} />
          </CInputGroup>
        </div>

      </div>

      <div className="table-responsive">
    
  

      <table id="example" class="table table-striped w-100">
 <CTableHead   color="dark"style={{ position: 'sticky', top: 0, zIndex: 1, backgroundColor: 'black', color: 'white'  ,border:'none'}}>
 <CTableRow>

            <CTableHeaderCell scope="col">S.No</CTableHeaderCell>
            <CTableHeaderCell scope="col">Date</CTableHeaderCell>
            <CTableHeaderCell scope="col">Name</CTableHeaderCell>
            <CTableHeaderCell scope="col">Email</CTableHeaderCell>
            <CTableHeaderCell scope="col">Address</CTableHeaderCell>
          

          </CTableRow>
        </CTableHead>
        <CTableBody>

          <CTableRow>
            <CTableDataCell>1</CTableDataCell>
            <CTableDataCell>20/05/2024</CTableDataCell>
            <CTableDataCell>Shubham</CTableDataCell>
            <CTableDataCell>subham@gmail.com</CTableDataCell>
            <CTableDataCell>Delhi</CTableDataCell>
            {/* <CTableDataCell> <CButton className="c-button-primary me-2" onClick={() => openEditModal(offer)}
              >
            <CIcon icon={cilPencil}  />
          </CButton>
          <CButton className="c-button-danger me-2" onClick={() => handleDeleteOffer(offer._id)}>
            <CIcon icon={cilTrash}  style={iconStyles}  />
          </CButton></CTableDataCell> */}

          </CTableRow>

        </CTableBody>

      </table>
      </div>

      <CPagination aria-label="Page navigation example">
        <CPaginationItem disabled={page === 1} onClick={() => handlePageChange(page - 1)}>
          Previous
        </CPaginationItem>
        <CPaginationItem>{page}</CPaginationItem>
        <CPaginationItem disabled={page === totalPages} onClick={() => handlePageChange(page + 1)}>
          Next
        </CPaginationItem>
      </CPagination>



    </div>
  );
};

export default CoreUIIcons;

