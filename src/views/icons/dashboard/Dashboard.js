import React, { useState, useEffect } from 'react'
import classNames from 'classnames'

import {
  CAvatar,
  CButton,
  CButtonGroup,
  CCard,
  CCardBody,
  CCardFooter,
  CCardHeader,
  CCol,
  CProgress,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import {
  cibCcAmex,
  cibCcApplePay,
  cibCcMastercard,
  cibCcPaypal,
  cibCcStripe,
  cibCcVisa,
  cibGoogle,
  cibFacebook,
  cibLinkedin,
  cifBr,
  cifEs,
  cifFr,
  cifIn,
  cifPl,
  cifUs,
  cibTwitter,
  cilCloudDownload,
  cilPeople,
  cilUser,
  cilUserFemale,
} from '@coreui/icons'

import avatar1 from 'src/assets/images/avatars/1.jpg'
import avatar2 from 'src/assets/images/avatars/2.jpg'
import avatar3 from 'src/assets/images/avatars/3.jpg'
import avatar4 from 'src/assets/images/avatars/4.jpg'
import avatar5 from 'src/assets/images/avatars/5.jpg'
import avatar6 from 'src/assets/images/avatars/6.jpg'

import WidgetsBrand from '../../widgets/WidgetsBrand'
import WidgetsDropdown from '../../widgets/WidgetsDropdown'
import MainChart from './MainChart'
import { dashboard } from '../../../action/dashboard'
import RecentOrders from './recentOrderTable'
import RecentCustomer from './recentCustomer'
import RecentlyAddedProducts from './recentlyAddProduct'
import BestSellingProduct from './bestSellingProduct'
const Dashboard = () => {
  const [data, setData] = useState([])
  console.log(data,"dara")
  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    const response = await dashboard()
    if (response) {
      setData(response.result)
    }
  }


  return (
    <>
      <WidgetsDropdown className="mb-4" dashboard={data} />
      <CCard className="mb-4">
        <CCardBody>
          <CRow>
            <CCol sm={5}>
              <h4 id="traffic" className="card-title mb-0">
                Traffic
              </h4>
              <div className="small text-body-secondary">January - July 2023</div>
            </CCol>
            <CCol sm={7} className="d-none d-md-block">
              <CButton color="primary" className="float-end">
                <CIcon icon={cilCloudDownload} />
              </CButton>
              <CButtonGroup className="float-end me-3">
                {['Day', 'Month', 'Year'].map((value) => (
                  <CButton
                    color="outline-secondary"
                    key={value}
                    className="mx-0"
                    active={value === 'Month'}
                  >
                    {value}
                  </CButton>
                ))}
              </CButtonGroup>
            </CCol>
          </CRow>
          <MainChart graphData={data} />
          <CRow>
            <CCol xs={12} md={12} lg={8}>
              <RecentOrders recentOrders={data.recentOrders} />
            </CCol>
            <CCol xs={12} md={6} lg={4}>
              <RecentCustomer recentCustomer={data} />
            </CCol>
          </CRow>
          <CRow>
          <CCol xs={12} md={6} lg={6}>
              <RecentlyAddedProducts recentAddProduct={data} />
            </CCol>
            <CCol xs={12} md={6} lg={6}>
              <BestSellingProduct bestSellingProducts={data.bestSellingProducts}/>
            </CCol>
          </CRow>
        </CCardBody>
      </CCard>
    </>
  )
}

export default Dashboard
