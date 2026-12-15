export const ADD_PRODUCT = "product/add";
export const EDIT_PRODUCT = "product/edit";
export const DELETE_PRODUCT = "product/delete";
export const TOGGLE_FAVORITE = "product/toggleFavorite";
export const ADD_POST = "posts/add";
export const DELETE_POST = "posts/delete";

export function addProduct(product) {
  return { type: ADD_PRODUCT, product };
}

export function editProduct(id, product) {
  return { type: EDIT_PRODUCT, id, product };
}

export function deleteProduct(id) {
  return { type: DELETE_PRODUCT, id };
}

export function toggleFavorite(id) {
  return { type: TOGGLE_FAVORITE, id };
}

export function addPost(section, fields) {
  const id = globalThis.crypto?.randomUUID?.()
    ?? Date.now() + "-" + Math.random().toString(36).slice(2);
  const post = { ...fields, id, date: new Date().toISOString() };
  return { type: ADD_POST, section, post };
}

export function deletePost(section, id) {
  return { type: DELETE_POST, section, id };
}
