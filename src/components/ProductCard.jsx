import React from 'react';

const ProductCard = ({ product }) => {
  const handleAddToCart = () => {
    console.log(`Added to cart: ${product.name}`);
  };

  return (
    <div className="col-md-4 col-sm-6 mb-4">
      <div className="card h-100 shadow-sm">
        <img src={product.image} className="card-img-top" alt={product.name} />
        <div className="card-body">
          <h5 className="card-title text-truncate">{product.name}</h5>
          <p className="text-muted mb-1">{product.category}</p>
          <div className="d-flex justify-content-between align-items-center">
            <span className="fw-bold">${product.price}</span>
            <span className="badge bg-warning text-dark">⭐ {product.rating}</span>
          </div>
          <button 
            onClick={handleAddToCart} 
            className="btn btn-primary w-100 mt-3"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;