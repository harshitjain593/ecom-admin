
// import React, { useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';

// import {
//   CCard,
//   CCardBody,
//   CCardHeader,
//   CNav,
//   CButton,
//   CCol,
//   CRow,
//   CTable,
//   CTableHead,
//   CTableBody,
//   CTableRow,
//   CTableHeaderCell,
//   CTableDataCell,
//   CInputGroup,
//   CInputGroupText,
//   CFormInput,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CImage,
//   CForm,
//   CPagination,
//   CPaginationItem
// } from '@coreui/react';
// import '@coreui/coreui/dist/css/coreui.min.css';
// import { cilCloudDownload, cilTrash, cilPencil } from '@coreui/icons';
// import CIcon from '@coreui/icons-react';
// import 'react-toastify/dist/ReactToastify.css';
// import { addCategory, getCategory, deleteCateory, updateCategory, updateStatus } from '../../../action/catgory'; // Adjust the path as needed

// const CategoryTable = () => {
//   const dispatch = useDispatch();

//   const [query, setQuery] = useState({
//     page: 1,
//     search: '',
//     fromDate: '',
//     toDate: ''
//   });

//   const { categories, totalPages } = useSelector(state => state.category);
//   console.log(categories, totalPages, "cate")
//   const [showModal, setShowModal] = useState(false);
//   const [newCategory, setNewCategory] = useState({
//     id: null,
//     name: '',
//     image: null,
//     imageUrl: ''
//   });

//   useEffect(() => {
//     dispatch(getCategory(query));
//   }, [query, dispatch]);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewCategory({ ...newCategory, [name]: value });
//   };

//   const handleSearching = (event) => {
//     setQuery({ ...query, [event.target.name]: event.target.value });
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     setNewCategory({
//       ...newCategory,
//       image: file,
//       imageUrl: URL.createObjectURL(file)
//     });
//   };

//   const handleAddCategory = async () => {
//     const result = await addCategory(newCategory);
//     if (result) {
//       dispatch(getCategory(query));
//       setShowModal(false);
//       resetForm();
//     }
//   };

//   const handleEditCategory = (category) => {
//     setNewCategory({
//       id: category._id,
//       name: category.name,
//       image: null,
//       imageUrl: category.image
//     });
//     setShowModal(true);
//   };

//   const handleUpdateCategory = async () => {
//     const updated = {
//       id: newCategory.id,
//       name: newCategory.name,
//       image: newCategory.image,
//     };

//     const result = await updateCategory(newCategory.id, updated);
//     if (result) {
//       dispatch(getCategory(query));
//       setShowModal(false);
//       resetForm();
//     }
//   };

//   const handleCategoryStatus = async (id, status) => {
//     const newStatus = status === 'Active' ? 'Deactive' : 'Active';
//     const result = await updateStatus(id, newStatus);
//     if (result) {
//       dispatch(getCategory(query));
//     }
//   };

//   const resetForm = () => {
//     setNewCategory({
//       id: null,
//       name: '',
//       image: null,
//       imageUrl: ''
//     });
//   };

//   const resetFilters = () => {
//     setQuery({
//       page: 1,
//       search: "",
//       fromDate: "",
//       toDate: ""
//     });
//   };

//   const handleDeleteCategory = async (id) => {
//     const result = await deleteCateory(id);
//     if (result) {
//       dispatch(getCategory(query));
//     }
//   }
//   const handlePageChange = (page) => {
//     setQuery({ ...query, page });
//   };
//   return (
//     <>
//       <CCardHeader>
//         <CNav>
//           <h4 style={{
//             marginBottom: '30px',
//             }}>Category</h4>
//       </CNav>
//     </CCardHeader >
//       <CCardBody>
//         {/* <CForm >
//           <CRow>
//           <CCol md={6} className="d-flex justify-content-end" >
//             <CButton  style={{ backgroundColor: '#d19c00', color: 'white', border: 'none' }}>
//               <CIcon icon={cilCloudDownload} /> CSV
//             </CButton>

//             <CButton   style={{ backgroundColor: '#d19c00', color: 'white', border: 'none' }}>
//               <CIcon icon={cilCloudDownload} /> Excel
//             </CButton>
//             <CButton   style={{ backgroundColor: '#d19c00', color: 'white', border: 'none' }} >
//               <CIcon icon={cilCloudDownload} /> Print
//             </CButton>
//             <CButton   style={{ backgroundColor: '#d19c00', color: 'white', border: 'none' }} onClick={() => setShowModal(true)}>+ Add New Category</CButton>
//           </CCol>
//             <CCol md={4}>
//               <CInputGroup>
//                 <CInputGroupText>Date From</CInputGroupText>
//                 <CFormInput
//                   type="date"
//                   name='fromDate'
//                   value={query.fromDate}
//                   onChange={handleSearching}
//                 />
//               </CInputGroup>
//             </CCol>
//             <CCol md={4}>
//               <CInputGroup>
//                 <CInputGroupText>Date To</CInputGroupText>
//                 <CFormInput
//                   type="date"
//                   name='toDate'
//                   value={query.toDate}
//                   onChange={handleSearching}
//                 />
//               </CInputGroup>
//             </CCol>
//             <CCol md={4} className="d-flex justify-content-end">
//               <CButton color="secondary" onClick={resetFilters}>
//                 Reset
//               </CButton>
//             </CCol>
//           </CRow>
//         </CForm> */}
//          <CForm className="mb-3">
//           <CRow className="align-items-end">
//             <CCol md={3}>
//               <CButton className="me-2" style={{ backgroundColor: '#d19c00', color: 'white', padding: '4px 8px', border: 'none'}} >
//                 Copy
//               </CButton>
//               <CButton className="me-2" style={{ backgroundColor: '#d19c00', color: 'white', padding: '4px 8px', border: 'none' }}>
//                 CSV
//               </CButton>
//               <CButton className="me-2" style={{ backgroundColor: '#d19c00', color: 'white', padding: '4px 8px', border: 'none' }}>
//                 Excel
//               </CButton>
//               <CButton className="me-2" style={{ backgroundColor: '#d19c00', color: 'white', padding: '4px 8px', border: 'none' }} >
//                 PDF
//               </CButton>
//               <CButton className="me-2" style={{ backgroundColor: '#d19c00', color: 'white', padding: '4px 8px', border: 'none' }}>
//                 Print
//               </CButton>
            
//             </CCol>
//             <CCol md={2}>
//               <CInputGroup> 
//                 <CFormInput  
//                   type="date"
//                   name="fromDate"
//                   value={query.fromDate}
//                   onChange={(e) => setQuery({ ...query, fromDate: e.target.value })}
//                 />
//               </CInputGroup>
//             </CCol>
//             <CCol md={2}>
//               <CInputGroup>
                
//                 <CFormInput
//                   type="date"
//                   name="toDate"
//                   value={query.toDate}
//                   onChange={(e) => setQuery({ ...query, toDate: e.target.value })}
//                 />
//               </CInputGroup>
//             </CCol>
//             <CCol md={2} style={{ marginRight: 0 }}>
//               <CInputGroup>
               
//                 <CFormInput
//                   type="text"
//                   placeholder="Search"
//                   value={query.search}
//                   onChange={(e) => setQuery({ ...query, search: e.target.value })}
//                 />
//               </CInputGroup>
//             </CCol>
//             <CCol md='auto'>
//             <CButton   style={{ backgroundColor: '#d19c00', color: 'white', border: 'none' }} onClick={() => setShowModal(true)}>+ Add New Category</CButton>
//             </CCol>
//             <CCol md='auto'>
//               <CButton color="secondary" style={{ padding: '4px 8px' }} onClick={() => setQuery({ page: 1, entries: 10, search: '', fromDate: '', toDate: '' })}>
//                 Reset
//               </CButton>
//             </CCol>
//           </CRow>
//         </CForm>
       
//         <CTable hover>
//           <CTableHead>
//             <CTableRow>
//               <CTableHeaderCell scope="col">Sr.No.</CTableHeaderCell>
//               <CTableHeaderCell scope="col">Image</CTableHeaderCell>
//               <CTableHeaderCell scope="col">Categories</CTableHeaderCell>
//               <CTableHeaderCell scope="col">Created At</CTableHeaderCell>
//               <CTableHeaderCell scope="col">Status</CTableHeaderCell>
//               <CTableHeaderCell scope="col">Action</CTableHeaderCell>
//             </CTableRow>
//           </CTableHead>
//           <CTableBody>
//             {categories.map((item, index) => (
//               <CTableRow key={item.id}>
//                 <CTableDataCell>{index + 1}</CTableDataCell>
//                 <CTableDataCell>
//                   <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px' }} />
//                 </CTableDataCell>
//                 <CTableDataCell>{item.name}</CTableDataCell>
//                 <CTableDataCell>{new Date(item.createdAt).toLocaleDateString()}</CTableDataCell>
//                 <CTableDataCell>{item.status}</CTableDataCell>
//                 <CTableDataCell>
//                   <CButton  size="sm" className="me-2" onClick={() => handleEditCategory(item)}>
//                     <CIcon icon={cilPencil}  style={{color:'blue'}}/>
//                   </CButton>
//                   <CButton  size="sm" onClick={() => handleDeleteCategory(item._id)}>
//                     <CIcon icon={cilTrash} style={{color:'red'}}/>
//                   </CButton>
//                   <CButton color={item.status === 'Active' } size="sm" onClick={() => handleCategoryStatus(item._id, item.status)}>
//                     {/* {item.status === 'Active' ? 'Deactive' : 'Active'} */}
//                     {item.status === 'Active' ? (
//                         <>
//                          <i className="fa-solid fa-ban" style={{ color: 'green' }} ></i>
//                         </>
//                       ) : (
//                         <>
//                          <i className="fa-solid fa-ban" style={{ color: 'red' }}></i> 
//                          </>)}
//                   </CButton>
//                 </CTableDataCell>
//               </CTableRow>
//             ))}
//           </CTableBody>
//         </CTable>
//         <CPagination aria-label="Page navigation example">
//           <CPaginationItem disabled={query.page === 1} onClick={() => handlePageChange(query.page - 1)}>
//             Previous
//           </CPaginationItem>
//           <CPaginationItem>{query.page}</CPaginationItem>

//           <CPaginationItem disabled={query.page === totalPages} onClick={() => handlePageChange(query.page + 1)}>
//             Next
//           </CPaginationItem>
//         </CPagination>
//       </CCardBody>

//       <CModal visible={showModal} onClose={() => setShowModal(false)}>
//         <CModalHeader closeButton>
//           <CModalTitle>{newCategory.id ? 'Edit Category' : 'Add New Category'}</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <CForm>
//             <div className="mb-3">
//               <label htmlFor="categoryName" className="form-label"><b>Name</b></label>
//               <CFormInput
//                 id="categoryName"
//                 type="text"
//                 name="name"
//                 value={newCategory.name}
//                 onChange={handleInputChange}
//               />
//             </div>
//             <div className="mb-3">
//               <label htmlFor="categoryImage" className="form-label"><b>Image</b></label>
//               <CFormInput
//                 id="categoryImage"
//                 type="file"
//                 name="image"
//                 onChange={handleImageChange}
//               />
//               {newCategory.imageUrl && (
//                 <div className="mt-3">
//                   <CImage
//                     src={newCategory.imageUrl}
//                     fluid
//                     style={{ width: '100%', maxHeight: '300px' }}
//                   />
//                 </div>
//               )}
//             </div>
//           </CForm>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={() => setShowModal(false)}>Close</CButton>
//           <CButton color="primary" onClick={newCategory.id ? handleUpdateCategory : handleAddCategory}>
//             {newCategory.id ? 'Update Category' : 'Save Category'}
//           </CButton>
//         </CModalFooter>
//       </CModal>
//       </>
//   );
// }

// export default CategoryTable;

// import React, { useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import {
//   CCard,
//   CCardBody,
//   CCardHeader,
//   CNav,
//   CButton,
//   CCol,
//   CRow,
//   CTable,
//   CTableHead,
//   CTableBody,
//   CTableRow,
//   CTableHeaderCell,
//   CTableDataCell,
//   CInputGroup,
//   CFormInput,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CImage,
//   CForm,
//   CPagination,
//   CPaginationItem
// } from '@coreui/react';
// import '@coreui/coreui/dist/css/coreui.min.css';
// import { cilTrash, cilPencil } from '@coreui/icons';
// import CIcon from '@coreui/icons-react';
// import 'react-toastify/dist/ReactToastify.css';
// import { addCategory, getCategory, deleteCateory, updateCategory, updateStatus } from '../../../action/catgory'; // Adjust the path as needed

// const CategoryTable = () => {
//   const dispatch = useDispatch();

//   const [query, setQuery] = useState({
//     page: 1,
//     search: '',
//     fromDate: '',
//     toDate: ''
//   });

//   const { categories, totalPages } = useSelector(state => state.category);
//   console.log(categories, totalPages, "cate");
//   const [showModal, setShowModal] = useState(false);
//   const [newCategory, setNewCategory] = useState({
//     id: null,
//     name: '',
//     image: null,
//     imageUrl: ''
//   });

//   useEffect(() => {
//     dispatch(getCategory(query));
//   }, [query, dispatch]);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewCategory({ ...newCategory, [name]: value });
//   };

//   const handleSearching = (event) => {
//     setQuery({ ...query, [event.target.name]: event.target.value });
//   };
  
//   const handleEntriesChange = (e) => {
//     setQuery({ ...query, page: 1, entries: parseInt(e.target.value, 10) });
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     setNewCategory({
//       ...newCategory,
//       image: file,
//       imageUrl: URL.createObjectURL(file)
//     });
//   };

//   const handleAddCategory = async () => {
//     const result = await addCategory(newCategory);
//     if (result) {
//       dispatch(getCategory(query));
//       setShowModal(false);
//       resetForm();
//     }
//   };

//   const handleEditCategory = (category) => {
//     setNewCategory({
//       id: category._id,
//       name: category.name,
//       image: null,
//       imageUrl: category.image
//     });
//     setShowModal(true);
//   };

//   const handleUpdateCategory = async () => {
//     const updated = {
//       id: newCategory.id,
//       name: newCategory.name,
//       image: newCategory.image,
//     };

//     const result = await updateCategory(newCategory.id, updated);
//     if (result) {
//       dispatch(getCategory(query));
//       setShowModal(false);
//       resetForm();
//     }
//   };

//   const handleCategoryStatus = async (id, status) => {
//     const newStatus = status === 'Active' ? 'Deactive' : 'Active';
//     const result = await updateStatus(id, newStatus);
//     if (result) {
//       dispatch(getCategory(query));
//     }
//   };

//   const resetForm = () => {
//     setNewCategory({
//       id: null,
//       name: '',
//       image: null,
//       imageUrl: ''
//     });
//   };

//   const resetFilters = () => {
//     setQuery({
//       page: 1,
//       search: "",
//       fromDate: "",
//       toDate: ""
//     });
//   };

//   const handleDeleteCategory = async (id) => {
//     const result = await deleteCateory(id);
//     if (result) {
//       dispatch(getCategory(query));
//     }
//   }
//   const handlePageChange = (page) => {
//     setQuery({ ...query, page });
//   };

//   return (
//     <>
//       <CCardHeader>
//         <CNav>
//           <h4  style={{ marginTop: '20px', paddingBottom: '30px' ,fontSize:'2.125rem',fontWeight:'600'}}>Category</h4>
//         </CNav>
//       </CCardHeader>
//       <CCardBody>
//         <CForm className="mb-3">
//           <CRow className="align-items-end">
         
//                  <CCol md={3}>
//               <CButton style={{padding:'0.5rem',backgroundColor:'#d19c00', color: 'white',borderRadius:'1.125rem' ,marginRight:'6px',fontSize:'.88rem',lineHeight:'1.6em'}}>
//               Copy
//             </CButton>
//             <CButton style={{padding:'0.5rem',backgroundColor:'#d19c00', color: 'white',borderRadius:'1.125rem' ,marginRight:'6px',fontSize:'.88rem',lineHeight:'1.6em'}}>
//               CSV
//             </CButton>
//             <CButton style={{padding:'0.5rem',backgroundColor:'#d19c00', color: 'white',borderRadius:'1.125rem' ,marginRight:'6px' ,fontSize:'.88rem',lineHeight:'1.6em'}}>
//               Excel
//             </CButton>
//             <CButton style={{padding:'0.5rem',backgroundColor:'#d19c00', color: 'white',borderRadius:'1.125rem' ,marginRight:'6px' ,fontSize:'.88rem',lineHeight:'1.6em'}}>
//               PDF
//             </CButton>
//             <CButton style={{padding:'0.5rem',backgroundColor:'#d19c00', color: 'white',borderRadius:'1.125rem' ,marginRight:'6px' ,fontSize:'.88rem',lineHeight:'1.6em'}}>
//               Print
//             </CButton>

//           </CCol>
//             <CCol md={2}>
//               <CInputGroup>

//                 <CFormInput
//                     style={{fontSize:'.88rem',lineHeight:'1.6em'}}
//                   type="date"
//                   name="fromDate"
//                   value={query.fromDate}
//                   onChange={(e) => setQuery({ ...query, fromDate: e.target.value })}
//                 />
//               </CInputGroup>
//             </CCol>
//             <CCol md={2}>
//               <CInputGroup>
//                 <CFormInput
//                     style={{fontSize:'.88rem',lineHeight:'1.6em'}}
//                   type="date"
//                   name="toDate"
//                   value={query.toDate}
//                   onChange={(e) => setQuery({ ...query, toDate: e.target.value })}
//                 />
//               </CInputGroup>
//             </CCol>
//             <CCol md={2} style={{ marginRight: 0 }}
//           >
//             <CInputGroup>

//               <CFormInput
//               style={{fontSize:'.88rem',lineHeight:'1.6em'}}
//                 type="text"
//                 placeholder="Search"
//                 value={query.search}
//                 onChange={(e) => setQuery({ ...query, search: e.target.value })}
//               />
//             </CInputGroup>
//           </CCol>
//           <CCol md='auto'>
//             <CButton color="secondary" style={{ padding: '4px 8px',fontSize:'.88rem',lineHeight:'1.6em' }} onClick={() => setQuery({ page: 1, entries: 10, search: '', fromDate: '', toDate: '' })}>
//               Reset
//             </CButton>
//           </CCol>
//             <CCol md='auto'>
//               <CButton style={{marginBottom:'10px'}}><CButton style={{ backgroundColor: '#d19c00', color: 'white', padding: '8px 8px', border: 'none',fontSize:'.88rem',lineHeight:'1.6em' }} onClick={() => setShowModal(true)}>+ New Category
//               </CButton> 
//               </CButton>
//             </CCol>
          
         
//           </CRow>
//         </CForm>

//         <div  style={{ maxHeight: '400px', overflowY: 'auto' }}>
//           <CTable hover style={{border:'none'}}>
//             <CTableHead>
//               <CTableRow>
//                 <CTableHeaderCell scope="col" style={{fontSize:'1.125rem',whiteSpace:'nowrap',textAlign:'center' ,border:'none'
//               }}>Sr.No.</CTableHeaderCell>
//                 <CTableHeaderCell scope="col" style={{fontSize:'1.125rem',whiteSpace:'nowrap',textAlign:'center' ,border:'none'
//               }}>Image</CTableHeaderCell>
//                 <CTableHeaderCell scope="col" style={{fontSize:'1.125rem',whiteSpace:'nowrap',textAlign:'center' ,border:'none'
//               }}>Categories</CTableHeaderCell>
//                 <CTableHeaderCell scope="col" style={{fontSize:'1.125rem',whiteSpace:'nowrap',textAlign:'center' ,border:'none'
//               }}>Created At</CTableHeaderCell>
//                 <CTableHeaderCell scope="col" style={{fontSize:'1.125rem',whiteSpace:'nowrap',textAlign:'center' ,border:'none'
//               }}>Status</CTableHeaderCell>
//                 <CTableHeaderCell scope="col" style={{fontSize:'1.125rem',whiteSpace:'nowrap',textAlign:'center' ,border:'none'
//               }}>Action</CTableHeaderCell>
//               </CTableRow>
//             </CTableHead>
//             <CTableBody>
//               {categories.map((item, index) => (
//                 <CTableRow key={item.id}>
//                   <CTableDataCell  style={{fontSize:'1.125rem',whiteSpace:'nowrap',textAlign:'center'}}>{index + 1}</CTableDataCell>
//                   <CTableDataCell  style={{fontSize:'1.125rem',whiteSpace:'nowrap',textAlign:'center'}}>
//                     <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px' }} />
//                   </CTableDataCell>
//                   <CTableDataCell  style={{fontSize:'1.125rem',whiteSpace:'nowrap',textAlign:'center'}}>{item.name}</CTableDataCell>
//                   <CTableDataCell  style={{fontSize:'1.125rem',whiteSpace:'nowrap',textAlign:'center'}}>{new Date(item.createdAt).toLocaleDateString()}</CTableDataCell>
//                   <CTableDataCell  style={{fontSize:'1.125rem',whiteSpace:'nowrap',textAlign:'center'}}>{item.status}</CTableDataCell>
//                   <CTableDataCell  style={{fontSize:'1.125rem',whiteSpace:'nowrap',textAlign:'center'}}>
//                     <CButton size="sm" className="me-2" onClick={() => handleEditCategory(item)}>
//                       <CIcon icon={cilPencil} style={{ color: 'blue' }} />
//                     </CButton>
//                     <CButton size="sm" onClick={() => handleDeleteCategory(item._id)}>
//                       <CIcon icon={cilTrash} style={{ color: 'red' }} />
//                     </CButton>
//                     <CButton size="sm" onClick={() => handleCategoryStatus(item._id, item.status)}>
//                       {item.status === 'Active' ? (
//                         <i className="fa-solid fa-ban" style={{ color: 'green' }}></i>
//                       ) : (
//                         <i className="fa-solid fa-ban" style={{ color: 'red' }}></i>
//                       )}
//                     </CButton>
//                   </CTableDataCell>
//                 </CTableRow>
//               ))}
//             </CTableBody>
//           </CTable>
//         </div>
//         <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', }}>
//           <div >
//             <strong>Showing {(query.page - 1) * query.entries + 1} to {Math.min(query.page * query.entries, categories.length)} of {categories.length} entries</strong>
//           </div>
//           <div style={{ marginLeft: 'auto' }}>
//             <span>Show</span>
//             <select value={query.entries} onChange={handleEntriesChange} style={{ marginLeft: '5px' }}>
//               <option value={10}>10</option>
//               <option value={25}>25</option>
//               <option value={50}>50</option>
//               <option value={100}>100</option>
//             </select>
//             <span>entries</span>
//           </div>
//         </div>

//         <CPagination aria-label="Page navigation example">
//           <CPaginationItem disabled={query.page === 1} onClick={() => handlePageChange(query.page - 1)}>
//             Previous
//           </CPaginationItem>
//           <CPaginationItem>{query.page}</CPaginationItem>
//           <CPaginationItem disabled={query.page === totalPages} onClick={() => handlePageChange(query.page + 1)}>
//             Next
//           </CPaginationItem>
//         </CPagination>
//       </CCardBody>

//       <CModal visible={showModal} onClose={() => setShowModal(false)}>
//         <CModalHeader closeButton>
//           <CModalTitle>{newCategory.id ? 'Edit Category' : 'Add New Category'}</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <CForm>
//             <div className="mb-3">
//               <label htmlFor="categoryName" className="form-label"><b>Name</b></label>
//               <CFormInput
//                 id="categoryName"
//                 type="text"
//                 name="name"
//                 value={newCategory.name}
//                 onChange={handleInputChange}
//               />
//             </div>
//             <div className="mb-3">
//               <label htmlFor="categoryImage" className="form-label"><b>Image</b></label>
//               <CFormInput
//                 id="categoryImage"
//                 type="file"
//                 name="image"
//                 onChange={handleImageChange}
//               />
//               {newCategory.imageUrl && (
//                 <div className="mt-3">
//                   <CImage
//                     src={newCategory.imageUrl}
//                     fluid
//                     style={{ width: '100%', maxHeight: '300px' }}
//                   />
//                 </div>
//               )}
//             </div>
//           </CForm>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={() => setShowModal(false)}>Close</CButton>
//           <CButton color="primary" onClick={newCategory.id ? handleUpdateCategory : handleAddCategory}>
//             {newCategory.id ? 'Update Category' : 'Save Category'}
//           </CButton>
//         </CModalFooter>
//       </CModal>
//     </>
//   );
// }

// export default CategoryTable;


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
  CImage,
  CForm,
  CPagination,
  CPaginationItem
} from '@coreui/react';
import '@coreui/coreui/dist/css/coreui.min.css';
import { cilTrash, cilPencil } from '@coreui/icons';
import CIcon from '@coreui/icons-react';
import 'react-toastify/dist/ReactToastify.css';
import { addCategory, getCategory, deleteCateory, updateCategory, updateStatus } from '../../../action/catgory';
 import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import Pagination from '../../pagination/pagination';
// Adjust the path as needed

const CategoryTable = () => {
  const dispatch = useDispatch();

  const [query, setQuery] = useState({
    page: 1,
    entries: 10, // Add this line to set default entries per page
    search: '',
    fromDate: '',
    toDate: ''
  });

  const { categories, totalPages,totalCategory } = useSelector(state => state.category);
  console.log(categories, totalPages, "cate");
  const [showModal, setShowModal] = useState(false);
  const [newCategory, setNewCategory] = useState({
    id: null,
    name: '',
    image: null,
    imageUrl: ''
  });

  useEffect(() => {
    dispatch(getCategory(query));
  }, [query, dispatch]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewCategory({ ...newCategory, [name]: value });
  };

  const handleSearching = (event) => {
    setQuery({ ...query, [event.target.name]: event.target.value });
  };
  
  const handleEntriesChange = (e) => {
    setQuery({ ...query, page: 1, entries: parseInt(e.target.value, 10) });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setNewCategory({
      ...newCategory,
      image: file,
      imageUrl: URL.createObjectURL(file)
    });
  };

  const handleAddCategory = async () => {
    const result = await addCategory(newCategory);
    if (result) {
      dispatch(getCategory(query));
      setShowModal(false);
      resetForm();
    }
  };

  const handleEditCategory = (category) => {
    setNewCategory({
      id: category._id,
      name: category.name,
      image: null,
      imageUrl: category.image
    });
    setShowModal(true);
  };

  const handleUpdateCategory = async () => {
    const updated = {
      id: newCategory.id,
      name: newCategory.name,
      image: newCategory.image,
    };

    const result = await updateCategory(newCategory.id, updated);
    if (result) {
      dispatch(getCategory(query));
      setShowModal(false);
      resetForm();
    }
  };

  const handleCategoryStatus = async (id, status) => {
    const newStatus = status === 'Active' ? 'Deactive' : 'Active';
    const result = await updateStatus(id, newStatus);
    if (result) {
      dispatch(getCategory(query));
    }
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

  const resetForm = () => {
    setNewCategory({
      id: null,
      name: '',
      image: null,
      imageUrl: ''
    });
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

  const handleDeleteCategory = async (id) => {
    const result = await deleteCateory(id);
    if (result) {
      dispatch(getCategory(query));
    }
  }

  const handlePageChange = (page) => {
    setQuery({ ...query, page });
  };



  const exportCSV = () => {
    const csvRows = [
      ['Sr.No.', 'Image', 'Categories', 'Created At', 'Status'],
      ...categories.map((item, index) => [
        (query.page - 1) * query.entries + index + 1,
        item.image,
        item.name,
        new Date(item.createdAt).toLocaleDateString(),
        item.status
      ]),
    ];
    const csvContent = csvRows.map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'categories.csv');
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
              <h2>Category1</h2>  
              <div className="d-flex justify-content-between align-items-center flex-wrap p-3 bg-light border rounded">
  <div className="button-group d-flex align-items-center mb-3 mb-md-0">
    <button className="btn btn-outline-primary me-2 mb-2" onClick={handleCopy}>COPY</button>
    <button className="btn btn-outline-primary me-2 mb-2" onClick={exportCSV}>CSV</button>
    <button className="btn btn-outline-primary me-2 mb-2" onClick={handleExcel}>EXCEL</button>
    <button className="btn btn-outline-primary me-2 mb-2" onClick={handlePDF}>PDF</button>
    <button className="btn btn-outline-primary mb-2">PRINT</button>
  </div>
  <div className="d-flex align-items-center mb-3 mb-md-0 flex-wrap">
    <div className="me-3">
      <CInputGroup>
        <CFormInput
          type="date"
          name="fromDate"
          value={query.fromDate}
          onChange={(e) => setQuery({ ...query, fromDate: e.target.value })}
        />
      </CInputGroup>
    </div>
    <div className="me-3">
      <CInputGroup>
        <CFormInput
          type="date"
          name="toDate"
          value={query.toDate}
          onChange={(e) => setQuery({ ...query, toDate: e.target.value })}
        />
      </CInputGroup>
    </div>
    <div className="me-3">
      <CInputGroup>
        <CFormInput
          type="text"
          placeholder="Search"
          value={query.search}
          onChange={(e) => setQuery({ ...query, search: e.target.value })}
        />
      </CInputGroup>
    </div>
    <div className="me-3">
      <CButton color="secondary" className="reset-button" onClick={resetFilters}>
        Reset
      </CButton>
    </div>
     {/* <div>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-three-dots-vertical" viewBox="0 0 16 16">
      <path d="M9.5 13a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0"/>
    </svg>
     </div> */}
    <div className='me-3'>
      <CButton style={{ backgroundColor: '#d19c00', color: 'white', padding: '8px 8px', border: 'none',fontSize:'.88rem',lineHeight:'1.6em' }} onClick={() => setShowModal(true)}>
        Add
      </CButton>
    </div>
  </div>
</div>

<div className="table-responsive">
<table id="example" class="table table-striped w-100">
<CTableHead  color="dark" style={{ position: 'sticky', top: 0, zIndex: 1, backgroundColor: 'black', color: 'white' , fontSize:'1.125rem',fontWeight:'700' , whiteSpace:'nowrap'}}>
              <CTableRow>
                <CTableHeaderCell>Sr.No.</CTableHeaderCell>
                <CTableHeaderCell>Created Date</CTableHeaderCell>
                <CTableHeaderCell>Categories</CTableHeaderCell>
                <CTableHeaderCell>Image</CTableHeaderCell>
             
               
                <CTableHeaderCell >Status</CTableHeaderCell>
                <CTableHeaderCell >Action</CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
            {categories.length > 0 ? (

              categories.map((item, index) => (
                <CTableRow key={item.id}>

                  <CTableDataCell >{(query.page - 1) * query.entries + index + 1}</CTableDataCell>
                  <CTableDataCell>{new Date(item.createdAt).toLocaleDateString()}</CTableDataCell>
                  <CTableDataCell>{item.name}</CTableDataCell>
                  <CTableDataCell>
                    <img src={item.image} alt={item.name} style={{ width: '40px', height: '40px' }} />
                  </CTableDataCell>
                  
                 
                  <CTableDataCell>{item.status}</CTableDataCell>
                  <CTableDataCell>
                    <CButton size="sm" className="me-2" onClick={() => handleEditCategory(item)}>
                      <CIcon icon={cilPencil} style={{ color: 'blue' }} />
                    </CButton>
                    <CButton size="sm" onClick={() => handleDeleteCategory(item._id)}>
                      <CIcon icon={cilTrash} style={{ color: 'red' }} />
                    </CButton>
                    <CButton size="sm" onClick={() => handleCategoryStatus(item._id, item.status)}>
                      {item.status === 'Active' ? (
                        <i className="fa-solid fa-ban" style={{ color: 'green' }}></i>
                      ) : (
                        <i className="fa-solid fa-ban" style={{ color: 'red' }}></i>
                      )}
                    </CButton>
                  </CTableDataCell>
                </CTableRow>
              ))): (
                <CTableRow>
                <CTableDataCell colSpan="7" className="text-center">
                  Record not found
                </CTableDataCell>
              </CTableRow>
              )}
            </CTableBody>
          </table>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', }}>
          <div >
            <strong>Showing {(query.page - 1) * query.entries + 1} to {Math.min(query.page * query.entries, totalCategory)} of {totalCategory} entries</strong>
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


{/*         
        <div className="pagination" style={{ display: 'flex', justifyContent: 'center', marginBottom: '100px', marginTop: '0px' }}>
          <button className="page-link" style={{ margin: '0 5px', padding: '8px 12px', border: '1px solid #ddd', borderRadius: '100%', cursor: 'pointer' }} onClick={() => handlePageChange(query.page - 1)} disabled={query.page === 1}>&laquo;</button>
          <button className="page-link active" style={{ margin: '0 5px', padding: '8px 12px', border: '1px solid #6c63ff', backgroundColor: 'grey', color: 'white', borderRadius: '50%', cursor: 'pointer' }}>{query.page}</button>
          <button className="page-link" style={{ margin: '0 5px', padding: '8px 12px', border: '1px solid #ddd', borderRadius: '50%', cursor: 'pointer' }} onClick={() => handlePageChange(query.page + 1)} disabled={query.page === totalPages}>&raquo;</button>
        </div> */}
        <Pagination
        currentPage={query.page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />

      <CModal visible={showModal} onClose={() => setShowModal(false)}>
        <CModalHeader closeButton>
          <CModalTitle>{newCategory.id ? 'Edit Category' : 'Add New Category'}</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CForm>
            <div className="mb-3">
              <label htmlFor="categoryName" className="form-label"><b>Name</b></label>
              <CFormInput
                id="categoryName"
                type="text"
                name="name"
                value={newCategory.name}
                onChange={handleInputChange}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="categoryImage" className="form-label"><b>Image</b></label>
              <CFormInput
                id="categoryImage"
                type="file"
                name="image"
                onChange={handleImageChange}
              />
              {newCategory.imageUrl && (
                <div className="mt-3">
                  <CImage
                    src={newCategory.imageUrl}
                    fluid
                    style={{ width: '100%', maxHeight: '300px' }}
                  />
                </div>
              )}
            </div>
          </CForm>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setShowModal(false)}>Close</CButton>
          <CButton color="primary" onClick={newCategory.id ? handleUpdateCategory : handleAddCategory}>
            {newCategory.id ? 'Update Category' : 'Save Category'}
          </CButton>
        </CModalFooter>
      </CModal>
      </div>

    </>
  );
}

export default CategoryTable;
