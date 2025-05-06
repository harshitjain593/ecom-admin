
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { loginUser } from '../../../action/authAction';
import { useNavigate } from 'react-router-dom';

import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilLockLocked, cilUser } from '@coreui/icons';

// Define the Login component
const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error('Please enter email and password');
      return;
    }

    try {
      const response = await dispatch(loginUser({ email, password }));
      console.log(response, "res");
      if (response && response.code === 1) {
        navigate('/icons/dashboard');
        window.location.reload();
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Render the component
  return (
    <div
      className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center"
      style={{
        backgroundImage: 'url(https://t4.ftcdn.net/jpg/06/22/65/61/240_F_622656100_TMNFXPSecUtVRPsozAfLYoSIxTP7rJvs.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px'
      }}
    >
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={7} lg={5}>
            <CCardGroup>
              <CCard className="p-4" style={{ borderRadius: '15px', boxShadow: '0 4px 8px rgba(0,0,0,0.2)' }}>
                <CCardBody>
                  <CForm onSubmit={handleLogin}>
                    <h1 className="text-center mb-4" style={{ color: '#4a4a4a', fontFamily: 'Arial, sans-serif' }}>Login</h1>
                    <p className="text-center text-muted mb-4" style={{ fontFamily: 'Arial, sans-serif' }}>Sign In to your account</p>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilUser} />
                      </CInputGroupText>
                      <CFormInput
                        placeholder="Enter Your Email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{ fontFamily: 'Arial, sans-serif' }}
                      />
                    </CInputGroup>
                    <CInputGroup className="mb-4">
                      <CInputGroupText>
                        <CIcon icon={cilLockLocked} />
                      </CInputGroupText>
                      <CFormInput
                        type="password"
                        placeholder="Password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={{ fontFamily: 'Arial, sans-serif' }}
                      />
                    </CInputGroup>
                    <CRow>
                      <CCol className="d-flex justify-content-center">
                        <CButton type="submit" color="success" className="px-4" style={{ width: '100%', maxWidth: '150px', backgroundColor: '#4CAF50', borderColor: '#4CAF50', color:"white"}}>
                          Login
                        </CButton>
                      </CCol>
                    </CRow>
                  </CForm>
                </CCardBody>
              </CCard>
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
      <ToastContainer />
    </div>



  );
}

export default Login;


// import React, { useState, useEffect } from 'react';
// import { useDispatch } from 'react-redux';
// import { toast } from 'react-toastify';
// import { useNavigate } from 'react-router-dom';
// import {
//   CButton,
//   CCard,
//   CCardBody,
//   CCardHeader,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CTable,
//   CTableBody,
//   CTableHead,
//   CTableRow,
//   CTableHeaderCell,
//   CTableDataCell,
// } from '@coreui/react';
// import { addLoginBanner, getLoginBanner, updateLoginBanner, deleteLoginBanner } from '../../../action/loginBannerAction'; // Update this path

// const Navs = () => {
//   const [modalVisible, setModalVisible] = useState(false);
//   const [editModalVisible, setEditModalVisible] = useState(false);
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [preview, setPreview] = useState(null);
//   const [selectedBanner, setSelectedBanner] = useState(null);
//   const [banners, setBanners] = useState([]);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const toggleModal = () => {
//     setModalVisible(!modalVisible);
//     setSelectedFile(null);
//     setPreview(null);
//   };

//   const toggleEditModal = () => {
//     setEditModalVisible(!editModalVisible);
//     setSelectedFile(null);
//     setPreview(null);
//   };

//   const fetchBanners = async () => {
//     const result = await getLoginBanner();
//     if (result) {
//       setBanners(result.result);
//     }
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     setSelectedFile(file);
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setPreview(reader.result);
//       };
//       reader.readAsDataURL(file);
//     } else {
//       setPreview(null);
//     }
//   };

//   const handleInsert = async () => {
//     if (selectedFile) {
//       const formData = {
//         image: selectedFile,
//       };
//       try {
//         const result = await dispatch(addLoginBanner(formData));
//         if (result) {
//           fetchBanners();
//           setModalVisible(false); // Close modal
//         }
//       } catch (error) {
//         toast.error('Failed to upload image');
//       }
//     } else {
//       toast.error('Please select an image');
//     }
//   };

//   const handleUpdate = async () => {
//     if (selectedFile && selectedBanner) {
//       const formData = {
//         image: selectedFile,
//       };
//       try {
//         const result = await dispatch(updateLoginBanner(selectedBanner._id, formData));
//         if (result) {
//           fetchBanners(); // Refetch banners after successful update
//           setEditModalVisible(false); // Close modal
//         }
//       } catch (error) {
//         toast.error('Failed to update image');
//       }
//     } else {
//       toast.error('Please select an image');
//     }
//   };

//   const handleDelete = async (id) => {
//     try {
//       const result = await deleteLoginBanner(id);
//       if (result) {
//         fetchBanners();
//       }
//     } catch (error) {
//       toast.error('Failed to delete banner');
//     }
//   };

//   const handleEditClick = (banner) => {
//     setSelectedBanner(banner);
//     setPreview(banner.image);
//     toggleEditModal();
//   };

//   useEffect(() => {
//     fetchBanners();
//   }, []);

//   return (
//     <CCard className="my-4">
//       <CCardHeader>
//         <div className="d-flex justify-content-between align-items-center">
//           <h3>Login Banner</h3>
//         </div>
//       </CCardHeader>
//       <CCardBody>
//         <CButton color="success" onClick={toggleModal}>Add</CButton>
//         <CTable hover>
//           <CTableHead color="dark">
//             <CTableRow>
//               <CTableHeaderCell>S.No</CTableHeaderCell>
//               <CTableHeaderCell>Created At</CTableHeaderCell>
//               <CTableHeaderCell>Image</CTableHeaderCell>
//               <CTableHeaderCell>Action</CTableHeaderCell>
//             </CTableRow>
//           </CTableHead>
//           <CTableBody>
//             {banners.length > 0 ? (
//               banners.map((banner, index) => (
//                 <CTableRow key={banner.id}>
//                   <CTableDataCell>{index + 1}</CTableDataCell>
//                   <CTableDataCell>{new Date(banner.createdAt).toLocaleDateString()}</CTableDataCell>
//                   <CTableDataCell>
//                     <img src={banner.image} alt={`Banner ${index + 1}`} style={{ width: '100px', height: '100px' }} />
//                   </CTableDataCell>
//                   <CTableDataCell>
//                     <CButton color="primary" onClick={() => handleEditClick(banner)}>Edit</CButton>{' '}
//                     <CButton color="danger" onClick={() => handleDelete(banner._id)}>Delete</CButton>
//                   </CTableDataCell>
//                 </CTableRow>
//               ))
//             ) : (
//               <CTableRow>
//                 <CTableDataCell colSpan="4" className="text-center">
//                   Record not found
//                 </CTableDataCell>
//               </CTableRow>
//             )}
//           </CTableBody>
//         </CTable>
//       </CCardBody>
//       <CModal visible={modalVisible} onClose={()=>{setModalVisible(false)}}>
//         <CModalHeader onClose={()=>{setModalVisible(false)}}>
//           <CModalTitle>Upload Image</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <input type="file" accept="image/*" onChange={handleFileChange} />
//           {preview && <img src={preview} alt="Preview" style={{ width: '100%', marginTop: '10px' }} />}
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={()=>{setModalVisible(false)}}>Cancel</CButton>
//           <CButton color="primary" onClick={handleInsert}>Insert</CButton>
//         </CModalFooter>
//       </CModal>
//       <CModal visible={editModalVisible} onClose={()=>{setEditModalVisible(false)}}>
//         <CModalHeader onClose={()=>{setEditModalVisible(false)}}>
//           <CModalTitle>Edit Image</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <input type="file" accept="image/*" onChange={handleFileChange} />
//           {preview ? (
//             <img src={preview} alt="Preview" style={{ width: '100%', marginTop: '10px' }} />
//           ) : (
//             selectedBanner && <img src={selectedBanner.image} alt="Current" style={{ width: '100%', marginTop: '10px' }} />
//           )}
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={()=>{setEditModalVisible(false)}}>Cancel</CButton>
//           <CButton color="primary" onClick={handleUpdate}>Update</CButton>
//         </CModalFooter>
//       </CModal>
//     </CCard>
//   );
// };

// export default Navs;

