const initialState = {
    categories: [],
    totalPages: 0,
    totalCategory:0
  };
  const categoryReducer = (state = initialState, action) => {
    
    console.log(action,"action")
    switch (action.type) {
      case 'CATEGORY_LIST':
        return {
          ...state,
          categories: action.payload,
        };
      case 'Total_Category':
        return {
          ...state,
          totalPages: action.payload,
        };
        case 'TotalCategory':
          return {
            ...state,
            totalCategory: action.payload,
          };
      
      default:
        return state;
    }
  };
  
  export default categoryReducer;