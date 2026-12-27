import api from "./api";

const getList = async (url) => (await api.get(url, { params: { limit: 100 } })).data.data;

export const getCategories = () => getList("/categories");
export const getSubcategories = () => getList("/subcategories");