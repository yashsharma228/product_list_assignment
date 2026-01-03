import React from 'react';

const ProductList = ({ products, viewMode, onEdit }) => {
  if (products.length === 0) {
    return <div className="no-results">No products found.</div>;
  }

  if (viewMode === 'grid') {
    return (
      <div className="product-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p><strong>Price:</strong> ${product.price}</p>
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Stock:</strong> {product.stock}</p>
            <p>{product.description}</p>
            <div className="card-actions">
              <button onClick={() => onEdit(product)}>Edit</button>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <table className="product-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
          <th>Category</th>
          <th>Stock</th>
          <th>Description</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {products.map(product => (
          <tr key={product.id}>
            <td>{product.name}</td>
            <td>${product.price}</td>
            <td>{product.category}</td>
            <td>{product.stock}</td>
            <td>{product.description}</td>
            <td>
              <button onClick={() => onEdit(product)}>Edit</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ProductList;
