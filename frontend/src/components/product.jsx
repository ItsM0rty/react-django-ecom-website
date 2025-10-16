import React from "react";
import { Card } from "react-bootstrap";
import Rating from "./rating";
import { Link } from "react-router-dom";

function Product({ product }) {
  return (
    <Card className="my-3 product-card">
      <Link
        to={`/items/${product.id}`}
        onClick={() => {
          window.scrollTo(0, 0);
        }}
      >
        <Card.Img className="card-img-top" src={product.image} />
      </Link>
      <Card.Body>
        <Link
          to={`/items/${product.id}`}
          className="text-decoration-none"
          onClick={() => {
            window.scrollTo(0, 0);
          }}
        >
          <Card.Title as="div" className="d-flex justify-content-between align-items-start mb-1">
            <strong className="text-truncate" style={{maxWidth:'80%'}}>{product.name}</strong>
            {product.countInStock > 0 && <span className="badge badge-new">New</span>}
          </Card.Title>
        </Link>
        <Card.Text as="div">
          <div className="d-flex align-items-center gap-2 my-2">
            <Rating
              value={product.rating}
              text={`${product.numReviews} reviews`}
              color={"#f8e825"}
            />
          </div>
        </Card.Text>
        <div className="d-flex justify-content-between align-items-center">
          <span className="price">${product.price}</span>
          {product.brandIcon && (
            <img 
              src={product.brandIcon} 
              alt={product.brand} 
              className="brand-icon" 
              style={{ height: '20px', width: '20px', opacity: 0.7 }}
            />
          )}
        </div>
      </Card.Body>
    </Card>
  );
}

export default Product;
