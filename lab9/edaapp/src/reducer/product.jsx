import { ADD_PRODUCT, EDIT_PRODUCT, DELETE_PRODUCT, TOGGLE_FAVORITE } from "../actions/actions.jsx";

const initialState = { products: [], nextId: 1 };

export default function productReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_PRODUCT: {
      const product = { ...action.product, id: state.nextId, favorite: false };
      return { products: [...state.products, product], nextId: state.nextId + 1 };
    }

    case EDIT_PRODUCT:
      return {
        ...state,
        products: state.products.map((item) =>
          item.id === action.id ? { ...item, ...action.product } : item
        ),
      };

    case DELETE_PRODUCT:
      return { ...state, products: state.products.filter((item) => item.id !== action.id) };

    case TOGGLE_FAVORITE:
      return {
        ...state,
        products: state.products.map((item) =>
          item.id === action.id ? { ...item, favorite: !item.favorite } : item
        ),
      };

    default:
      return state;
  }
}
