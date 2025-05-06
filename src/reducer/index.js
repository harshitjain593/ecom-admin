// reducers/index.js
import { combineReducers } from 'redux';
import dashboardLightMode from './dashboardLightMode';
import authReducer from './userReducer';
import productReducer from './productReducer';
import categoryReducer from './category';

const rootReducer = combineReducers({
  dashboard: dashboardLightMode,
  authReducer:authReducer,
  product:productReducer,
  category:categoryReducer
});

export default rootReducer;
