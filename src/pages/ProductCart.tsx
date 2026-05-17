export default function ProductCart(props){
    return (
        <div key={props.id}>
            <h3>{props.title}</h3>
            <p>{props.thumbnail}</p>
            <p>{props.price}</p>
            <p>{props.category}</p>
        </div>
    )
}