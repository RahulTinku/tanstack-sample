import axios from 'axios';

export const fetchProducts = async () => {
    const response = await axios.get('https://dummyjson.com/invalid')
    console.log('API called')
    return response.data.products
}

export const getProductsQueryOptions = () => ({
    queryKey: ['products'],
    queryFn: fetchProducts,
    staleTime: 1000 * 60,
})