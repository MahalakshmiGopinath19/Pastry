import React from "react";
import "../App.css";

const offers = [
  { 
    title: "Flat 20% Off on Chocolate Cakes 🍫", 
    validTill: "30-Oct-2025", 
    img: "/Images/chocolate_cake.jpeg"
  },
  { 
    title: "Buy 2 Cupcakes → Get 10% Off 🧁", 
    validTill: "25-Oct-2025", 
    img: "/Images/Chocolate_Cupcake.png" 
  },
  { 
    title: "Special Strawberry Tart Combo 🍓", 
    validTill: "05-Nov-2025", 
    img: "/Images/Strawberry_Tart.jpg" 
  },
  { 
    title: "Muffin Lovers Special 🫐", 
    validTill: "15-Nov-2025", 
    img: "/Images/Blueberry_Muffin.jpg" 
  },
  { 
    title: "Red Velvet Cake Week ❤️", 
    validTill: "20-Nov-2025", 
    img: "/Images/Red_Velvet_Cake.webp" 
  },
];

const Offer = () => {
  return (
    <section className="offers">
      <h3>Bakery Offers 🎉</h3>
      <div className="offer-list">
        {offers.map((offer, index) => (
          <div key={index} className="offer-card">
            <img src={offer.img} alt={offer.title} />
            <h4>{offer.title}</h4>
            <p><strong>Valid Till:</strong> {offer.validTill}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Offer;
