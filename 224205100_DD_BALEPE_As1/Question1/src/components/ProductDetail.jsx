import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!response.ok) {
          throw new Error('Product not found');
        }
        const data = await response.json();
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleBack = () => {
    navigate(-1);
  };

  if (loading) return <div className="loading">Loading product details...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!product) return <div>Product not found</div>;

  return (
    <div className="product-detail">
      <button className="back-button" onClick={handleBack}>
        ← Back to Products
      </button>
      
      <div className="detail-container">
        <div className="detail-image">
          <img src={product.image} alt={product.title} />
        </div>
        
        <div className="detail-info">
          <h1 className="detail-title">{product.title}</h1>
          <p className="detail-category">{product.category}</p>
          <p className="detail-price">${product.price}</p>
          <p className="detail-rating">
            Rating: {product.rating?.rate} ⭐ ({product.rating?.count} reviews)
          </p>
          
          <div className="detail-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>
          
          <button className="add-to-cart">Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;