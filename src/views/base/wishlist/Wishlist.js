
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
  CFormSelect,
  CPaginationItem,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
} from '@coreui/react';
import { getWishlist } from '../../../action/wishlist';
import '../../../scss/offer.scss';
import Pagination from '../../pagination/pagination';
const Tooltips = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [wishlist, setWishlist] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedWishlistItem, setSelectedWishlistItem] = useState(null);
  const [entries,setEntries]=useState(10)
  const [totalWishlist,setTotalWishlist]=useState(0)
  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const query = { page, search, fromDate, toDate,entries };
        const response = await getWishlist(query);
        if (response && response.result) {
          setWishlist(response.result.wishlist);
          setTotalPages(response.result.totalPages);
          setTotalWishlist(response.result.totalWishlist)
        }
      } catch (error) {
        console.error('Error fetching wishlist:', error);
      }
    };
    fetchWishlist();
  }, [page, search, fromDate, toDate]);

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  const handleReset = () => {
    setSearch('');
    setFromDate('');
    setToDate('');
    setPage(1);
    fetchWishlist();
  };
  const handleEntriesChange = (e) => {
    setEntries({entries: parseInt(e.target.value, 10) });
  };
  const openModal = (item) => {
    setSelectedWishlistItem(item);
    setModalOpen(true);
  };

  const closeModal = () => {
    setSelectedWishlistItem(null);
    setModalOpen(false);
  };

  const containerStyle = {
    maxWidth: '90vw', // Adjusted to make the modal wider
  };

  const infoColStyle = {
    marginBottom: '10px',
  };

  const productCardStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '15px',
    margin: '10px 0',
    border: '1px solid #ddd',
    borderRadius: '8px',
    backgroundColor: '#fff',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  };

  const productImageStyle = {
    width: '100px',
    height: '100px',
    objectFit: 'cover',
    marginRight: '20px',
    borderRadius: '5px',
  };

  const productDetailsStyle = {
    flex: 1,
  };

  const productTitleStyle = {
    fontSize: '18px',
    marginBottom: '10px',
    color: '#333',
  };

  const productDescriptionStyle = {
    fontSize: '14px',
    color: '#666',
  };
  const resetFilters = () => {
    setQuery({
      page: 1,
      search: "",
      fromDate: "",
      toDate: "",
      entries: 10 // Reset entries to default value
    });
  };
  return (
    <div>
      <h2>Wishlist</h2>
      <div className="d-flex justify-content-between align-items-center flex-wrap p-3 bg-light border rounded">
      <div className="button-group d-flex align-items-center mb-3 mb-md-0">
    <button className="btn btn-outline-primary me-2 mb-2" >COPY</button>
    <button className="btn btn-outline-primary me-2 mb-2" >CSV</button>
    <button className="btn btn-outline-primary me-2 mb-2" >EXCEL</button>
    <button className="btn btn-outline-primary me-2 mb-2" >PDF</button>
    <button className="btn btn-outline-primary mb-2">PRINT</button>
  </div>
        <div className='me-3'>
          <CFormInput
            type="date"
            placeholder="Start Date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
          />
        </div>
        <div className='me-3'>
          <CFormInput
            type="date"
            placeholder="End Date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
          />
        </div>
        <div className='me-3'>
            <CFormInput
              type="search"
              placeholder="Search"
              className="c-form-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
        </div>
        <div className="me-3">
      <CButton color="secondary" className="reset-button" onClick={resetFilters}>
        Reset
      </CButton>
    </div>
      </div>


      <div className="table-responsive">
    
  

      <table id="example" class="table table-striped w-100">
      <CTableHead>

          <CTableRow >
            <CTableHeaderCell scope="col">S.No</CTableHeaderCell>
            <CTableHeaderCell scope="col">Date</CTableHeaderCell>
            <CTableHeaderCell scope="col">CIN No.</CTableHeaderCell>
            <CTableHeaderCell scope="col">Name</CTableHeaderCell>
            <CTableHeaderCell scope="col">Mobile No</CTableHeaderCell>
            <CTableHeaderCell scope="col">Email</CTableHeaderCell>
            <CTableHeaderCell scope="col">Total Item</CTableHeaderCell>
            <CTableHeaderCell scope="col">Action</CTableHeaderCell>
          </CTableRow>
        </CTableHead>
        <CTableBody>
        {wishlist.length > 0 ? (

          wishlist.map((item, index) => (
            <CTableRow key={item._id}>
              <CTableDataCell>{(page - 1) * 10 + index + 1}</CTableDataCell>
              <CTableDataCell>{new Date(item.createdAt).toLocaleDateString()}</CTableDataCell>
              <CTableDataCell>{item.customerInfo.CIN_Number}</CTableDataCell>
              <CTableDataCell>{item.customerInfo.name}</CTableDataCell>
              <CTableDataCell>{item.customerInfo.mobile}</CTableDataCell>
              <CTableDataCell>{item.customerInfo.email}</CTableDataCell>
              <CTableDataCell>{item.totalItem}</CTableDataCell>
              <CTableDataCell>
                <CButton color="warning" onClick={() => openModal(item)}>
                  View
                </CButton>
              </CTableDataCell>
            </CTableRow>
          ))): (
            <CTableRow>
            <CTableDataCell colSpan="13" className="text-center">
              Record not found
            </CTableDataCell>
          </CTableRow>
          )}
        </CTableBody>
      </table>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', }}>
          <div >
            <strong>Showing {(page - 1) * entries + 1} to {Math.min(page * entries, totalWishlist)} of {totalWishlist} entries</strong>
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
      </div>
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />

      {selectedWishlistItem && (
        <CModal visible={modalOpen} onClose={closeModal} size="xl">
          <CModalHeader onClose={closeModal}>
            <CModalTitle>Wishlist Data</CModalTitle>
          </CModalHeader>
          <CModalBody>
            <CContainer style={containerStyle}>
              <CRow className="mb-3" style={{justifyContent:'center',alignItems:'center'}}>
                <CCol md={6}>
                  <CRow style={infoColStyle}>
                    <CCol><strong>CIN No.:</strong></CCol>
                    <CCol>{selectedWishlistItem.customerInfo.CIN_Number}</CCol>
                  </CRow>
                  <CRow style={infoColStyle}>
                    <CCol><strong>Name:</strong></CCol>
                    <CCol>{selectedWishlistItem.customerInfo.name}</CCol>
                  </CRow>
                  <CRow style={infoColStyle}>
                    <CCol><strong>Mobile No.:</strong></CCol>
                    <CCol>{selectedWishlistItem.customerInfo.mobile}</CCol>
                  </CRow>
                  <CRow style={infoColStyle}>
                    <CCol><strong>Email:</strong></CCol>
                    <CCol>{selectedWishlistItem.customerInfo.email}</CCol>
                  </CRow>
                  <CRow style={infoColStyle}>
                    <CCol><strong>Total Item:</strong></CCol>
                    <CCol>{selectedWishlistItem.totalItem}</CCol>
                  </CRow>
                </CCol>
                <CCol md={12} style={{marginTop:'5px'}}>
                  <CCol className="mb-3"><strong>Products:</strong></CCol>
                  <CCol>
                    {selectedWishlistItem.products.map(product => (
                      <div key={product._id} style={productCardStyle}>
                        <img src={product.productImage} alt={product.product_name} style={productImageStyle} />
                        <div style={productDetailsStyle}>
                          <h5 style={productTitleStyle}>{product.product_name}</h5>
                          <p style={productDescriptionStyle}><strong>Description:</strong> {product.description}</p>
                          <p ><strong>MRP Price:</strong> {product.mrp_price}</p>
                                                  <p><strong>Selling Price:</strong> {product.selling_price}</p>
                          <p><strong>Category:</strong> {product.category}</p>
                          <p><strong>Sub-Category:</strong> {product.sub_category}</p>
                        </div>
                      </div>
                    ))}
                  </CCol>
                </CCol>
              </CRow>
            </CContainer>
          </CModalBody>
          <CModalFooter style={{borderTop:'none'}}>
            <CButton color="secondary" onClick={closeModal}>Cancel</CButton>
          </CModalFooter>
        </CModal>
      )}
    </div>
  );
};

export default Tooltips;
