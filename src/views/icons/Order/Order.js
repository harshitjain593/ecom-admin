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
import { getOrders, updateOrderStatus } from '../../../action/order';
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

  const handleStatusChange = async (orderId, newStatus) => {
    const response = await updateOrderStatus(orderId, newStatus);
    if (response) {
      // Refresh the orders list
      const data = await getOrders({ page: currentPage, search, fromDate, toDate, limit: itemsPerPage });
      if (data && data.code === 1) {
        setOrders(data.result.orders);
        setTotalPages(data.result.totalPages);
        setTotalOrder(data.result.totalOrder);
      }
    }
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
              <CTableRow key={order._id}> 
                <CTableDataCell >{(currentPage - 1) * itemsPerPage + index + 1}</CTableDataCell>
                <CTableDataCell >{new Date(order.createdAt).toLocaleDateString()}</CTableDataCell>
                <CTableDataCell >{order.user || 'N/A'}</CTableDataCell>
                <CTableDataCell >{order.shippingAddress?.[0]?.fullName || 'N/A'}</CTableDataCell>
                <CTableDataCell >{order.shippingAddress?.[0]?.mobile || 'N/A'}</CTableDataCell>
                <CTableDataCell >{order.orderNumber}</CTableDataCell>
                <CTableDataCell >{order.totalQuantity}</CTableDataCell>
                <CTableDataCell >{order.totalAmount}</CTableDataCell>
                <CTableDataCell >{order.trackingInfo[order.trackingInfo.length - 1]?.status}</CTableDataCell>
                <CTableDataCell   >{order.paymentStatus}</CTableDataCell>
                <CTableDataCell   >
                  <CButton onClick={() => openModal(order)}>&#128065;</CButton>
                </CTableDataCell>
                <CTableDataCell   >{order.trackingInfo[order.trackingInfo.length - 1]?.status === 'Cancelled' ? 'Customer' : '-'}</CTableDataCell>
                <CTableDataCell   >
                  <CFormSelect
                    size="sm"
                    value={order.trackingInfo[order.trackingInfo.length - 1]?.status || 'Pending'}
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    style={{ minWidth: '150px' }}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Paid">Paid</option>
                    <option value="Order Confirmed">Order Confirmed</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Out for Delivery">Out for Delivery</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </CFormSelect>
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
                      <CTableDataCell>{selectedOrder.user || 'N/A'}</CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell scope="row">Name</CTableHeaderCell>
                      <CTableDataCell>{selectedOrder.shippingAddress?.[0]?.fullName || 'N/A'}</CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell scope="row">Mobile No</CTableHeaderCell>
                      <CTableDataCell>{selectedOrder.shippingAddress?.[0]?.mobile || 'N/A'}</CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell scope="row">Shipping Address</CTableHeaderCell>
                      <CTableDataCell>
                        {selectedOrder.shippingAddress?.[0] ? 
                          `${selectedOrder.shippingAddress[0].billing_address}, ${selectedOrder.shippingAddress[0].city}, ${selectedOrder.shippingAddress[0].state}, ${selectedOrder.shippingAddress[0].pinCode}` 
                          : 'N/A'}
                      </CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell scope="row">Billing Address</CTableHeaderCell>
                      <CTableDataCell>
                        {selectedOrder.billingAddress?.[0] ? 
                          `${selectedOrder.billingAddress[0].billing_address}, ${selectedOrder.billingAddress[0].city}, ${selectedOrder.billingAddress[0].state}, ${selectedOrder.billingAddress[0].pinCode}` 
                          : 'N/A'}
                      </CTableDataCell>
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
                      <CTableDataCell>N/A</CTableDataCell>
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
                        <CTableDataCell>{product.product?.SKU || 'N/A'}</CTableDataCell>
                        <CTableDataCell>{product.product?.product_name || 'N/A'}</CTableDataCell>
                        <CTableDataCell>{product.quantity}</CTableDataCell>
                        <CTableDataCell>{product.payable_price}</CTableDataCell>
                        <CTableDataCell>{product.total_price}</CTableDataCell>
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

