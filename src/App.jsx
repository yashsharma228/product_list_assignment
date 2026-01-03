import React, { useState, useMemo, useEffect } from 'react';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import './App.css';

// Mock Data Generator
const generateMockData = () => {
  const categories = ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Toys'];
  const products = [];
  for (let i = 1; i <= 50; i++) {
    products.push({
      id: i,
      name: `Product ${i}`,
      price: Math.floor(Math.random() * 1000) + 10,
      category: categories[Math.floor(Math.random() * categories.length)],
      stock: Math.floor(Math.random() * 100),
      description: `This is a description for Product ${i}. It is a very good product.`
    });
  }
  return products;
};

function App() {
  const [products, setProducts] = useState(() => {
    return generateMockData();
  });
  
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'grid'
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  const itemsPerPage = 10;

  // Search Debounce
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
      setCurrentPage(1); // Reset to first page on search
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Filter and Pagination Logic
  const filteredProducts = useMemo(() => {
    return products.filter(p => 
      p.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
    );
  }, [products, debouncedSearchTerm]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  
  const currentProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage]);

  // Handlers
  const handleAddProduct = (newProduct) => {
    const product = {
      ...newProduct,
      id: Math.max(0, ...products.map(p => p.id)) + 1
    };
    setProducts([product, ...products]);
    setIsFormOpen(false);
  };

  const handleUpdateProduct = (updatedProduct) => {
    setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    setEditingProduct(null);
    setIsFormOpen(false);
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingProduct(null);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Product Management</h1>
        <div className="controls">
          <input 
            type="text" 
            className="search-input"
            placeholder="Search products..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="view-toggle">
            <button 
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              List
            </button>
            <button 
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              Grid
            </button>
          </div>
          <button onClick={() => setIsFormOpen(true)} className="add-btn">
            + Add Product
          </button>
        </div>
      </div>

      <ProductList 
        products={currentProducts} 
        viewMode={viewMode} 
        onEdit={handleEditClick} 
      />

      {totalPages > 1 && (
        <div className="pagination">
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(p => p - 1)}
          >
            Prev
          </button>
          <span>Page {currentPage} of {totalPages}</span>
          <button 
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(p => p + 1)}
          >
            Next
          </button>
        </div>
      )}

      {isFormOpen && (
        <ProductForm 
          onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct}
          onCancel={handleCloseForm}
          initialData={editingProduct}
        />
      )}
    </div>
  );
}

export default App;
