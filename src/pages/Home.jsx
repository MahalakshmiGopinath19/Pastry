import React, { useState, useEffect } from "react";
import "../App.css";

// Static array outside the component
const specials = [
  "Chocolate Mousse 🍫",
  "Strawberry Tart 🍓",
  "Blueberry Muffin 🫐",
  "Choco Truffle 🍮",
  "Red Velvet Cake ❤️"
];

const Home = () => {
  const [special, setSpecial] = useState("");

  // Runs once when component mounts (componentDidMount)
  useEffect(() => {
    const randomSpecial = specials[Math.floor(Math.random() * specials.length)];
    setSpecial(randomSpecial);

    console.log("Home component mounted");

    // Cleanup function simulating componentWillUnmount
    return () => {
      console.log("Home component unmounted");
    };
  }, []); // empty array ensures it runs only once

  // Runs whenever `special` updates (componentDidUpdate simulation)
  useEffect(() => {
    if (special) {
      console.log(`Today's special updated to:${special}`);
    }
  }, [special]);

  return (
    <div className="home">
      <section className="hero">
        <div className="Bakery-Girl">
          <img src="/Images/bakery-girl.jpg" alt="Pastry Girl" />
          <p><strong>“Bakes & Bliss”</strong></p>
        </div>

        <div className="hero-content">
          <h2>❝ Delicious Homemade Pastries 🧁🍩🍪 ❞</h2>
          <p><i>Made with love & the finest ingredients</i></p>
          <p><strong>Today's Special: {special}</strong></p><br></br>
          <a href="/menu" className="btn">View Menu</a>
        </div>
      </section>

      <section className="bestsellers">
        <h3>Our Bestsellers</h3>
        <div className="card-container">
          <div className="card">
            <img src="/Images/Chocolate_Cupcake.png" alt="Cupcake" />
            <h4>Chocolate Cupcake</h4>
            <p><strong>Rich, moist and topped with creamy frosting.</strong></p>
          </div>
          <div className="card">
            <img src="/Images/Donuts_with_chocolate_glaze.jpg" alt="Donuts" />
            <h4>Chocolate Glazed Donuts</h4>
            <p><strong>Soft donuts coated with a Chocolate glaze.</strong></p>
          </div>
          <div className="card">
            <img src="/Images/Strawberry_Tart.jpg" alt="Tart" />
            <h4>Strawberry Tart</h4>
            <p><strong>Crispy tart filled with sweet strawberry cream.</strong></p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
