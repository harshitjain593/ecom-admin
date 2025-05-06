// reducers/dashboardLightMode.js
 const initialState = {
      sidebarShow: true,
      theme: 'light',
    }
    
    const dashboardLightMode = (state = initialState, { type, ...rest }) => {
      console.log(type,rest,"heloooo")
      switch (type) {
        case 'set':
          return { ...state, ...rest }
        default:
          return state
      }
    }
  
  export default dashboardLightMode;
  