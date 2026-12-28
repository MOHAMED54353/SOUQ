import api from "./api";

const getPage = (page) => api.get("/products", { params: { limit: 100, page } });

export const getAllProducts = async () => {
    const { data: first } = await getPage(1);
    const pages = first.metadata?.numberOfPages ?? 1;
    const rest = await Promise.all(Array.from({ length: pages - 1 }, (_, i) => getPage(i + 2)));

    return [first.data, ...rest.map((response) => response.data.data)].flat();
};

export const getProduct = async (id) => (await api.get(`/products/${id}`)).data.data;