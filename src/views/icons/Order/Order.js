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
import { getOrders } from '../../../action/order';
import Pagination from '../../pagination/pagination';
const Order = () => {
  const [orders, setOrders] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [search, setSearch] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [totalPages, setTotalPages] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [totalOrder,setTotalOrder]=useState(0)
  useEffect(() => {
    const fetchOrders = async () => {
      const data = await getOrders({ page: currentPage, search, fromDate, toDate,limit:itemsPerPage });
      if (data && data.code === 1) {
        setOrders(data.result.orders);
        setTotalPages(data.result.totalPages);
        setTotalOrder(data.result.totalOrder)
      }
    };
    fetchOrders();
  }, [currentPage, itemsPerPage, search, fromDate, toDate]);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };


  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(e.target.value);
  };

  const resetFilters = () => {
    setSearch('');
    setFromDate('');
    setToDate('');
    setCurrentPage(1);
    setItemsPerPage(10)
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const openModal = (order) => {
    setSelectedOrder(order);
    setShowModal(true);
  };

  const closeModal = () => {
    setSelectedOrder(null);
    setShowModal(false);
  };

  return (
    <div>

        <h2>Order</h2>  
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
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}              
              />
          </div>
          <div className='me-3'>

              <CFormInput
                type="date"
                name="toDate"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
              />
          </div>
        <div className='me-3' >
            <CFormInput type="search" placeholder="Search" value={search} onChange={handleSearchChange}/>
        </div>
        <div className='me-3 '>  <CButton color="secondary" className="reset-button"  onClick={resetFilters} >Reset</CButton></div>
       
      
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
              <CTableHeaderCell>Order Id</CTableHeaderCell>
              <CTableHeaderCell>Order Quantity</CTableHeaderCell>
              <CTableHeaderCell>Order Value</CTableHeaderCell>
              <CTableHeaderCell>Status</CTableHeaderCell>
              <CTableHeaderCell>Payment Status</CTableHeaderCell>
              <CTableHeaderCell>Order View</CTableHeaderCell>
              <CTableHeaderCell>Cancelled By</CTableHeaderCell>
              <CTableHeaderCell>Action</CTableHeaderCell>
            </CTableRow>
          </CTableHead>
          <CTableBody>
          {orders.length > 0 ? (

            orders.map((order, index) => (
              <CTableRow> 
                <CTableDataCell >{(currentPage - 1) * itemsPerPage + index + 1}</CTableDataCell>
                <CTableDataCell >{new Date(order.createdAt).toLocaleDateString()}</CTableDataCell>
                <CTableDataCell >{order.user.CIN_Number}</CTableDataCell>
                <CTableDataCell >{order.user.name}</CTableDataCell>
                <CTableDataCell >{order.user.mobile}</CTableDataCell>
                <CTableDataCell >{order.orderNumber}</CTableDataCell>
                <CTableDataCell >{order.totalQuantity}</CTableDataCell>
                <CTableDataCell >{order.totalAmount}</CTableDataCell>
                <CTableDataCell >{order.trackingInfo[order.trackingInfo.length - 1]?.status}</CTableDataCell>
                <CTableDataCell   >{order.paymentStatus}</CTableDataCell>
                <CTableDataCell   >
                  <CButton onClick={() => openModal(order)}>&#128065;</CButton>
                </CTableDataCell>
                <CTableDataCell   >{/* Cancelled By */}</CTableDataCell>
                <CTableDataCell   >{/* Action */}</CTableDataCell>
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
      </div>

      <CModal visible={showModal} onClose={closeModal} size="xl">
        <CModalHeader closeButton>
          <CModalTitle>Order Details</CModalTitle>
        </CModalHeader>
        <CModalBody>
          {selectedOrder && (
            <CRow>
              {/* Left Column */}
              <CCol md="6">
                <CTable>
                  <CTableBody>
                    <CTableRow>
                      <CTableHeaderCell scope="row">Date</CTableHeaderCell>
                      <CTableDataCell>{new Date(selectedOrder.createdAt).toLocaleDateString()}</CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell scope="row">CIN No.</CTableHeaderCell>
                      <CTableDataCell>{selectedOrder.user.CIN_Number}</CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell scope="row">Name</CTableHeaderCell>
                      <CTableDataCell>{selectedOrder.user.name}</CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell scope="row">Mobile No</CTableHeaderCell>
                      <CTableDataCell>{selectedOrder.user.mobile}</CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell scope="row">Shipping Address</CTableHeaderCell>
                      <CTableDataCell>{selectedOrder.shippingAddress}</CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell scope="row">Billing Address</CTableHeaderCell>
                      <CTableDataCell>{selectedOrder.billingAddress}</CTableDataCell>
                    </CTableRow>
                  </CTableBody>
                </CTable>
              </CCol>
              {/* Right Column */}
              <CCol md="6">
                <CTable>
                  <CTableBody>
                    <CTableRow>
                      <CTableHeaderCell scope="row">Order Id</CTableHeaderCell>
                      <CTableDataCell>{selectedOrder.orderNumber}</CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell scope="row">Order Quantity</CTableHeaderCell>
                      <CTableDataCell>{selectedOrder.totalQuantity}</CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell scope="row">Order Value</CTableHeaderCell>
                      <CTableDataCell>{selectedOrder.totalAmount}</CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell scope="row">Status</CTableHeaderCell>
                      <CTableDataCell>{selectedOrder.trackingInfo[selectedOrder.trackingInfo.length - 1]?.status}</CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell scope="row">Payment Status</CTableHeaderCell>
                      <CTableDataCell>{selectedOrder.paymentStatus}</CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell scope="row">GSTIN</CTableHeaderCell>
                      <CTableDataCell>{selectedOrder.user.GSTIN}</CTableDataCell>
                    </CTableRow>
                  </CTableBody>
                </CTable>
              </CCol>
              <CCol md="12">
                <CTable responsive>
                  <CTableHead>
                    <CTableRow>
                      <CTableHeaderCell scope="col">S.No</CTableHeaderCell>
                      <CTableHeaderCell scope="col">SKU</CTableHeaderCell>
                      <CTableHeaderCell scope="col">Product Name</CTableHeaderCell>
                      <CTableHeaderCell scope="col">Quantity</CTableHeaderCell>
                      <CTableHeaderCell scope="col">Rate</CTableHeaderCell>
                      <CTableHeaderCell scope="col">Total</CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {selectedOrder.products.map((product, index) => (
                      <CTableRow key={product._id}>
                        <CTableDataCell>{index + 1}</CTableDataCell>
                        <CTableDataCell>{product.sku}</CTableDataCell>
                        <CTableDataCell>{product.name}</CTableDataCell>
                        <CTableDataCell>{product.quantity}</CTableDataCell>
                        <CTableDataCell>{product.rate}</CTableDataCell>
                        <CTableDataCell>{product.quantity * product.rate}</CTableDataCell>
                      </CTableRow>
                    ))}
                  </CTableBody>
                </CTable>
              </CCol>
            </CRow>
          )}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={closeModal}>Close</CButton>
        </CModalFooter>
      </CModal>
      
      <CRow className="mt-4">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', }}>
          <div >
            <strong>Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, totalOrder)} of {totalOrder} entries</strong>
          </div>
          <div style={{ marginLeft: 'auto' }}>
            <span>Show</span>
            <select value={itemsPerPage} onChange={handleItemsPerPageChange} style={{ marginLeft: '5px' }}>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
            <span>entries</span>
          </div>
        </div>
        <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
      </CRow>
    </div>
  );
};

export default Order;

