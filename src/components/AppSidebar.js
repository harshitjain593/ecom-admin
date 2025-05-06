import React from 'react'
import { useSelector, useDispatch } from 'react-redux'

import {
  CCloseButton,
  CSidebar,
  CSidebarBrand,
  CSidebarFooter,
  CSidebarHeader,
  CSidebarToggler,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'

import { AppSidebarNav } from './AppSidebarNav'

import logo from 'src/assets/brand/shinedecoration-logo.png'
import { sygnet } from 'src/assets/brand/sygnet'

// sidebar nav config
import navigation,{filterNav} from '../_nav'

const AppSidebar = () => {
  const dispatch = useDispatch()
  const unfoldable = useSelector((state) => state.sidebarUnfoldable)
  const sidebarShow = useSelector((state) => state.sidebarShow)
  const role = JSON.parse(localStorage.getItem('role'))
  const user = JSON.parse(localStorage.getItem('user'))

  console.log(role,"role")
  const userModules = role ? role.modules : []
  console.log(userModules,"module")
  // Filter the navigation items based on the user's modules
  const filteredNavItems = filterNav(navigation, userModules,user.role)
  console.log(filteredNavItems,"itme")

  return (
    <CSidebar
      className=""
      colorScheme="light"
      position="fixed"
      unfoldable={unfoldable}
      visible={sidebarShow}
      onVisibleChange={(visible) => {
        dispatch({ type: 'set', sidebarShow: visible })
      }}
    >
     <CSidebarHeader className=""  style={{ backgroundColor: '#302c2c' ,  borderBottom: 'black'}} >
        <CSidebarBrand to="">
          <img src={logo} alt="Logo" className="sidebar-brand-full" height={40} width={130} />
          <CIcon customClassName="sidebar-brand-narrow" icon={sygnet} height={32} />
        </CSidebarBrand>
        <CCloseButton
          className="d-lg-none"
          dark
          onClick={() => dispatch({ type: 'set', sidebarShow: false })}
        />
      </CSidebarHeader>
      <AppSidebarNav items={filteredNavItems} />
      {/* <CSidebarFooter className="border-top d-none d-lg-flex">
        <CSidebarToggler
          onClick={() => dispatch({ type: 'set', sidebarUnfoldable: !unfoldable })}
        />
      </CSidebarFooter> */}
    </CSidebar>

  )
}

export default React.memo(AppSidebar)