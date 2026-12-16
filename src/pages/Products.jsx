
import React from "react";
import "./Products.css";

const products = [
  {
    name: "Pallet Wrapping Machine",
    image: "/images/pallet.png",
  },
  {
    name: "Box Stretch Wrapping Machine",
    image: "/images/box.jpeg",
  },
  {
    name: "Reel Wrapping Machine",
    image: "/images/reel.jpeg",
  },
  {
    name: "Luggage Wrapping Machine",
    image: "/images/luggage.jpeg",
  },
  {
    name: "Milk Pouch Packing Machine",
    category: "FOOD PACKAGING",
    image: "/images/milk-packing-machine.jpeg",
  },
  {
    name: "Box Stretch Wrapping Machine",
    category: "BOX WRAPPING",
    image: "/images/box-stretch-wrapping.jpeg",
  },
  {
    name: "Automatic Box Stretch Wrapper",
    category: "BOX WRAPPING",
    image: "/images/box-stretch-wrapping-2.jpeg",
  },
  {
    name: "Automatic L-Sealer with Shrink Tunnel",
    category: "SHRINK PACKAGING",
    image: "/images/automatic-l-sealer-shrink-machine.jpeg",
  },
];

function Products() {
  return (
    <div className="products-page">

      {/* PAGE HEADING */}
      <section className="products-heading">
        <p className="products-label">OUR MACHINES</p>

        <h1>Our Products</h1>

        <p className="products-description">
          Explore our range of reliable and efficient wrapping
          machine solutions designed for different industrial
          applications.
        </p>
      </section>

      {/* PRODUCTS */}
      <section className="products-container">
        <div className="products-grid">

          {products.map((product) => (
            <article className="product-card" key={product.name}>

              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.parentElement.classList.add(
                      "image-missing"
                    );
                  }}
                />
              </div>

              <div className="product-info">
                <p className="product-number">
                  {product.category || "INDUSTRIAL MACHINE"}
                </p>

                <h2>{product.name}</h2>

                <span className="product-line"></span>
              </div>

            </article>
          ))}

        </div>
      </section>

    </div>
  );
}

export default Products;
