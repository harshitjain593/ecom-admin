// PrivateRoute.js

import React from 'react';
import { Route, Navigate } from 'react-router-dom';

const PrivateRoute = ({ element: Element, authorized, redirectTo, ...rest }) => {
  return (
    <Route
      {...rest}
      element={
        authorized ? <Element /> : <Navigate to={redirectTo} replace />
      }
    />
  );
};

export default PrivateRoute;
