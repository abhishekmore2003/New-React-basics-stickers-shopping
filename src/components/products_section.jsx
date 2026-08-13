export default function Products_Section({ img, price, description, product_name }) {
    return (
      <div className="product">
        <img className="product-image" src={img} alt={product_name} />
  
        <div className="product-details">
          <h3 className="product-name">{product_name}</h3>
          <p className="product-description">{description}</p>
          <h2 className="product-price">${price}</h2>
        </div>
      </div>
    );
  }