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
  CFormCheck,
  CPagination,
  CPaginationItem,
  CForm
} from '@coreui/react';
import '@coreui/coreui/dist/css/coreui.min.css';
import { cilTrash, cilPencil } from '@coreui/icons';
import CIcon from '@coreui/icons-react';
import { addRole, getRole, updateRole, deleteRole } from '../../../action/manageRoles';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { getProductList } from '../../../action/productAction';
import Pagination from '../../pagination/pagination';
const Tables = () => {
  const dispatch = useDispatch()

  const [query, setQuery] = useState({
    page: 1,
    entries: 10, 
    search: '',
    fromDate: '',
    toDate: '',
  });

  const modules = [
    'User Details', 'Banner Manage', 'All products', 'Category', 'Sub Category', 'Coupon', 
    'Wishlist', 'Inventory', 'Order', 'Earning', 'Complaint','Review','Manage Role','Manage Admin'
  ];

  const [roles, setRoles] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [totalRoles,setTotalRoles]=useState(0)
  const [newRole, setNewRole] = useState({
    _id: null,
    name: '',
    modules: []
  });

  useEffect(() => {
    fetchRoles(query);
  }, [query]);

  const fetchRoles = async (query) => {
    const response = await getRole(query);
    if (response) {
      setRoles(response.result.roles);
      setTotalPages(response.result.totalPages);
      setTotalRoles(response.result.totalItems)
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
      entries: 10 // Reset entries to default value
    });
  };

  const handleDeleteRole = async (id) => {
    const result = await deleteRole(id);
    if (result) {
      fetchRoles(query);
    }
  };

  const handlePageChange = (page) => {
    setQuery({ ...query, page });
  };

  const handleAddRole = async () => {
    const result = await addRole(newRole);
    if (result) {
      fetchRoles(query);
      setShowModal(false);
      setNewRole({ _id: null, role: '', modules: [] });
    }
  };

  const handleUpdateRole = async (id) => {
    const result = await updateRole(id, newRole);
    if (result) {
      fetchRoles(query);
      setShowModal(false);
      setNewRole({ _id: null, role: '', modules: [] });
    }
  };

  const handleModuleChange = (module) => {
    setNewRole((prevRole) => {
      const updatedModules = prevRole.modules.includes(module)
        ? prevRole.modules.filter((m) => m !== module)
        : [...prevRole.modules, module];
      return { ...prevRole, modules: updatedModules };
    });
  };

  return (
    <div>
      <h2>All Roles</h2>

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
              <CButton >
                <CButton style={{ backgroundColor: '#d19c00', color: 'white', padding: '8px 8px', border: 'none', fontSize: '.88rem', lineHeight: '1.6em' }} onClick={() => setShowModal(true)}>
                  + Role
                </CButton>
              </CButton>
            </div>
          </div>

          <div className="table-responsive">
          <table id="example" class="table table-striped w-100">
          <CTableHead color="dark" style={{ position: 'sticky', top: 0, zIndex: 1, backgroundColor: 'black', color: 'white', fontSize: '1.125rem', fontWeight: '700', whiteSpace: 'nowrap' }}>
              <CTableRow>
                <CTableHeaderCell>Sr.No.</CTableHeaderCell>
                <CTableHeaderCell>Created Date</CTableHeaderCell>
                <CTableHeaderCell>Role</CTableHeaderCell>
                <CTableHeaderCell>Module Accessible</CTableHeaderCell>
                <CTableHeaderCell>Actions</CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
            {roles.length === 0 ? (
            <CTableRow>
              <CTableDataCell colSpan="7" className="text-center">No data found</CTableDataCell>
            </CTableRow>
          ) : (
              roles.map((role, index) => (
                <CTableRow key={role.id}>
                  <CTableDataCell>{index + 1 + (query.page - 1) * query.entries}</CTableDataCell>
                  <CTableDataCell>{new Date(role.createdAt).toLocaleDateString()}</CTableDataCell>
                  <CTableDataCell>{role.role}</CTableDataCell>
                  <CTableDataCell>{role.modules.join(', ')}</CTableDataCell>
                  <CTableDataCell>
                    <CButton color="danger" onClick={() => handleDeleteRole(role._id)}>
                      <CIcon icon={cilTrash} />
                    </CButton>
                    <CButton color="secondary" onClick={() => { setShowModal(true); setNewRole(role); }}>
                      <CIcon icon={cilPencil} />
                    </CButton>
                  </CTableDataCell>
                </CTableRow>
              ))
              )}
            </CTableBody>
          </table>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', }}>
          <div >
            <strong>Showing {(query.page - 1) * query.entries + 1} to {Math.min(query.page * query.entries, totalRoles)} of {totalRoles} entries</strong>
          </div>
          
          <Pagination
        currentPage={query.page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
       <div>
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
       

      <CModal visible={showModal} onClose={() => setShowModal(false)}>
        <CModalHeader>
          <CModalTitle>{newRole._id ? 'Update Role' : 'Add Role'}</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CInputGroup>
            <CFormInput
              type="text"
              placeholder="Role Name"
              value={newRole.role}
              onChange={(e) => setNewRole({ ...newRole, role: e.target.value })}
            />
          </CInputGroup>
          <div>
            {modules.map((module, index) => (
              <CFormCheck
                key={index}
                label={module}
                checked={newRole.modules.includes(module)}
                onChange={() => handleModuleChange(module)}
              />
            ))}
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setShowModal(false)}>Cancel</CButton>
          <CButton color="primary" onClick={newRole._id ? () => handleUpdateRole(newRole._id) : handleAddRole}>
            {newRole.id ? 'Update' : 'Add'}
          </CButton>
        </CModalFooter>
      </CModal>
    </div>
  );
};

export default Tables
