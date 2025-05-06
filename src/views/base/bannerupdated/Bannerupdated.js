// import React from 'react';
// import Accordion from '../../theme/accordian/Accordion';
// import '../../theme/accordian/Accordion.css';

// const App = () => {
//   const tableHTML = `
//     <table>
//       <thead>
//         <tr>
//           <th>Header 1</th>
//           <th>Header 2</th>
//           <th>Header 3</th>
//         </tr>
//       </thead>
//       <tbody>
//         <tr>
//           <td>Data 1</td>
//           <td>Data 2</td>
//           <td>Data 3</td>
//         </tr>
//         <tr>
//           <td>Data 4</td>
//           <td>Data 5</td>
//           <td>Data 6</td>
//         </tr>
//       </tbody>
//     </table>
//   `;

//   const accordionData = [
//     {
//       title: 'About Us Banner',
//       content: tableHTML + `Lorem ipsum, dolor sit amet consectetur adipisicing elit. Mollitia veniam
//       reprehenderit nam assumenda voluptatem ut. Ipsum eius dicta, officiis
//       qerat iure quos dolorum accusantium ducimus in illum vero commodi
//       pariatur? Impedit autem esse nostrum quasi, fugiat a aut error cumque
//       quidem maiores doloremque est numquam praesentium eos voluptatem amet!
//       Repudiandae, mollitia id reprehenderit a ab odit!`
//     },
//     {
//       title: 'Home Banner',
//       content: tableHTML + `Lorem ipsum, dolor sit amet consectetur adipisicing elit. Mollitia veniam
//       reprehenderit nam assumenda voluptatem ut. Ipsum eius dicta, officiis
//       qerat iure quos dolorum accusantium ducimus in illum vero commodi
//       pariatur? Impedit autem esse nostrum quasi, fugiat a aut error cumque
//       quidem maiores doloremque est numquam praesentium eos voluptatem amet!
//       Repudiandae, mollitia id reprehenderit a ab odit!`
//     },
//     {
//       title: 'Sign up Banner',
//       content: tableHTML + `Sapiente expedita hic obcaecati, laboriosam similique omnis architecto ducimus magnam accusantium corrupti
//       quam sint dolore pariatur perspiciatis, necessitatibus rem vel dignissimos
//       dolor ut sequi minus iste? Quas?`
//     },
//     {
//       title: 'Login Banner',
//       content: tableHTML + `Sapiente expedita hic obcaecati, laboriosam similique omnis architecto ducimus magnam accusantium corrupti
//       quam sint dolore pariatur perspiciatis, necessitatibus rem vel dignissimos
//       dolor ut sequi minus iste? Quas?`
//     },
//     {
//       title: 'Change Password Banner',
//       content: tableHTML + `Sapiente expedita hic obcaecati, laboriosam similique omnis architecto ducimus magnam accusantium corrupti
//       quam sint dolore pariatur perspiciatis, necessitatibus rem vel dignissimos
//       dolor ut sequi minus iste? Quas?`
//     },
//     {
//       title: 'Forgot Password Banner',
//       content: tableHTML + `Sapiente expedita hic obcaecati, laboriosam similique omnis architecto ducimus magnam accusantium corrupti
//       quam sint dolore pariatur perspiciatis, necessitatibus rem vel dignissimos
//       dolor ut sequi minus iste? Quas?`
//     }
//   ];

//   return (
//     <div>
//       <h1 style={{ fontSize: '2.125rem', fontWeight: '600' }}>User's Banner</h1>
//       <div className="accordion">
//         {accordionData.map(({ title, content }, index) => (
//           <Accordion key={index} title={title} content={content} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default App;
import React, { useState, useEffect } from 'react';
import Accordion from '../../theme/accordian/Accordion';
import '../../theme/accordian/Accordion.css';
import {
  CCard,
  CCardHeader,
  CCardBody,
  CButton,
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilPencil, cilTrash } from '@coreui/icons';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { addAboutUsBanner, updateAboutUsBanner, deleteAboutUsBanner, getAboutUsBanner } from '../../../action/aboutUsBanner';
import { addHomeBanner, getHomeBanner, updateHomeBanner, deleteHomeBanner, updateHomeBannerStatus } from '../../../action/homePageBanner';

const App = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedBanner, setSelectedBanner] = useState(null);
  const [preview, setPreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null); 
  const [aboutUsBanners, setAboutUsBanners] = useState([]);
  const [homeBanners, setHomeBanners] = useState([]);
  const [imageIndex, setImageIndex] = useState(null);
  const [status, setStatus] = useState('not approved');
  const dispatch = useDispatch();

  useEffect(() => {
    fetchAboutUsBanners();
    fetchHomeBanners();
  }, [dispatch]);

  const fetchAboutUsBanners = async () => {
    const result = await getAboutUsBanner();
    if (result) {
      setAboutUsBanners(result.result);
    }
  };

  const fetchHomeBanners = async () => {
    const result = await getHomeBanner();
    if (result) {
      setHomeBanners(result.result);
    }
  };

  const toggleModal = () => {
    setModalVisible(!modalVisible);
    setSelectedFile(null);
    setPreview(null);
  };

  const toggleEditModal = () => {
    setEditModalVisible(!editModalVisible);
    setSelectedFile(null);
    setPreview(null);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
  };

  const handleInsert = async (isHomeBanner = false) => {
    if (selectedFile) {
      const formData = new FormData();
      formData.append('image', selectedFile);
      try {
        const result = isHomeBanner
          ? await dispatch(addHomeBanner(formData))
          : await dispatch(addAboutUsBanner(formData));
        if (result) {
          isHomeBanner ? fetchHomeBanners() : fetchAboutUsBanners();
          setModalVisible(false);
        }
      } catch (error) {
        toast.error('Failed to upload image');
      }
    } else {
      toast.error('Please select an image');
    }
  };

  const handleEditClick = (banner, isHomeBanner = false) => {
    setSelectedBanner(banner);
    setPreview(banner.image);
    setImageIndex(banner._id);
    setStatus(banner.status);
    toggleEditModal();
  };

  const handleUpdate = async (isHomeBanner = false) => {
    if (selectedFile && selectedBanner) {
      const formData = new FormData();
      formData.append('image', selectedFile);
      try {
        const result = isHomeBanner
          ? await updateHomeBanner(selectedBanner._id, formData)
          : await updateAboutUsBanner(selectedBanner._id, formData);
        if (result) {
          isHomeBanner ? fetchHomeBanners() : fetchAboutUsBanners();
          setEditModalVisible(false);
        }
      } catch (error) {
        toast.error('Failed to update image');
      }
    } else {
      toast.error('Please select an image');
    }
  };

  const handleDelete = async (id, isHomeBanner = false) => {
    try {
      const result = isHomeBanner
        ? await dispatch(deleteHomeBanner(id))
        : await dispatch(deleteAboutUsBanner(id));
      if (result) {
        isHomeBanner ? fetchHomeBanners() : fetchAboutUsBanners();
      }
    } catch (error) {
      toast.error('Failed to delete banner');
    }
  };

  const handleStatus = async (id, status) => {
    try {
      const result = await updateHomeBannerStatus(id, status);
      if (result) {
        fetchHomeBanners();
      }
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const getStatusStyle = (status) => {
    return {
      color: status === 'approved' ? 'green' : 'red',
      borderColor: status === 'approved' ? 'green' : 'red',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderRadius: '4px',
      width: 'fit-content',
      textAlign: 'center',
      margin: 'auto',
    };
  };

  const renderTable = (banners, isHomeBanner = false) => (
    <CCard className="my-4">
      <CCardHeader>
        <div className="d-flex justify-content-between align-items-center">
          <h3>{isHomeBanner ? 'Home Page Banner' : 'About Us Banner'}</h3>
          <CButton style={{ backgroundColor: '#d19c00', color: 'white' }} onClick={toggleModal}>
            Add
          </CButton>
        </div>
      </CCardHeader>
      <CCardBody>
        <CTable hover>
          <CTableHead color="dark">
            <CTableRow>
              <CTableHeaderCell>S.No</CTableHeaderCell>
              <CTableHeaderCell>Created At</CTableHeaderCell>
              <CTableHeaderCell>Image</CTableHeaderCell>
              <CTableHeaderCell>Status</CTableHeaderCell>
              <CTableHeaderCell>Action</CTableHeaderCell>
            </CTableRow>
          </CTableHead>
          <CTableBody>
            {banners.length > 0 ? (
              banners.map((banner, index) => (
                <CTableRow key={banner._id}>
                  <CTableDataCell>{index + 1}</CTableDataCell>
                  <CTableDataCell>{new Date(banner.createdAt).toLocaleDateString()}</CTableDataCell>
                  <CTableDataCell>
                    <img src={banner.image} alt={`Banner ${index + 1}`} style={{ width: '100px', height: '100px' }} />
                  </CTableDataCell>
                  <CTableDataCell>
                    <div style={getStatusStyle(banner.status)}>{banner.status}</div>
                  </CTableDataCell>
                  <CTableDataCell>
                    <CButton onClick={() => handleEditClick(banner, isHomeBanner)}>
                      <CIcon icon={cilPencil} />
                    </CButton>{' '}
                    <CButton onClick={() => handleDelete(banner._id, isHomeBanner)}>
                      <CIcon icon={cilTrash} />
                    </CButton>
                  </CTableDataCell>
                </CTableRow>
              ))
            ) : (
              <CTableRow>
                <CTableDataCell colSpan="5" className="text-center">
                  Record not found
                </CTableDataCell>
              </CTableRow>
            )}
          </CTableBody>
        </CTable>
      </CCardBody>
    </CCard>
  );

  const accordionData = [
    {
      title: 'About Us Banner',
      content: renderTable(aboutUsBanners),
    },
    {
      title: 'Home Banner',
      content: renderTable(homeBanners, true),
    },
  ];

  return (
    <div>
      <div className="banner-header">
        <h1 className="banner-title">User's Banner</h1>
      </div>
      <div className="accordion">
        {accordionData.map(({ title, content }, index) => (
          <Accordion key={index} title={title} content={content} />
        ))}
      </div>
      <CModal visible={modalVisible} onClose={toggleModal}>
        <CModalHeader onClose={toggleModal}>
          <CModalTitle>Add Banner</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <input type="file" onChange={handleFileChange} />
          {preview && <img src={preview} alt="Preview" style={{ width: '100%', height: 'auto', marginTop: '10px' }} />}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={toggleModal}>
            Close
          </CButton>
          <CButton color="primary" onClick={() => handleInsert()}>
            Save About Us Banner
          </CButton>
          <CButton color="primary" onClick={() => handleInsert(true)}>
            Save Home Banner
          </CButton>
        </CModalFooter>
      </CModal>
      <CModal visible={editModalVisible} onClose={toggleEditModal}>
        <CModalHeader onClose={toggleEditModal}>
          <CModalTitle>Edit Banner</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <input type="file" onChange={handleFileChange} />
          {preview && <img src={preview} alt="Preview" style={{ width: '100%', height: 'auto', marginTop: '10px' }} />}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={toggleEditModal}>
            Close
          </CButton>
          <CButton color="primary" onClick={() => handleUpdate()}>
            Update About Us Banner
          </CButton>
          <CButton color="primary" onClick={() => handleUpdate(true)}>
            Update Home Banner
          </CButton>
        </CModalFooter>
      </CModal>
    </div>
  );
};

export default App;
