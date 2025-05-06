

import React, { useState, useEffect } from 'react';
import {
  CCardBody,
  CRow,
  CCol,
  CTable,
  CTableHead,
  CTableBody,
  CTableRow,
  CTableHeaderCell,
  CTableDataCell,
  CInputGroup,
  CInputGroupText,
  CFormInput,
  CButton,
  CForm,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CFormSelect
} from '@coreui/react';
import '@coreui/coreui/dist/css/coreui.min.css';
import { cilFilter, cilCloudDownload, cilTrash, cilPencil } from '@coreui/icons';
import CIcon from '@coreui/icons-react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { addSubCategory, getSubCategory, deleteSubCateory, updateSubCategory, updateStatus } from '../../../action/subCategory';  // Adjust the import path according to your file structure
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import Pagination from '../../pagination/pagination';
const CategoryTable = () => {
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [currentSubCategoryId, setCurrentSubCategoryId] = useState(null);
  const [imageURL, setImageURL] = useState(null);
  const [totalPages, setTotalPages] = useState(1);
  const [query, setQuery] = useState({
    page: 1,
    entries: 10,
    search: '',
    fromDate: '',
    toDate: ''
  });
  const [form, setForm] = useState({
    categoryName: '',
    subcategory: '',
    image: null
  });

  useEffect(() => {
    fetchSubCategories(query);
  }, [query]);

  const fetchSubCategories = async (query) => {
    const data = await getSubCategory(query);
    if (data) {
      setSubCategories(data.result.subcategories);
      setCategories(data.result.categories);
      setTotalPages(data.result.totalPages);
    }
  };

  const handleFormChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setForm((prevForm) => ({ ...prevForm, [name]: files[0] }));
      setImageURL(URL.createObjectURL(files[0]));
    } else {
      setForm((prevForm) => ({ ...prevForm, [name]: value }));
    }
  };

  const handleAddSubCategory = async () => {
    const data = await addSubCategory(form);
    if (data) {
      setShowModal(false);
      fetchSubCategories(query);
    }
  };
  

  const handleEditSubCategory = async () => {
    const data = await updateSubCategory(currentSubCategoryId, form);
    if (data) {
      setShowModal(false);
      setIsEditing(false);
      setCurrentSubCategoryId(null);
      fetchSubCategories(query);
    }
  };

  const deleteSubCategory = async (index, name) => {
    const data = await deleteSubCateory(index, name);
    if (data) {
      fetchSubCategories(query);
    }
  };

  const openEditModal = (subCategory) => {
    setForm({
      categoryName: subCategory.categoryName,
      subcategory: subCategory.subcategory,
      image: null
    });
    setImageURL(subCategory.image); // Set the current image URL
    setCurrentSubCategoryId(subCategory._id);
    setIsEditing(true);
    setShowModal(true);
  };
  

  const handleSubCategoryStatus = async (id, status, categoryName) => {
    const newStatus = status === 'Active' ? 'Deactive' : 'Active';
    const result = await updateStatus(id, newStatus, categoryName);
    if (result) {
      fetchSubCategories(query);
    }
  };

  const handlePageChange = (newPage) => {
    setQuery({ ...query, page: newPage });
  };

  const handleEntriesChange = (e) => {
    setQuery({ ...query, page: 1, entries: parseInt(e.target.value, 10) });
  };

  const handleCopy = () => {
    const table = document.querySelector('table');
    if (!table) return;

    let rows = Array.from(table.rows);
    let tableText = rows.map(row =>
      Array.from(row.cells)
        .map(cell => cell.innerText)
        .join('\t')
    ).join('\n');

    navigator.clipboard.writeText(tableText)
      .then(() => {
        alert('Table copied to clipboard successfully.');
      })
      .catch(err => {
        alert('Failed to copy table. Please try again.');
      });
  };

  const handleCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," +
      "Sr.No.,Created At,Category,Sub Category,Status\n" +
      subCategories.map((subCategory, index) => {
        const createdAt = new Date(subCategory.createdAt).toLocaleDateString();
        return [
          index + 1,
          createdAt,
          subCategory.categoryName,
          subCategory.subcategory,
          subCategory.status
        ].join(',');
      }).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "sub_categories.csv");
    document.body.appendChild(link);
    link.click();
  };

  const handlePDF = () => {
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'px',
      format: 'a4'
    });

    pdf.html(document.querySelector('.table-responsive'), {
      callback: () => {
        pdf.save('user_data.pdf');
        console.log('PDF generated successfully.');
      },
      x: 10,
      y: 10
    });
  };

  const handleExcel = () => {
    const worksheetData = subCategories.map((subCategory, index) => ({
      'Sr.No.': index + 1,
      'Created At': new Date(subCategory.createdAt).toLocaleDateString(),
      'Category': subCategory.categoryName,
      'Sub Category': subCategory.subcategory,
      'Status': subCategory.status,
    }));

    const worksheet = XLSX.utils.json_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sub Categories');
    XLSX.writeFile(workbook, 'sub_categories.xlsx');
  };

  return (
    <>
     <div>
      <h2> Sub Category</h2>  
    
      <div className="d-flex justify-content-between align-items-center flex-wrap p-3 bg-light border rounded">

          <div className="button-group d-flex align-items-center mb-3 mb-md-0">
    <button className="btn btn-outline-primary me-2 mb-2" onClick={handleCopy}>COPY</button>
    <button className="btn btn-outline-primary me-2 mb-2" onClick={handleCSV}>CSV</button>
    <button className="btn btn-outline-primary me-2 mb-2" onClick={handleExcel}>EXCEL</button>
    <button className="btn btn-outline-primary me-2 mb-2" onClick={handlePDF}>PDF</button>
    <button className="btn btn-outline-primary mb-2">PRINT</button>
  </div>
          <div className='me-3'>

              <CFormInput
               style={{fontSize:'.88rem',lineHeight:'1.6em'}}
                type="date"
                name="fromDate"
                value={query.fromDate}
                onChange={(e) => setQuery({ ...query, fromDate: e.target.value })}
              />
          </div>
          <div className='me-3'>
              <CFormInput
               style={{fontSize:'.88rem',lineHeight:'1.6em'}}
                type="date"
                name="toDate"
                value={query.toDate}
                onChange={(e) => setQuery({ ...query, toDate: e.target.value })}
              />
          </div>
          <div className='me-3'>
              <CFormInput
              style={{fontSize:'.88rem',lineHeight:'1.6em'}}
                type="text"
                placeholder="Search"
                value={query.search}
                onChange={(e) => setQuery({ ...query, search: e.target.value })}
              />
          </div>
         
          <div className='me-3'>
            <CButton color="secondary" style={{ padding: '4px 8px',fontSize:'.88rem',lineHeight:'1.6em' }} onClick={() => setQuery({ page: 1, entries: 10, search: '', fromDate: '', toDate: '' })}>
              Reset
            </CButton>
          </div>
          <CCol style={{marginBottom:'2px'}}><CButton style={{ backgroundColor: '#d19c00', color: 'white', padding: '8px 8px', border: 'none',fontSize:'.88rem',lineHeight:'1.6em' }} onClick={() => {
            setForm({ categoryName: '', subcategory: '', image: null });
            setImageURL(null);
            setIsEditing(false);
            setShowModal(true);
          }}> + Sub Category</CButton></CCol>
       </div>
      <div className="table-responsive">
      <table id="example" class="table table-striped w-100">
      <thead>
            <tr>
              <th>Sr.No.</th>
              <th>Created Date</th>
              <th>Category</th>
              <th>Sub Category</th>
              <th>Image</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
          {subCategories.length > 0 ? (

            subCategories.map((subCategory, index) => (
              <tr key={subCategory._id} style={{alignItems:'center', textAlign: 'center' }}>
                <td>{(query.page - 1) * query.entries + index + 1}</td>
               <td >{new Date(subCategory.createdAt).toLocaleDateString()}</td>
                <td >{subCategory.categoryName}</td>
                <td >{subCategory.subcategory}</td>
                <td>
                  <img src={subCategory.image} alt={subCategory.name} style={{ width: '100%', maxWidth: '40px', height: '40px' }} className="round-image" />
                </td>
                <td>{subCategory.status}</td>
                <td>
                  <CButton onClick={() => openEditModal(subCategory)} style={{ padding: '2px 6px' }}>
                    <CIcon icon={cilPencil} style={{ color: 'blue' }} />
                  </CButton>
                  <CButton onClick={() => deleteSubCategory(subCategory._id, subCategory.categoryName)} style={{ padding: '2px 6px' }}>
                    <CIcon icon={cilTrash} style={{ color: 'red' }} />
                  </CButton>
                  <CButton   color={subCategory.status === 'Active'} size="sm" style={{ padding: '2px 6px' }} onClick={() => handleSubCategoryStatus(subCategory._id, subCategory.status, subCategory.categoryName)}>
                    {subCategory.status === 'Active' ? (
                      <>
                        <i className="fa-solid fa-ban" style={{ color: 'green' }} ></i>
                      </>
                    ) : (
                      <>
                        <i className="fa-solid fa-ban" style={{ color: 'red' }}></i>
                      </>)}

                  </CButton>

                </td>
              </tr>
            ))): (
              <CTableRow>
              <CTableDataCell colSpan="7" className="text-center">
                Record not found
              </CTableDataCell>
            </CTableRow>
            )}
          </tbody>
        </table>
      </div>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', }}>
          <div >
            <strong>Showing {(query.page - 1) * query.entries + 1} to {Math.min(query.page * query.entries, categories.length)} of {categories.length} entries</strong>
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
      </div>
      <CModal visible={showModal} onClose={() => setShowModal(false)}>
        <CModalHeader closeButton>
          <CModalTitle>{isEditing ? 'Edit Sub Category' : 'Add New Sub Category'}</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CForm>
            <div className="mb-3">
              <label htmlFor="categoryName" className="form-label"><b>Category</b></label>
              <CFormSelect
                id="categoryName"
                name="categoryName"
                value={form.categoryName}
                onChange={handleFormChange}
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category._id} value={category.name}>{category.name}</option>
                ))}
              </CFormSelect>
            </div>
            <div className="mb-3">
              <label htmlFor="subcategory" className="form-label"><b>Sub Category Name</b></label>
              <CFormInput
                id="subcategory"
                type="text"
                name="subcategory"
                value={form.subcategory}
                onChange={handleFormChange}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="categoryImage" className="form-label"><b>Image</b></label>
              <CFormInput
                id="categoryImage"
                type="file"
                name="image"
                onChange={handleFormChange}
              />
              {imageURL && <img src={imageURL} alt="Selected" style={{ width: '100px', height: '100px' }} />}
            </div>
          </CForm>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setShowModal(false)}>Close</CButton>
          <CButton color="primary" onClick={isEditing ? handleEditSubCategory : handleAddSubCategory}>
            {isEditing ? 'Update' : 'Add'}
          </CButton>
        </CModalFooter>
      </CModal>
      </div>
    </>
  );
};

export default CategoryTable;
