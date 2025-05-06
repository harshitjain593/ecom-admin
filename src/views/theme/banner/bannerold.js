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
import CIcon from '@coreui/icons-react';
import { cilTrash, cilPencil } from '@coreui/icons';
import {
  addAboutUsBanner,
  getAboutUsBanner,
  updateAboutUsBanner,
  deleteAboutUsBanner,
} from '../../../action/aboutUsBanner'; // Update this path
import '../../../scss/offer.scss';

const Navs = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [selectedBanner, setSelectedBanner] = useState(null);
  const [banners, setBanners] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();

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
    const result = await getAboutUsBanner();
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

  const handleInsert = async () => {
    if (selectedFile) {
      const formData = {
        image: selectedFile,
      };
      try {
        const result = await dispatch(addAboutUsBanner(formData));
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
    if (selectedFile && selectedBanner) {
      const formData = {
        image: selectedFile,
      };
      try {
        const result = await dispatch(updateAboutUsBanner(selectedBanner._id, formData));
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

  const handleDelete = async (id) => {
    try {
      const result = await deleteAboutUsBanner(id);
      if (result) {
        fetchBanners();
      }
    } catch (error) {
      toast.error('Failed to delete banner');
    }
  };

  const handleEditClick = (banner) => {
    setSelectedBanner(banner);
    setPreview(banner.image);
    toggleEditModal();
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  return (
    <div>
          <h2>AboutUs Banner</h2>
      <CCardBody>
      <CButton className='text-right'
        style={{ backgroundColor: '#d19c00', color: 'white' }} 
        onClick={toggleModal}
      >
        Add
      </CButton>
       {/* <CButton
          color="success"
          onClick={toggleModal}>Add</CButton> */}
      <div className="table-responsive">
      <table id="example" class="table table-striped w-100">
      <thead>
            <tr>
  
              <th>S.No</th>
              <th>Created At</th>
              <th>Image</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {banners.length > 0 ? (
              banners.map((banner, index) => (
                <tr key={banner.id}>
                  <td>{index + 1}</td>
                  <td>{new Date(banner.createdAt).toLocaleDateString()}</td>
                  <td>
                    <img src={banner.image} alt={`Banner ${index + 1}`} style={{ width: '50px', height: '50px' }} />
                  </td>
                  <td>
                    <CButton onClick={() => handleEditClick(banner)}>
                      <CIcon icon={cilPencil} />
                    </CButton>{' '}
                    <CButton onClick={() => handleDelete(banner._id)}>
                      <CIcon icon={cilTrash} />
                    </CButton>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center">
                  Record not found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      

        </div>
      </CCardBody>
      <CModal visible={modalVisible} onClose={toggleModal}>
        <CModalHeader onClose={toggleModal}>
          <CModalTitle>Upload Image</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <input type="file" accept="image/*" onChange={handleFileChange} />
          {preview && <img src={preview} alt="Preview" style={{ width: '100%', marginTop: '10px' }} />}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={toggleModal}>Cancel</CButton>
          <CButton color="primary" onClick={handleInsert}>Insert</CButton>
        </CModalFooter>
      </CModal>
      <CModal visible={editModalVisible} onClose={toggleEditModal}>
        <CModalHeader onClose={toggleEditModal}>
          <CModalTitle>Edit Image</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <input type="file" accept="image/*" onChange={handleFileChange} />
          {preview ? (
            <img src={preview} alt="Preview" style={{ width: '100%', marginTop: '10px' }} />
          ) : (
            selectedBanner && <img src={selectedBanner.image} alt="Current" style={{ width: '100%', marginTop: '10px' }} />
          )}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={toggleEditModal}>Cancel</CButton>
          <CButton color="primary" onClick={handleUpdate}>Update</CButton>
        </CModalFooter>
      </CModal>
    </div>
  );
};

export default Navs;