import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  CCard,
  CCardBody,
  CCardHeader,
  CNav,
  CButton,
  CCol,
  CRow,
  CTable,
  CTableHead,
  CTableBody,
  CTableRow,
  CTableHeaderCell,
  CTableDataCell,
  CInputGroup,
  CFormInput,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CForm,
  CPagination,
  CPaginationItem,
  CFormSelect,
} from '@coreui/react';
import '@coreui/coreui/dist/css/coreui.min.css';
import { cilTrash, cilPencil } from '@coreui/icons';
import CIcon from '@coreui/icons-react';
import 'react-toastify/dist/ReactToastify.css';
import { addAdmin, getAllAdmin, deleteAdmin, updateAdmin } from '../../../action/manageAdmin';
import { toast } from 'react-toastify';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import Pagination from '../../pagination/pagination';
const Carousels = () => {
  const dispatch = useDispatch();

  const [query, setQuery] = useState({
    page: 1,
    entries: 10,
    search: '',
    fromDate: '',
    toDate: ''
  });

  const [admins, setAdmins] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalAdmin,setTotalAdmin]=useState(0)
  const [showModal, setShowModal] = useState(false);
  const [roles, setRoles] = useState([]);
  const [newAdmin, setNewAdmin] = useState({
    _id: null,
    username: '',
    email: '',
    mobile: '',
    role: '',
    password: ''
  });

  useEffect(() => {
   
    fetchAdmins();
  }, [query]);

  const fetchAdmins = async () => {
    const response = await getAllAdmin(query);
    if (response) {
      setAdmins(response.result.admin);
      setRoles(response.result.roles);
      setTotalPages(response.result.totalPages);
      setTotalAdmin(response.result.totalItems)
    }
  };
  const handleEntriesChange = (e) => {
    setQuery({ ...query, page: 1, entries: parseInt(e.target.value, 10) });
  };

  const resetFilters = () => {
    setQuery({
      page: 1,
      search: "",
      fromDate: "",
      toDate: "",
      entries: 10 
    });
  };

  const handlePageChange = (page) => {
    setQuery({ ...query, page });
  };

  const handleAddAdmin = async () => {
    const response = await addAdmin(newAdmin);
    if (response) {
      setShowModal(false);
      resetForm();
      fetchAdmins()
    }
  };

  const handleDeleteAdmin = async (id) => {
    const response = await deleteAdmin(id);
    if (response) {
      fetchAdmins()
    }
  };

  const handleUpdateAdmin = async (id) => {
    debugger
    const response = await updateAdmin(id, newAdmin);
    if (response) {
      setShowModal(false);
      resetForm();
      fetchAdmins()
    }
  };

  const resetForm = () => {
    setNewAdmin({
      _id: null,
      username: '',
      email: '',
      mobile: '',
      role: '',
      password: ''
    });
  };

  return (
    <div>
      <h2 >All Admin</h2>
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
                  value={query.fromDate}
                  onChange={(e) => setQuery({ ...query, fromDate: e.target.value })}
                />
            </div>
            <div className='me-3'>
                <CFormInput
                  type="date"
                  name="toDate"
                  value={query.toDate}
                  onChange={(e) => setQuery({ ...query, toDate: e.target.value })}
                />
            </div>
            <div className='me-3'>
                <CFormInput
                  type="text"
                  placeholder="Search"
                  value={query.search}
                  onChange={(e) => setQuery({ ...query, search: e.target.value })}
                />
            </div>
            <div className='me-3'>
              <CButton color="secondary" onClick={resetFilters}>
                Reset
              </CButton>
            </div>
            <div className='me-3'>
              <CButton>
                <CButton style={{ backgroundColor: '#d19c00', color: 'white', padding: '8px 8px', border: 'none', fontSize: '.88rem', lineHeight: '1.6em' }} onClick={() => { setShowModal(true); resetForm(); }}>
                   Add
                </CButton>
              </CButton>
            </div>
          </div>

          <div className="table-responsive">
          <table id="example" class="table table-striped w-100">
          <CTableHead>
              <CTableRow>
                <CTableHeaderCell>Sr.No.</CTableHeaderCell>
                <CTableHeaderCell>Created Date</CTableHeaderCell>
                <CTableHeaderCell>Name</CTableHeaderCell>
                <CTableHeaderCell>Mobile</CTableHeaderCell>
                <CTableHeaderCell>Email</CTableHeaderCell>
                <CTableHeaderCell>Role</CTableHeaderCell>
                <CTableHeaderCell>Action</CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
            {admins.length === 0 ? (
            <CTableRow>
              <CTableDataCell colSpan="7" className="text-center">No data found</CTableDataCell>
            </CTableRow>
          ) : (
              admins.map((admin, index) => (
                <CTableRow key={admin.id}>
                  <CTableDataCell>{index + 1}</CTableDataCell>
                  <CTableDataCell>{new Date(admin.createdAt).toLocaleDateString()}</CTableDataCell>
                  <CTableDataCell>{admin.username}</CTableDataCell>
                  <CTableDataCell>{admin.mobile}</CTableDataCell>
                  <CTableDataCell>{admin.email}</CTableDataCell>
                  <CTableDataCell>{admin.role}</CTableDataCell>
                  <CTableDataCell>
                    <CIcon icon={cilPencil} className="me-2" onClick={() => { setNewAdmin(admin); setShowModal(true); }} style={{ cursor: 'pointer', color: 'blue' }} />
                    <CIcon icon={cilTrash} onClick={() => handleDeleteAdmin(admin._id)} style={{ cursor: 'pointer', color: 'red' }} />
                  </CTableDataCell>
                </CTableRow>
              ))
            )}
            </CTableBody>
          </table>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', }}>
          <div >
            <strong>Showing {(query.page - 1) * query.entries + 1} to {Math.min(query.page * query.entries, totalAdmin)} of {totalAdmin} entries</strong>
          </div>
          <div style={{ marginLeft: 'auto' }}>
            <span>Show</span>
            <select value={query.entries} onChange={handleEntriesChange} style={{ marginLeft: '5px' }}>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
            <span>entries</span>
          </div>
        </div>
        <Pagination
        currentPage={query.page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
      <CModal visible={showModal} onClose={() => setShowModal(false)}>
        <CModalHeader onClose={() => setShowModal(false)}>
          <CModalTitle>{newAdmin._id ? 'Edit Admin' : 'Add Admin'}</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CForm>
            <CRow>
              <CCol md={6}>
                <CFormInput
                  label="Name"
                  value={newAdmin.username}
                  onChange={(e) => setNewAdmin({ ...newAdmin, username: e.target.value })}
                />
              </CCol>
              <CCol md={6}>
                <CFormInput
                  label="Email"
                  type="email"
                  value={newAdmin.email}
                  onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                />
              </CCol>
              <CCol md={6}>
                <CFormInput
                  label="Mobile"
                  type="tel"
                  value={newAdmin.mobile}
                  onChange={(e) => setNewAdmin({ ...newAdmin, mobile: e.target.value })}
                />
              </CCol>
              <CCol md={6}>
                <CFormInput
                  label="Password"
                  type="password"
                  value={newAdmin.password}
                  onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
                />
              </CCol>
              <CCol md={6}>
                <CFormSelect
                  label="Role"
                  value={newAdmin.role}
                  onChange={(e) => setNewAdmin({ ...newAdmin, role: e.target.value })}
                >
                  <option value="" disabled>Select Role</option>
                  {roles.map((role, index) => (
                    <option key={index} value={role.role}>{role.role}</option>
                  ))}
                </CFormSelect>
              </CCol>
            </CRow>
          </CForm>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setShowModal(false)}>
            Close
          </CButton>
          <CButton color="primary" onClick={newAdmin._id ? () => handleUpdateAdmin(newAdmin._id) : handleAddAdmin}>
            {newAdmin._id ? 'Update Admin' : 'Add Admin'}
          </CButton>
        </CModalFooter>
      </CModal>
    </div>
  );
};

export default Carousels;
