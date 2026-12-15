import { ADD_POST, DELETE_POST } from "../actions/actions.jsx";

const initialState = { inline: [], routed: [] };

export default function postsReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_POST:
      return { ...state, [action.section]: [action.post, ...state[action.section]] };

    case DELETE_POST:
      return {
        ...state,
        [action.section]: state[action.section].filter((post) => post.id !== action.id),
      };

    default:
      return state;
  }
}
