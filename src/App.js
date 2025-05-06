import React, { Suspense } from 'react';
import { HashRouter, Route, Routes, Navigate } from 'react-router-dom';
import { CSpinner } from '@coreui/react';
import './scss/style.scss';

// Containers
const DefaultLayout = React.lazy(() => import('./layout/DefaultLayout'));

// Pages
const Login = React.lazy(() => import('./views/pages/login/Login'));
const Register = React.lazy(() => import('./views/pages/register/Register'));

const App = () => {
  const token = localStorage.getItem('token');

  return (
    <HashRouter>
      <Suspense
        fallback={
          <div className="pt-3 text-center">
            <CSpinner color="primary" variant="grow" />
          </div>
        }
      >
        <Routes>
          {!token ? (
            <Route path="*" element={<Login />} />
          ) : (
            <>
              <Route path="/*" element={<DefaultLayout />} />
              <Route path="/" element={<Navigate to="/icons/dashboard" replace />} />
            </>
          )}
        </Routes>
      </Suspense>
    </HashRouter>
  );
};

export default App;


// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import _nav, { filterNav } from './_nav'; 

// import NotFound from './views/pages/page404/Page404'; // Import NotFound component
// import Unauthorized from './views/pages/page404/Page404'; // Import Unauthorized component
// import Login from './views/pages/login/Login'; // Import Login component

// const PrivateRoute = ({ element, allowedModules, userModules, role }) => {
//   if (role === 'Super Admin') {
//     return element; // Super Admin bypasses all checks
//   }
//   const hasAccess = allowedModules.some(module => userModules.includes(module));
//   return hasAccess ? element : <Navigate to="/unauthorized" replace />;
// };

// const App = () => {
//   const token = localStorage.getItem('token');
//   const user = JSON.parse(localStorage.getItem('user'));
//   const role = JSON.parse(localStorage.getItem('role'));
//   const userModules = role ? role.modules.map(module => module.name) : [];

//   const filteredNavItems = filterNav(_nav, userModules, user?.role);

//   return (
//     <Router>
//       <Routes>
//         {!token ? (
//           <Route path="*" element={<Login />} />
//         ) : (
//           <>
//             {filteredNavItems.map((navItem, index) => (
//               <Route key={index} path={navItem.to} element={
//                 <PrivateRoute
//                   element={<navItem.component />}
//                   allowedModules={navItem.allowedModules || []}
//                   userModules={userModules}
//                   role={user?.role}
//                 />
//               } />
//             ))}
//             <Route path="/unauthorized" element={<Unauthorized />} />
//             <Route path="*" element={<NotFound />} />
//           </>
//         )}
//       </Routes>
//     </Router>
//   );
// };

// export default App;
