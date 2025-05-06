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
  CFormLabel,
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import {
  cilMagnifyingGlass,
  cilTrash,
  cilPencil,
  cilPlus,
  cilCheckCircle,
  cilBan,
} from '@coreui/icons';


import { getInvetory, updateInventory } from '../../../action/inventory';
import Pagination from '../../pagination/pagination';
const DeliveryOrder = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [totalPages, setTotalPages] = useState(1);
  const [inventory, setInventory] = useState([]);
  const [limit, setLimit] = useState(10);
  const [selectedInventory, setSelectedInventory] = useState(null);
  const [updatedQuantity, setUpdatedQuantity] = useState('');
  const [updatedSellingQuantity, setUpdatedSellingQuantity] = useState('');
  const [totalInventory,setTotalInventory]=useState(0)
  useEffect(() => {
    fetchInventory();
  }, [page, search, fromDate, toDate, limit]);

  const fetchInventory = async () => {
    const query = { page, search, fromDate, toDate, limit };
    const response = await getInvetory(query);
    if (response) {
      setInventory(response.result.inventoryReport);
      setTotalPages(response.result.totalPages);
      setTotalInventory(response.result.totalItems)
    }
  };

  const handleLimitChange = (event) => {
    setLimit(parseInt(event.target.value));
  };
  const handleUpdateInventory = async () => {
    if (selectedInventory) {
      const updatedData = {};

      if (updatedQuantity !== '') {
        updatedData.stock_quantity = parseInt(updatedQuantity);
      }

      if (updatedSellingQuantity !== '') {
        updatedData.selling_quantity = parseInt(updatedSellingQuantity);
      }

      const response = await updateInventory(selectedInventory._id, updatedData);
      if (response) {
        fetchInventory();
        setModalVisible(false);
        setSelectedInventory(null);
        setUpdatedQuantity('');
        setUpdatedSellingQuantity('');
      }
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
    fetchInventory();
    setLimit(10)
  };

  const handleEditClick = (inventoryItem) => {
    setSelectedInventory(inventoryItem);
    setUpdatedQuantity(inventoryItem.remaining_quantity);
    setModalVisible(true);
  };

  return (
    <div>
            <h2>Inventory</h2> 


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
          <CFormInput type="date" placeholder="End Date" value={toDate} onChange={(e) => setToDate(e.target.value)}  />
        </div>
        <div className='me-3'>
            <CFormInput type="search" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="me-3">
      <CButton color="secondary" className="reset-button" onClick={handleReset}>
        Reset
      </CButton>
    </div>
     
      </div>
      <CRow className="mb-3 align-items-center">
    
      </CRow>
      <div className="table-responsive">
    
  

      <table id="example" class="table table-striped w-100">
     
    <CTableHead>
          <CTableRow>
            <CTableHeaderCell scope="col">S.No</CTableHeaderCell>
            <CTableHeaderCell scope="col">Product Name</CTableHeaderCell>
            <CTableHeaderCell scope="col">Product Image</CTableHeaderCell>
            <CTableHeaderCell scope="col">Category</CTableHeaderCell>
            <CTableHeaderCell scope="col">Sub Category</CTableHeaderCell>
            <CTableHeaderCell scope="col">Stock Available</CTableHeaderCell>
            <CTableHeaderCell scope="col">Selling Quantity</CTableHeaderCell>
            <CTableHeaderCell scope="col">Online Selling</CTableHeaderCell>
            <CTableHeaderCell scope="col">Offline Selling</CTableHeaderCell>
            <CTableHeaderCell scope="col">Action</CTableHeaderCell>
          </CTableRow>
        </CTableHead>
        <CTableBody>
          {inventory.length === 0 ? (
            <CTableRow>
              <CTableDataCell colSpan="9" className="text-center">
                No data found
              </CTableDataCell>
            </CTableRow>
          ) : (
            inventory.map((inventoryItem, index) => (
              <CTableRow key={inventoryItem._id}>
                <CTableDataCell>{index + 1}</CTableDataCell>
                <CTableDataCell>{inventoryItem.product_name}</CTableDataCell>
                <CTableDataCell><img src={inventoryItem.productImage} alt={inventoryItem.product_name} width="50" /></CTableDataCell>
                <CTableDataCell>{inventoryItem.category}</CTableDataCell>
                <CTableDataCell>{inventoryItem.sub_category}</CTableDataCell>
                <CTableDataCell>{inventoryItem.stock_quantity}</CTableDataCell>
                <CTableDataCell>{inventoryItem.selling_quantity}</CTableDataCell>
                <CTableDataCell>{inventoryItem.onlineSelling || 0}</CTableDataCell>
                <CTableDataCell>{inventoryItem.offlineSelling || 0}</CTableDataCell>

                <CTableDataCell>
                  <CButton className="c-button-primary me-2" onClick={() => handleEditClick(inventoryItem)}>
                    <CIcon icon={cilPencil} style={{ color: 'blue' }} />
                  </CButton>
                </CTableDataCell>
              </CTableRow>
            ))
          )}
        </CTableBody>
      </table>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', }}>
          <div >
            <strong>Showing {(page - 1) * limit + 1} to {Math.min(page * limit, totalInventory)} of {totalInventory} entries</strong>
          </div>
          <div style={{ marginLeft: 'auto' }}>
            <span>Show</span>
            <select value={limit} onChange={handleLimitChange} style={{ marginLeft: '5px' }}>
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

      <CModal visible={modalVisible} onClose={() => setModalVisible(false)}>
        <CModalBody>
          <CForm>
            <CFormLabel htmlFor="stock_quantity">Add Stock Quantity</CFormLabel>
            <CFormInput
              type="number"
              id="stock_quantity"
              value={updatedQuantity}
              onChange={(e) => setUpdatedQuantity(e.target.value)}
            />
            <CFormLabel htmlFor="selling_quantity">Update Selling Quantity</CFormLabel>
            <CFormInput
              type="number"
              id="selling_quantity"
              value={updatedSellingQuantity}
              onChange={(e) => setUpdatedSellingQuantity(e.target.value)}
            />
          </CForm>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setModalVisible(false)}>
            Cancel
          </CButton>
          <CButton color="primary" onClick={handleUpdateInventory}>
            Update
          </CButton>
        </CModalFooter>
      </CModal>
    </div>
  );
};

export default DeliveryOrder
