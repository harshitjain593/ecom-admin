



import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CTable,
  CTableBody,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableDataCell,
} from '@coreui/react';
import { cilTrash, cilPencil } from '@coreui/icons';
import CIcon from '@coreui/icons-react';
import { addHomeBanner, getHomeBanner, updateHomeBanner, deleteHomeBanner, updateHomeBannerStatus } from '../../../action/homePageBanner';
import '../../../scss/offer.scss';

const Navs = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [selectedBanner, setSelectedBanner] = useState(null);
  const [banners, setBanners] = useState([]);
  const [imageIndex, setImageIndex] = useState(null);
  const [status, setStatus] = useState('not approved');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  console.log(banners, "bann");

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

  const fetchBanners = async () => {
    const result = await getHomeBanner();
    if (result) {
      setBanners(result.result);
    }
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

  const handleInsert = async () => {
    if (selectedFile) {
      const formData = {
        image: selectedFile,
      };
      try {
        const result = await dispatch(addHomeBanner(formData));
        if (result) {
          fetchBanners();
          setModalVisible(false); // Close modal
        }
      } catch (error) {
        toast.error('Failed to upload image');
      }
    } else {
      toast.error('Please select an image');
    }
  };

  const handleUpdate = async () => {
    if (selectedFile) {
      const formData = {
        image: selectedFile,
      };
      try {
        const result = await updateHomeBanner(imageIndex, formData);
        if (result) {
          fetchBanners(); // Refetch banners after successful update
          setEditModalVisible(false); // Close modal
        }
      } catch (error) {
        toast.error('Failed to update image');
      }
    } else {
      toast.error('Please select an image');
    }
  };

  const handleStatus = async (Id, status) => {
    try {
      const result = await updateHomeBannerStatus(Id, status);
      if (result) {
        fetchBanners(); // Refetch banners after successful update
        setEditModalVisible(false); // Close modal
      }
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    try {
      const result = await deleteHomeBanner(id);
      if (result) {
        fetchBanners();
      }
    } catch (error) {
      toast.error('Failed to delete banner');
    }
  };

  const handleEditClick = (image, index) => {
    setSelectedBanner(image);
    setPreview(image); // Set preview to image URL
    setImageIndex(index);
    toggleEditModal();
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  return (
    <>
 <h2>Home Page Banner</h2>
      <CCardBody>
        <CButton  style={{ backgroundColor: '#d19c00', color: 'white' }}  onClick={toggleModal}>+</CButton>
        <div className="table-responsive">

        <table id="example" class="table table-striped w-100">
        <thead>
            <tr>
              <th>S.No</th>
              <th>Updated At</th>
              <th>Image</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {banners.length > 0 ? (
              banners.map((banner, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{new Date(banner.updatedAt).toLocaleDateString()}</td>
                  <td>
                    <img
                      src={banner.image}
                      alt={`Banner Image`}
                      style={{ width: '50px', height: '50px', textAlign: 'center' }}
                    />
                  </td>
                  <td>
                    <div style={getStatusStyle(banner.status)}>{banner.status}</div>
                  </td>
                  <td>
                    {banner.status === 'approved' ? (
                      <React.Fragment>
                        <CButton onClick={() => handleEditClick(banner.image, banner._id)}>
                          <CIcon icon={cilPencil} />
                        </CButton>
                        <CButton onClick={() => handleDelete(banner._id)}>
                          <CIcon icon={cilTrash} />
                        </CButton>
                      </React.Fragment>
                    ) : (
                      <React.Fragment>
                        <CButton color="success" onClick={() => handleStatus(banner._id, 'approved')}>Approve</CButton>
                        <CButton onClick={() => handleDelete(banner._id)}>
                          <CIcon icon={cilTrash} />
                        </CButton>
                        <CButton  onClick={() => handleEditClick(banner.image, banner._id)}>
                          <CIcon icon={cilPencil} />
                        </CButton>
                      </React.Fragment>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  Record not found
                </td>
              </tr>
            )}
          </tbody>
        </table>
        </div>

      </CCardBody>
      <CModal visible={modalVisible} onClose={() => { setModalVisible(false) }}>
        <CModalHeader onClose={() => { setModalVisible(false) }}>
          <CModalTitle>Upload Image</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <input type="file" accept="image/*" onChange={handleFileChange} />
          {preview && <img src={preview} alt="Preview" style={{ width: '50%', height:'50%',marginTop: '10px' }} />}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => { setModalVisible(false) }}>Cancel</CButton>
          <CButton color="primary" onClick={handleInsert}>Insert</CButton>
        </CModalFooter>
      </CModal>
      <CModal visible={editModalVisible} onClose={() => { setEditModalVisible(false) }}>
        <CModalHeader onClose={() => { setEditModalVisible(false) }}>
          <CModalTitle>Edit Image</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <input type="file" accept="image/*" onChange={handleFileChange} />
          {preview ? (
            <img src={preview} alt="Preview" style={{ width: '50%', marginTop: '10px' ,height:'50%'}} />
          ) : (
            selectedBanner && <img src={selectedBanner} alt="Current" style={{ width: '50%', marginTop: '10px' }} />
          )}
        </CModalBody>
        <CModalFooter>
          <CButton onClick={() => { setEditModalVisible(false) }}>Cancel</CButton>
          <CButton  onClick={handleUpdate}>Update</CButton>
        </CModalFooter>
      </CModal>
</>
  );
};

export default Navs;
