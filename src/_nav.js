import React from 'react'
import { CNavGroup, CNavGroupItems, CNavItem } from '@coreui/react'
import '../src/scss/nav.scss'




const _nav = [
  {
    component: CNavItem,
    name: 'Dashboard ',
    to: '/icons/dashboard',
    icon: <i class="fa-brands fa-dashcube" style={{ color: '#d19c00', marginRight: '30px' }}></i>,
    style: { color: '#d5a425' }
  },
  
  {

    component: CNavItem,
    name: 'User Details',
    to: '/theme/profile',
    icon: <i className="fa-solid fa-user" style={{ color: '#d19c00', marginRight: '30px' }}></i>,
    style: { color: '#d5a425' }
  },
  // {
  //   component: CNavItem,
  //   name: 'Subscribe',
  //   to: '/forms/form-control',
  //   icon: <i className="fa-brands fa-square-youtube" style={{ marginRight: '30px' }}></i>,
  // },
  // {
  //   component: CNavItem,
  //   name: 'Banner',
  //   to: '/theme/typography',
  //   icon: <i className="fa-solid fa-camera" style={{ marginRight: '30px' }}></i>,
  // },
  // {
  //   component: CNavItem,
  //   name: <span style={{ color: '#d5a425' }}>Banner</span>,
  //   to :'/base/popovers',

  //   icon: <i className="fa-regular fa-image" style={{ color: '#d19c00', marginRight: '30px' }}></i>,
   
  // },
  {
    component: CNavGroup,
    name: <span style={{ color: '#d5a425' }}>Banner</span>,


    icon: <i className="fa-regular fa-image" style={{ color: '#d19c00', marginRight: '30px' }}></i>,
   
  

  className: 'banner-group',
  items: [
    {
      component: CNavGroupItems,
      name: 'About us',
      to: '/theme/typography',
      icon: <i className="fa-solid fa-circle-info" style={{ color: '#d19c00', marginRight: '20px' }}></i>,
      style: { color: '#d5a425' }
    },
    {
      component: CNavGroupItems,
      name: 'Home Page',
      to: '/base/collapses',
      icon: <i class="fa-solid fa-house" style={{ color: '#d19c00', marginRight: '20px' }}></i>,
      style: { color: '#d5a425' }
    },
    {
      component: CNavGroupItems,
      name: 'Login',
      to: '/base/navs',
      icon: <i class="fa-solid fa-right-to-bracket" style={{ color: '#d19c00', marginRight: '20px' }}></i>,
      style: { color: '#d5a425' }
    },
    {
      component: CNavGroupItems,
      name: 'SignUp',
      to: '/forms/checks-radios',
      icon: <i class="fa-solid fa-user-plus" style={{ color: '#d19c00', marginRight: '20px' }}></i>,
      style: { color: '#d5a425' }
    },
    {
      component: CNavGroupItems,
      name: 'Change Password',
      to: '/forms/layout',
      icon: <i class="fa-solid fa-lock" style={{ color: '#d19c00', marginRight: '20px' }}></i>,
      style: { color: '#d5a425' }
    },
    {
      component: CNavGroupItems,
      name: 'Forgot Password',
      to: '/forms/input-group',
      icon: <i class="fa-solid fa-user-plus" style={{ color: '#d19c00', marginRight: '20px' }}></i>,
      style: { color: '#d5a425' }
    },
  ],

  },




  {
    component: CNavItem,
    name: 'All Products',
    to: '/product-list',
    icon: <i className="fa-solid fa-cart-shopping" style={{ color: '#d19c00', marginRight: '30px' }}></i>,
    style: { color: '#d5a425' }
  },

  {
    component: CNavItem,
    name: 'Products',
    to: '/product',
    icon: <i className="fa-solid fa-cart-shopping" style={{ color: '#d19c00', marginRight: '30px' }}></i>,
    style: { color: '#d5a425' }
  },


  {
    component: CNavItem,
    name: 'Category',
    to: '/forms/range',


    icon: <i class="fa-solid fa-list" style={{ color: '#d19c00', marginRight: '30px' }}></i>,
    style: { color: '#d5a425' }
  },
  {
    component: CNavItem,
    name: 'Sub Category',
    to: '/base/cards',
    icon: <i class="fa-solid fa-arrow-right-to-bracket" style={{ color: '#d19c00', marginRight: '30px' }}></i>,
    style: { color: '#d5a425' }
  },


  // {
  //   component: CNavItem,
  //   name: 'Add Product',
  //   to: 'add-product',

  //   icon: <i className="fa-solid fa-plus" style={{ color: '#d19c00', marginRight: '30px' }}></i>,
  //   style: { color: '#d5a425' }
  // },

  // {
  //   component: CNavItem,
  //   name: 'Offer',
  //   to: '/base/spinners',
  //   icon: <i className="fa-solid fa-tag" style={{  color: '#d19c00', marginRight: '30px' }}></i>,
  //   style: { color: 'white' } 
  // },
  // {
  //   component: CNavItem,
  //   name: 'Offer',
  //   to: '/base/spinners',
  //   icon: <i className="fa-solid fa-tag" style={{ marginRight: '30px' }}></i>,
  // },

  {
    component: CNavItem,
    name: 'Coupon',
    to: '/buttons/button-groups',
    icon: <i class="fa-sharp fa-solid fa-gift" style={{ color: '#d19c00', marginRight: '30px' }}></i>,
    style: { color: '#d5a425' }
  },
  {
    component: CNavItem,
    name: 'Wishlist',
    to: '/base/tooltips',
    icon: <i className="fa-solid fa-heart" style={{ color: '#d19c00', marginRight: '30px' }}></i>,
    style: { color: '#d5a425' }
  },

  {
    component: CNavItem,
    name: 'Inventory',
    to: '/buttons/buttons',
    icon: <i className="fa-solid fa-pen-to-square" style={ { color: '#d19c00',  marginRight: '30px' }}></i>,
    style: { color: '#d5a425' } 
  },
  {
    component: CNavItem,
    name: 'Order',
    to: '/icons/order',
    icon: <i className="fa-solid fa-cart-plus" style={{ color: '#d19c00', marginRight: '30px' }}></i>,

    style: { color: '#d5a425' }
  },
  {
    component: CNavItem,
    name: 'Transaction ',
    to: '/transaction',
    icon: <i class="fa-brands fa-dashcube" style={{ color: '#d19c00', marginRight: '30px' }}></i>,
    style: { color: '#d5a425' }
  },
  // {
  //   component: CNavItem,
  //   name: 'Shipping',
  //   to: '/icons/Shipping',
  //   icon: <i className="fa-solid fa-truck-fast" style={{ color: '#d19c00', marginRight: '30px' }}></i>,
  //   style: { color: 'white' } 
  // },

  // {
  //   component: CNavItem,
  //   name: 'Deliever Order',
  //   to: '/buttons/dropdowns',
  //   icon: <i class="fa-sharp fa-solid fa-truck" style={{  color: '#d19c00', marginRight: '30px' }}></i>,
  //   style: { color: 'white' } 
  // },

  // {
  //   component: CNavItem,
  //   name: 'Order Return ',
  //   to: '/icons/return',
  //   icon: <i class="fa-solid fa-arrows-rotate" style={{  color: '#d19c00', marginRight: '30px' }}></i>,  style: { color: 'white' } 

  // },

  {
    component: CNavItem,
    name: 'Earning ',
    to: '/icons/earning',
    icon: <i class="fa-solid fa-dollar-sign" style={{ color: '#d19c00', marginRight: '30px' }}></i>,
    style: { color: '#d5a425' }
  },

  {
    component: CNavItem,
    name: 'Complaint ',
    to: '/icons/brands',
    icon: <i className="fa-solid fa-user-gear" style={{ color: '#d19c00', marginRight: '30px' }}></i>,
    style: { color: '#d5a425' }
  },


  
  {
    component: CNavItem,
    name: 'Review ',
    to: '/base/spinners',
    icon: <i className="fa-solid fa-pen-to-square" style={{ color: '#d19c00', marginRight: '30px' }}></i>,
    style: { color: '#d5a425' }
  },


  
  {
    component: CNavItem,
    name: 'Manage Roles',
    to:  '/base/tables',
   
    icon: <i className="fa-solid fa-address-book" style={{ color: '#d19c00', marginRight: '30px' }}></i>,
    style: { color: '#d5a425' }
  },
 
  {
    component: CNavItem,
    name: 'Manage Admin',
    to: '/base/carousels',

    icon: <i className="fa-solid fa-users" style={{ color: '#d19c00', marginRight: '30px' }}></i>,
    style: { color: '#d5a425' }
  },










]
export const filterNav = (navItems, allowedModules,role) => {
  console.log(role,"rolefnfn",allowedModules)
  const alwaysVisibleItems = ['Dashboard']; 
  const isSuperAdmin = allowedModules.includes('Super admin');

  if (role=='Super Admin') {
    return navItems;
  }
  return navItems.filter(item => {
    if (item.component === CNavGroup) {
      item.items = filterNav(item.items, allowedModules);
      return item.items.length > 0;
    }
    return alwaysVisibleItems.includes(item.name.trim()) || allowedModules.includes(item.name.trim());
  });
}
export default _nav
