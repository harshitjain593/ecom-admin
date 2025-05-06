import React from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CAvatar,
  CBadge,
  CDropdown,
  CDropdownDivider,
  CDropdownHeader,
  CDropdownItem,
  CDropdownMenu,
  CDropdownToggle,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import {
  cilBell,
  cilCreditCard,
  cilCommentSquare,
  cilEnvelopeOpen,
  cilFile,
  cilLockLocked,
  cilSettings,
  cilTask,
  cilUser,
  cilArrowCircleRight,
  cilArrowCircleLeft,
  cilArrowLeft,
  cilArrowThickFromLeft,
} from '@coreui/icons'

import avatar8 from './../../assets/images/avatars/8.jpg'

const AppHeaderDropdown = () => {
  const navigate=useNavigate()
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login')
    window.location.reload(); 
  };
  return (
    <CDropdown variant="nav-item">
      {/* <CDropdownToggle placement="center" className="py-0 pe-0" caret={false}>
        <CAvatar src={avatar8} size="md" />
      </CDropdownToggle> */}
      <CDropdownToggle placement="center" className="py-0 pe-0" caret={false}>
  <div style={{ display: 'flex', alignItems: 'center' }}>
    <h5 style={{ color: 'black', margin: '0 2px',fontSize:'600', fontFamily:'sans-serif', 



     }}>Shine Admin</h5>
    <CAvatar src={avatar8} size="md" />
  </div>
</CDropdownToggle>

      <CDropdownMenu className="pt-0" placement="bottom-end">
        <CDropdownHeader className="bg-body-secondary fw-semibold mb-2">Account</CDropdownHeader> 
        {/* <CDropdownItem href="#">
          <CIcon icon={cilUser} className="me-2" />
          Profile
        </CDropdownItem>  */}
        {/* <CDropdownItem href="#">
          <CIcon icon={cilSettings} className="me-2" />
          Settings
        </CDropdownItem> */}
        {/* <CDropdownItem href="#">
          <CIcon icon={cilCreditCard} className="me-2" />
          Payments
          <CBadge color="secondary" className="ms-2">
            42
          </CBadge>
        </CDropdownItem> */}
         <CDropdownItem onClick={handleLogout}>
          <CIcon icon={cilArrowThickFromLeft} className="me-2" />
          Logout
        </CDropdownItem>

      </CDropdownMenu>
    </CDropdown>
  )
}

export default AppHeaderDropdown
File: AppHeaderDropdown.js

