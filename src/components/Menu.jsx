// src/components/Menu.jsx
import React from 'react';

// This is a sub-component. We define it right here
// to keep our file count low.
const MenuItem = ({ name, description, price }) => {
  return (
    <div className="menu-item">
      <div className="menu-item-header">
        <h3 className="menu-item-name">{name}</h3>
        <span className="menu-item-price">{price}</span>
      </div>
      <p className="menu-item-description">{description}</p>
    </div>
  );
};

// This is the main Menu component
const Menu = () => {
  return (
    <section className="menu" id="menu">
      <div className="container">
        <h2 className="section-title text-center">Our Menu</h2>
        <div className="menu-grid">
          {/* We re-use our MenuItem component */}
          <MenuItem 
            name="Espresso" 
            // description="Rich and intense, a true Italian classic." 
            price="250/-" 
          />
          <MenuItem 
            name="Cappuccino" 
            //description="Perfectly balanced espresso, steamed milk, and foam." 
            price="300/-" 
          />
          <MenuItem 
            name="Tiramisu" 
            // description="Ladyfingers dipped in coffee, layered with mascarpone." 
            price="350/-" 
          />
          <MenuItem 
            name="Margherita Pizza" 
            // description="Fresh tomatoes, mozzarella, and basil on a crisp crust." 
            price="400/-" 
          />
          <MenuItem
            name="Black Coffee"
            // Description="Pure, Bold and unfiltered-just expertly brewed coffee."
             price="200/-"
          />
          <MenuItem
            name="Caramel Macchiato"
            // Description="Velvety milk and espresso layered with vanilla & Caramel."
            price="370/-"
          />
          <MenuItem
            name="Flat White"
            // Description="Smooth ristretto espresso blended with velvety steamed milk for a creamy, bold finish."
            price="240/-"
          />
          <MenuItem
            name="Cold Brew"
            // Description="Slow-steeped for 20 hours, this chilled coffee is naturally sweet, smooth, and highly refreshing."
            price="280/-"
          />
        </div>
      </div>
    </section>
  );
};

export default Menu;