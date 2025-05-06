import React, { useState, useEffect } from 'react'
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
  CModalHeader,
  CModalTitle,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import {
  cilMagnifyingGlass,
  cilTrash,
  cilPencil,
  cilPlus,
  cilCheckCircle,
  cilBan,
} from '@coreui/icons'
import '../../../scss/offer.scss'

import { getReviews, updateReview } from '../../../action/review'
import Pagination from '../../pagination/pagination'
const Offers = () => {
  const [modalVisible, setModalVisible] = useState(false)
  const [reviews, setReviews] = useState([])
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [totalPages, setTotalPages] = useState(1)
  const [selectedReview, setSelectedReview] = useState(null)
  const [reply, setReply] = useState('');
  const [totalReview,setTotalReview]=useState(0);
  const [limit,setLimit]=useState(10)

  useEffect(() => {
    fetchReviews()
  }, [page, search, fromDate, toDate,limit])

  const fetchReviews = async () => {
    const query = { page, search, fromDate, toDate,limit }
    const response = await getReviews(query)
    if (response) {
      setReviews(response.result.reviews)
      setTotalPages(response.result.totalPages)
      setTotalReview(response.result.totalReviews)
    }
  }

  const handleReplyClick = (review) => {
    setSelectedReview(review)
    setReply(review.reply || '')
    setModalVisible(true)
  }

  const handleModalClose = () => {
    setSelectedReview(null)
    setModalVisible(false)
  }

  const handleSaveResolution = async () => {
    const result = await updateReview(selectedReview._id, reply)
    if (result) {
      setModalVisible(false)
      setSelectedReview(null)
      fetchReviews()
    }
  }

  const handlePageChange = (newPage) => {
    setPage(newPage)
  }

  const handleReset = () => {
    setSearch('')
    setFromDate('')
    setToDate('')
    setPage(1)
    setTotalReview(10)
    fetchReviews()

  }

  return (
    <div>
              <h2> Review</h2>  

              <div className="d-flex justify-content-between align-items-center flex-wrap p-3 bg-light border rounded">
              <div className="button-group d-flex align-items-center mb-3 mb-md-0">
        <button className="btn btn-outline-primary me-2 mb-2">COPY</button>
        <button className="btn btn-outline-primary me-2 mb-2">CSV</button>
        <button className="btn btn-outline-primary me-2 mb-2">EXCEL</button>
        <button className="btn btn-outline-primary me-2 mb-2">PDF</button>
        <button className="btn btn-outline-primary mb-2">PRINT</button>
      </div>
        <div className='me-3'>
            <CInputGroup>

              <CFormInput
                type="date"
                name="fromDate"
               
               
              />
            </CInputGroup>
          </div>
          <div className='me-3'>
            <CInputGroup>

              <CFormInput
                type="date"
                name="toDate"
              
              />
            </CInputGroup>
          </div>
          <div className='me-3'
          >
            <CInputGroup>

              <CFormInput
                type="text"
                placeholder="Search"
               
            
              />
            </CInputGroup>
          </div>







        <div className='me-3'>
            
           <CButton color="secondary" className="reset-button" onClick={handleReset} >
            Reset
          </CButton>
                
        </div>
      </div>
      <div className="table-responsive">
      <table id="example" class="table table-striped w-100">
          <CTableHead
            color="dark"
            style={{ position: 'sticky', backgroundColor: 'black', color: 'white', border: 'none' }}
          >
            <CTableRow>
              <CTableHeaderCell scope="col">S.No</CTableHeaderCell>
              <CTableHeaderCell scope="col">Product</CTableHeaderCell>
              <CTableHeaderCell scope="col">Reviewer</CTableHeaderCell>
              <CTableHeaderCell scope="col">Review</CTableHeaderCell>
              <CTableHeaderCell scope="col">Date</CTableHeaderCell>
              <CTableHeaderCell scope="col">Action</CTableHeaderCell>
            </CTableRow>
          </CTableHead>
          <CTableBody>
            {reviews.map((item, index) => (
              <CTableRow key={item._id}>
                <CTableDataCell>{(page - 1) * 10 + index + 1}</CTableDataCell>
                <CTableDataCell>
                  <div
                    className="product-info"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      font: '20px',
                      fontWeight: 'bold',
                    }}
                  >
                    <img
                      src={item.productInfo.productImage}
                      alt={item.productInfo.product_name}
                      style={{ width: '50px', height: '50px', marginRight: '10px' }}
                    />
                    <div>{item.productInfo.product_name}</div>
                  </div>
                </CTableDataCell>
                <CTableDataCell>
                  <div className="reviewer-info" style={{ display: 'flex', alignItems: 'center' }}>
                    {item.customerInfo.avatarUrl ? (
                      <img
                        src={item.customerInfo.avatarUrl}
                        alt={item.customerInfo.name}
                        style={{
                          width: '30px',
                          height: '30px',
                          borderRadius: '50%',
                          marginRight: '10px',
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          backgroundColor: '#d8c3e3',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginRight: '10px',
                          textTransform: 'uppercase',
                          fontSize: '14px',
                        }}
                      >
                        {item.customerInfo.name.charAt(0)}
                      </div>
                    )}
                    <div>
                      {item.customerInfo.name}
                      <br />
                      {item.customerInfo.email}
                    </div>
                  </div>
                </CTableDataCell>
                <CTableDataCell>
                  <div className="review-content" style={{ whiteSpace: 'pre-wrap' }}>
                    <div>
                      {[...Array(item.rating)].map((star, i) => (
                        <span
                          key={i}
                          style={{
                            color: '#e6c02c',
                            height: '30px',
                            width: '30px',
                            fontSize: '30px',
                          }}
                        >
                          &#9733;
                        </span>
                      ))}
                    </div>
                    <div>{item.review}</div>
                    {item.reply && (
                      <div
                        className="review-reply"
                        style={{
                          marginTop: '10px',
                          padding: '15px',
                          backgroundColor: '#f1f1f1',
                          borderRadius: '10px',
                          borderLeft: '5px solid #d5a425',
                          boxShadow: '0px 2px 5px rgba(0,0,0,0.1)',
                        }}
                      >
                        <strong style={{ color: '#d5a425' }}>replied by {item.replyName}:</strong>
                        <p style={{ margin: '10px 0 0 0', color: '#333' }}>{item.reply}</p>
                      </div>
                    )}
                  </div>
                </CTableDataCell>
                <CTableDataCell>{new Date(item.createdAt).toLocaleDateString()}</CTableDataCell>
                <CTableDataCell>
                  <CButton color="warning" onClick={() => handleReplyClick(item)}>
                    Reply
                  </CButton>
                </CTableDataCell>
              </CTableRow>
            ))}
          </CTableBody>
        </table>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', }}>
          <div >
            <strong>Showing {(page - 1) * limit + 1} to {Math.min(page * limit, totalReview)} of {totalReview} entries</strong>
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
      <CModal visible={modalVisible} onClose={handleModalClose}>
        <CModalHeader onClose={handleModalClose}>
          <CModalTitle>Reply To Reviewer</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CForm>
            <CFormInput
              type="textarea"
              label="Reply"
              placeholder="Enter your reply here"
              value={reply}
              onChange={(e) => setReply(e.target.value)}
            />
          </CForm>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={handleModalClose}>
            Cancel
          </CButton>
          <CButton
            style={{ backgroundColor: '#d5a425', color: 'white' }}
            onClick={handleSaveResolution}
          >
            Save
          </CButton>
        </CModalFooter>
      </CModal>
    </div>
  )
}

export default Offers
