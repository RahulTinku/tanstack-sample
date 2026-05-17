import {useQuery} from '@tanstack/react-query';
import {getProductsQueryOptions} from '../api/products';
import ProductCart from './ProductCart'

export default function ProductsPage() {
    const {
        data,
        isLoading,
        isFetching,
        error
    } = useQuery(getProductsQueryOptions())

    if(isLoading) return <div> <h1>Loading...</h1></div>
    {isFetching && <p>Refreshing...</p>}
    if(error) return <div><h1>Error: Something went wrong</h1></div>

    return (
        <div>
            <h1>
                Products
            </h1>
            {data.map((p: any) => (
                <ProductCart id={p.id} title={p.title} thumbnail={p.thumbnail} price={p.price} category={p.category}/>
            ))}
        </div>
    )
}