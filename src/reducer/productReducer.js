const initialState = {
    ItemList: [],
    TotalItem: 0,
    TotalPage: 1,
  };
  
  const productReducer = (state = initialState, action) => {
    switch (action.type) {
      case 'GET_PRODUCT_LIST':
        return {
          ...state,
          ItemList: action.payload,
        };
      case 'TOTAL_PRODUCT_ITEM':
        return {
          ...state,
          TotalItem: action.payload,
        };
      case 'TOTAL_PRODUCT_PAGE':
        return {
          ...state,
          TotalPage: action.payload,
        };
      default:
        return state;
    }
  };
  
  export default productReducer;
  