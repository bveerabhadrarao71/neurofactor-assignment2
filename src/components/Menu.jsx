import React from 'react'
import MenuCard from './MenuCard'

const menuItems = [
  { name: 'Espresso', desc: 'Strong and bold Italian espresso.', price: 99 },
  { name: 'Cappuccino', desc: 'Creamy espresso with steamed milk foam.', price: 149 },
  { name: 'Tiramisu', desc: 'Classic Italian dessert layered with mascarpone.', price: 199 },
  { name: 'Pasta Alfredo', desc: 'Rich creamy pasta with parmesan and garlic.', price: 249 }
]

export default function Menu() {
  return (
    <section id="menu" className="menu-section container">
      <h2 className="section-title">Our Favorites</h2>
      <div className="menu-grid">
        {menuItems.map((item, i) => (
          <MenuCard key={i} item={item} delay={i * 150} />
        ))}
      </div>
    </section>
  )
}