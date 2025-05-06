import { element } from 'prop-types'
import React from 'react'
const Profile = React.lazy(() => import('./views/theme/profile/Profile'))
const Typography = React.lazy(() => import('./views/theme/banner/bannerold'))
const Cards = React.lazy(() => import('./views/base/subCategory/subCategory'))
const Carousels = React.lazy(() => import('./views/base/manageadmin/ManageAdmin'))
const Collapses = React.lazy(() => import('./views/base/homepage/HomePage'))
const ListGroups = React.lazy(() => import('./views/base/wishlist/Wishlist'))
const Navs = React.lazy(() => import('./views/base/loginbanner/LoginBanner'))
 
const Placeholders = React.lazy(() => import('./views/base/placeholders/Placeholders'))
const Popovers = React.lazy(() => import('./views/base/bannerupdated/Bannerupdated'))
// const Progress = React.lazy(() => import('./views/base/progress/Progress'))
const Spinners = React.lazy(() => import('./views/base/productreview/productReview'))
const Tables = React.lazy(() => import('./views/base/manageroles/manageRoles'))
const Tooltips = React.lazy(() => import('./views/base/wishlist/Wishlist'))
const Product = React.lazy(()=>import('./views/product/main'))

// // Buttons
const Buttons = React.lazy(() => import('./views/buttons/inventory/Inventory'))

const ButtonGroups = React.lazy(() => import('./views/buttons/coupan/Coupan'))
const Dropdowns = React.lazy(() => import('./views/buttons/delieveryorder/DeliveryOrder'))

//Forms
const ChecksRadios = React.lazy(() => import('./views/forms/signup/SignUp'))
const FormControl = React.lazy(() => import('./views/forms/subscribe/Subscribe'))
const InputGroup = React.lazy(() => import('./views/forms/forgotpassword/ForgotPassword'))
const Layout = React.lazy(() => import('./views/forms/changepassword/ChangePassword'))
const Range = React.lazy(() => import('./views/forms/category/Category'))
const Select = React.lazy(() => import('./views/forms/select/Select'))
const Validation = React.lazy(() => import('./views/forms/validation/Validation'))


// Icons
const AddProduct = React.lazy(() => import('./views/icons/addNewProduct/AddNewProduct'))
const Shipping = React.lazy(() => import('./views/icons/Shipping/shipping'))
const Dashboard = React.lazy(() => import('./views/icons/dashboard/Dashboard'))
const Brands = React.lazy(() => import('./views/icons/complain/Complain'))
const Order = React.lazy(() => import('./views/icons/Order/Order'))
const Earning = React.lazy(() => import('./views/icons/earning/Earning'))
const Transaction =React.lazy(()=>import('./views/Transaction/Transaction'))

// Notifications
const ProductList = React.lazy(() => import('./views/notifications/ProductList/ProductList'))
const Modals = React.lazy(() => import('./views/notifications/customers/Customers'))
 

const Widgets = React.lazy(() => import('./views/widgets/Widgets'))

const routes = [
  { path: '/', exact: true, name: 'Home' },
  { path: '/theme/profile', name: 'Theme', element: Profile, exact: true },
  { path: '/profile', name: 'Colors', element: Profile },

  {path:'/transaction',name:Transaction,element:Transaction},
  { path: '/theme/typography', name: 'Typography', element: Typography },
  { path: '/base', name: 'Base', element: Cards, exact: true },
  { path: '/base/cards', name: 'Cards', element: Cards },
  { path: '/base/carousels', name: 'Carousel', element: Carousels },
  { path: '/base/collapses', name: 'Collapse', element: Collapses },
  { path: '/base/list-groups', name: 'List Groups', element: ListGroups },
  { path: '/base/navs', name: 'Navs', element: Navs },
  { path: '/base/Placeholder', name: 'Placeholders', element: Placeholders },
  { path: '/base/popovers', name: 'Popovers', element: Popovers },
  // { path: '/base/progress', name: 'Progress', element: Progress },
  { path: '/base/spinners', name: 'Spinners', element: Spinners },
  { path: '/base/tables', name: 'Tables', element: Tables },
  { path: '/base/tooltips', name: 'Tooltips', element: Tooltips },
  // { path: '/buttons', name: 'Buttons', element: Buttons, exact: true },
  { path: '/buttons/buttons', name: 'Buttons', element: Buttons },
  { path: '/buttons/dropdowns', name: 'Dropdowns', element: Dropdowns },
  { path: '/buttons/button-groups', name: 'Button Groups', element: ButtonGroups },
  { path: '/icons/Shipping', name: 'shipping', element: Shipping},
  { path: '/forms', name: 'Forms', element: FormControl, exact: true },
  { path: '/forms/form-control', name: 'Form Control', element: FormControl },
  { path: '/forms/select', name: 'Select', element: Select },
  { path: '/forms/checks-radios', name: 'Checks & Radios', element: ChecksRadios },
  { path: '/forms/range', name: 'Range', element: Range },
  { path: '/forms/input-group', name: 'Input Group', element: InputGroup },
  { path: '/forms/layout', name: 'Layout', element: Layout },
  { path: '/forms/validation', name: 'Validation', element: Validation },
  { path: '/add-product', name: 'Add Product', element: AddProduct },
  { path: '/icons/brands', name: 'Brands', element: Brands },
  { path: '/icons/order', name: 'Order', element: Order },
  { path: '/icons/earning', name: 'Earning', element:  Earning},
  { path: '/icons/dashboard', name: 'Dashboard', element:  Dashboard},
  { path: '/notifications', name: 'Notifications', element: ProductList, exact: true },
  { path: '/product-list', name: 'All Product', element: ProductList },
  { path: '/notifications/modals', name: 'Modals', element: Modals },
   { path: '/widgets', name: 'Widgets', element: Widgets },
   {path:'/product',name:'Product',element:Product}
]

export default routes
