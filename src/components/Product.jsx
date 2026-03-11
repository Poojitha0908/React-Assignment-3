import React from "react";

function Product(props){
    let {name,price,brand,description,image}=props.product;

    return(
        <div>
            <p>{name}</p>
            <p>{price}</p>
            <p>{brand}</p>
            <p>{description}</p>
            <img src={image} alt="" />
        </div>
    )
}

export default Product;