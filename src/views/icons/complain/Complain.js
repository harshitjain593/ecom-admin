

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
  CModalTitle,
  CModalBody,
  CModalFooter,
  CForm,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
} from '@coreui/react';
import { toast } from 'react-toastify';
import { getComplaint, updateStatus, updateComplaintStatus } from '../../../action/complaint';
import Pagination from '../../pagination/pagination';
const CoreUIIcons = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [complaint, setComplaint] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [totalPages, setTotalPages] = useState(1);
  const [currentComplaint, setCurrentComplaint] = useState(null);
  const [resolution, setResolution] = useState('');
  const [totalComplaint, setTotalComplaint] = useState(0);
  const [limit,setLimit]=useState(10)

  useEffect(() => {
    fetchOffers();
  }, [page, search, fromDate, toDate,limit]);

  const fetchOffers = async () => {
    const query = { page, search, fromDate, toDate,limit };
    const response = await getComplaint(query);
    if (response) {
      setComplaint(response.result.complaints);
      setTotalPages(response.result.totalPages);
      setTotalComplaint(response.result.totalComplaints)
    }
  };

  const actionButton = {
    backgroundColor: '#d5a425',
    color: 'white',
    border: 'none',
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  const handleReset = () => {
    setSearch('');
    setFromDate('');
    setToDate('');
    setPage(1);
    setLimit(10)
  };

  const handleAction = (complaint) => {
    setCurrentComplaint(complaint);
    setResolution(''); // Reset the resolution text
    setModalVisible(true);
  };

  const handleModalClose = () => {
    setModalVisible(false);
    setCurrentComplaint(null);
  };

  const handleSaveResolution = async () => {
    if (resolution.trim() !== '') {
      const updatedComplaint = {
        ...currentComplaint,
        resolution: resolution.trim(),
      };
      const response = await updateStatus(updatedComplaint._id, updatedComplaint.resolution);
      if (response) {
        fetchOffers(); // Refresh the complaints list
        handleModalClose(); // Close the modal
      }
    } else {
      toast.error('Resolution cannot be empty');
    }
  };

  const handleStatusChange = async (complaint, newStatus) => {
    const updatedComplaint = { ...complaint, status: newStatus };
    const response = await updateComplaintStatus(updatedComplaint._id, updatedComplaint.status);
    if (response) {
      fetchOffers();
    }
  };

  return (
    <div>

      <h2>Complaint</h2>

      <div className="d-flex justify-content-between align-items-center flex-wrap p-3 bg-light border rounded">
        <div className="button-group d-flex align-items-center mb-3 mb-md-0">
          <button className="btn btn-outline-primary me-2 mb-2">COPY</button>
          <button className="btn btn-outline-primary me-2 mb-2">CSV</button>
          <button className="btn btn-outline-primary me-2 mb-2">EXCEL</button>
          <button className="btn btn-outline-primary me-2 mb-2">PDF</button>
          <button className="btn btn-outline-primary mb-2">PRINT</button>
        </div>
        <div className='me-3'>
          <CFormInput type="date" placeholder="Start Date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} style={{ fontSize: '.88rem', lineHeight: '1.6em' }} />
        </div>
        <div className='me-3'>
          <CFormInput type="date" placeholder="End Date" value={toDate} onChange={(e) => setToDate(e.target.value)} style={{ fontSize: '.88rem', lineHeight: '1.6em' }} />
        </div>
        <div className='me-3'>
          <CInputGroup className="c-input-group">
            <CFormInput type="search" placeholder="Search" className="c-form-input" value={search} onChange={(e) => setSearch(e.target.value)} style={{ fontSize: '.88rem', lineHeight: '1.6em' }} />
          </CInputGroup>
        </div>
        <div className='me-3'>  <CButton color="secondary" className="reset-button" onClick={handleReset}>Reset</CButton></div>

      </div>

      <div className="table-responsive">



        <table id="example" class="table table-striped w-100">
          <CTableHead color="dark" style={{ position: 'sticky', backgroundColor: 'black', color: 'white', border: 'none' }}>
            <CTableRow>
              <CTableHeaderCell scope="col">S.No</CTableHeaderCell>
              <CTableHeaderCell scope="col">Date</CTableHeaderCell>
              <CTableHeaderCell scope="col">CIN No</CTableHeaderCell>
              <CTableHeaderCell scope="col">Name</CTableHeaderCell>
              <CTableHeaderCell scope="col">Email</CTableHeaderCell>
              <CTableHeaderCell scope="col">Title</CTableHeaderCell>
              <CTableHeaderCell scope="col">Details</CTableHeaderCell>
              <CTableHeaderCell scope="col">Resolution</CTableHeaderCell>
              <CTableHeaderCell scope="col">Status</CTableHeaderCell>
              <CTableHeaderCell scope="col">Action</CTableHeaderCell>
            </CTableRow>
          </CTableHead>
          <CTableBody>
            {complaint.length > 0 ? (
              complaint.map((item, index) => (
                <CTableRow key={index}>
                  <CTableDataCell>{index + 1}</CTableDataCell>
                  <CTableDataCell>{new Date(item.createdAt).toLocaleDateString()}</CTableDataCell>
                  <CTableDataCell>{item.customerInfo.CIN_Number}</CTableDataCell>
                  <CTableDataCell>{item.customerInfo.name}</CTableDataCell>
                  <CTableDataCell>{item.customerInfo.email}</CTableDataCell>
                  <CTableDataCell>{item.title}</CTableDataCell>
                  <CTableDataCell>{item.details}</CTableDataCell>
                  <CTableDataCell>{item.resolution}</CTableDataCell>  
                  <CTableDataCell>{item.status}</CTableDataCell>
                  <CTableDataCell>
                    <CButton style={actionButton} onClick={() => handleAction(item)}>
                      {item.status === 'answered' ? 'Answered' : 'Answer'}
                    </CButton>
                    <CDropdown>
                      <CDropdownToggle style={actionButton} color="secondary">
                        Status
                      </CDropdownToggle>
                      <CDropdownMenu>
                        <CDropdownItem onClick={() => handleStatusChange(item, 'Pending')}>
                          Pending
                        </CDropdownItem>
                        <CDropdownItem onClick={() => handleStatusChange(item, 'Followup')}>
                          Followup
                        </CDropdownItem>
                        <CDropdownItem onClick={() => handleStatusChange(item, 'Resolved')}>
                          Resolved
                        </CDropdownItem>
                      </CDropdownMenu>
                    </CDropdown>
                  </CTableDataCell>
                </CTableRow>
              ))
            ) : (
              <CTableRow>
                <CTableDataCell colSpan="10" className="text-center">
                  No data found
                </CTableDataCell>
              </CTableRow>
            )}
          </CTableBody>
        </table>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', }}>
          <div >
            <strong>Showing {(page - 1) * limit + 1} to {Math.min(page * limit, totalComplaint)} of {totalComplaint} entries</strong>
          </div>
          <div style={{ marginLeft: 'auto' }}>
            <span>Show</span>
            <select value={limit} onChange={(e) => setLimit(e.target.value)} style={{ marginLeft: '5px' }}>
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

      {currentComplaint && (
        <CModal visible={modalVisible} onClose={handleModalClose}>
          <CModalHeader onClose={handleModalClose}>
            <CModalTitle>Answer Complaint</CModalTitle>
          </CModalHeader>
          <CModalBody>
            <CForm>
              <CFormInput
                type="textarea"
                label="Answer"
                placeholder="Enter your resolution here"
                value={resolution}
                onChange={(e) => setResolution(e.target.value)}
              />
            </CForm>
          </CModalBody>
          <CModalFooter>
            <CButton color="secondary" onClick={handleModalClose}>Cancel</CButton>
            <CButton style={{ backgroundColor: "#d5a425", color: "white" }} onClick={handleSaveResolution}>
              Save
            </CButton>
          </CModalFooter>
        </CModal>
      )}
    </div>
  );
};

export default CoreUIIcons;