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

import { addOffer, getOffer, deleteOffer, updateOffer, updateStatus } from '../../../action/offer';
import Pagination from '../../pagination/pagination';
const Offers = () => {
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
  const [entries, setEntries] = useState(10);
  const [totalCoupon,setTotalCoupon]=useState(0)
  useEffect(() => {
    fetchOffers();
  }, [page, search, fromDate, toDate, entries]);

  const fetchOffers = async () => {
    const query = { page, search, fromDate, toDate, entries };
    const response = await getOffer(query);
    if (response) {
      setOffers(response.result.coupons);
      setTotalPages(response.result.totalPages);
      setTotalCoupon(response.result.totalCount)
    }
  };

  const handleAddOffer = async (e) => {
    debugger
    e.preventDefault();
    const newOffer = { couponName: offerName, discount, expiry: expiryDate };
    const response = await addOffer(newOffer);
    if (response) {
      fetchOffers();
      setOfferName('');
      setDiscount('');
      setExpiryDate('');
      setModalVisible(false);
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

  const openEditModal = (offer) => {
    setCurrentOffer(offer);
    setOfferName(offer.couponName);
    setDiscount(offer.discount);
    setExpiryDate(offer.expiry);
    setModalVisible(true);
  };

  const handleEditOffer = async (e) => {
    e.preventDefault();
    if (currentOffer) {
      const updatedData = { couponName: offerName, discount, expiry: expiryDate };
      await handleUpdateOffer(currentOffer._id, updatedData);
      setModalVisible(false);
      setCurrentOffer(null);
      setOfferName('');
      setDiscount('');
      setExpiryDate('');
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


  const handleEntriesChange = (e) => {
    setQuery({ ...query, page: 1, entries: parseInt(e.target.value, 10) });
  };


  return (
    <div>
      <h2>Coupan</h2>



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
        <div className='me-3'>
          <CFormInput type="search" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        <div className='me-3'>
          <CButton className='button-add' onClick={() => setModalVisible(true)}>
            <CIcon icon={cilPlus} style={{ color: 'white' }} /> ADD
          </CButton>
        </div>
      </div>
      <div className="table-responsive">



        <table id="example" class="table table-striped w-100">

          <CTableHead>
            <CTableRow>
              <CTableHeaderCell scope="col" style={{ textAlign: 'center' }}>S.No</CTableHeaderCell>
              <CTableHeaderCell scope="col" style={{ textAlign: 'center' }}>Coupon Name</CTableHeaderCell>
              <CTableHeaderCell scope="col" style={{ textAlign: 'center' }}>Coupon Code</CTableHeaderCell>
              <CTableHeaderCell scope="col" style={{ textAlign: 'center' }}>Discount/Offer</CTableHeaderCell>
              <CTableHeaderCell scope="col" style={{ textAlign: 'center' }}>Expiry Date</CTableHeaderCell>
              <CTableHeaderCell scope="col" style={{ textAlign: 'center' }}>Status</CTableHeaderCell>
              <CTableHeaderCell scope="col" style={{ textAlign: 'center' }}>Action</CTableHeaderCell>
            </CTableRow>
          </CTableHead>
          <CTableBody>
            {offers.length === 0 ? (
              <CTableRow>
                <CTableDataCell colSpan="7" className="text-center">No data found</CTableDataCell>
              </CTableRow>
            ) : (
              offers.map((offer, index) => (
                <CTableRow key={offer.id}>
                  <CTableDataCell style={{ textAlign: 'center' }}>{index + 1}</CTableDataCell>
                  <CTableDataCell style={{ textAlign: 'center' }}>{offer.couponName}</CTableDataCell>
                  <CTableDataCell style={{ textAlign: 'center' }}>{offer.couponCode}</CTableDataCell>
                  <CTableDataCell style={{ textAlign: 'center' }}>{offer.discount}%</CTableDataCell>
                  <CTableDataCell style={{ textAlign: 'center' }}>{new Date(offer.expiry).toLocaleDateString()}</CTableDataCell>
                  <CTableDataCell style={{ textAlign: 'center' }}>{offer.status}</CTableDataCell>
                  <CTableDataCell style={{ textAlign: 'center' }}>
                    <CButton className="c-button-primary me-2" onClick={() => openEditModal(offer)}>
                      <CIcon icon={cilPencil} style={{ color: 'blue' }} />
                    </CButton>
                    <CButton
                      className={`c-button-${offer.status === 'active' ? 'success' : 'danger'}`}
                      onClick={() => handleStatusToggle(offer._id, offer.status)}
                    >
                      <CIcon icon={offer.status === 'active' ? cilCheckCircle : cilBan} />
                    </CButton>
                    <CButton className="c-button-danger me-2" onClick={() => handleDeleteOffer(offer._id)}>
                      <CIcon icon={cilTrash} style={{ color: 'red' }} />
                    </CButton>
                  </CTableDataCell>
                </CTableRow>
              ))
            )}
          </CTableBody>
        </table>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', }}>
          <div >
            <strong>Showing {(page - 1) * entries + 1} to {Math.min(page * entries, totalCoupon)} of {totalCoupon} entries</strong>
          </div>
          <div style={{ marginLeft: 'auto' }}>
            <span>Show</span>
            <select value={entries} onChange={handleEntriesChange} style={{ marginLeft: '5px' }}>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
            <span>entries</span>
          </div>
        </div>
        <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
      </div>
     

      {/* Modal for adding/editing offer */}
      <CModal visible={modalVisible} onClose={() => setModalVisible(false)}>
        <CModalBody>
          <CForm onSubmit={currentOffer ? handleEditOffer : handleAddOffer}>
            <CInputGroup className="mb-3">
              <CInputGroupText>Offer Name</CInputGroupText>
              <CFormInput
                type="text"
                value={offerName}
                onChange={(e) => setOfferName(e.target.value)}
                required
              />
            </CInputGroup>
            <CInputGroup className="mb-3">
              <CInputGroupText>Discount</CInputGroupText>
              <CFormInput
                type="text"
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
                required
              />
            </CInputGroup>
            <CInputGroup className="mb-3">
              <CInputGroupText>Expiry Date</CInputGroupText>
              <CFormInput
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                required
                pattern="\d{4}-\d{2}-\d{2}"
              />
            </CInputGroup>
            <CButton type="submit" color="primary">{currentOffer ? 'Update Offer' : 'Add Offer'}</CButton>
          </CForm>
        </CModalBody>
        <CModalFooter className="text-center">
          <CButton color="secondary" onClick={() => setModalVisible(false)}>Close</CButton>
        </CModalFooter>
      </CModal>
    </div>
  );
};

export default Offers;

