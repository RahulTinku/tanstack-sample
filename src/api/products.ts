import axios from 'axios';

export const fetchProducts = async () => {
    const response = await axios.get('https://dummyjson.com/products')
    console.log('API called')
    return response.data.products
}

export const getProductsQueryOptions = () => ({
    queryKey: ['products'],
    queryFn: fetchProducts,
    staleTime: 10000,
})