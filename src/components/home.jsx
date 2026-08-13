import HomeTitle from "./home_title";
import Products_Section from "./products_section";
import "./home.css";
import products from "../data/product";

export default function Home() {
  return (
    <div className="home">
      <HomeTitle 
        name="Abhishek" 
        msg="Enhance your skills with Tech@Paper through structured and effective practice. Stay consistent, stay focused, and move closer to achieving your goals."
      />

      <div className="products-container">
        {products.map((item) => (
          <Products_Section 
            key={item.productId}
            img={item.imageUrl}
            price={item.price}
            description={item.description}
            product_name={item.name}
          />
        ))}
      </div>
    </div>
  );
}