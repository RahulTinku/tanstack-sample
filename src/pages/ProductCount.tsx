import {useQuery} from '@tanstack/react-query';
import {getProductsQueryOptions} from '../api/products';

export default function ProductCount(){
    const {data} = useQuery(getProductsQueryOptions())

    return(
        <h2>Product Count: {data?.length}  </h2>
    )
}