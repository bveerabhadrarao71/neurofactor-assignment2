import React from 'react'

export default function MenuCard({ item, delay = 0 }) {
  return (
    <div className="menu-card" style={{ animationDelay: `${delay}ms` }}>
      <div className="menu-thumb"></div>
      <div className="menu-info">
        <h3>{item.name}</h3>
        <p>{item.desc}</p>
        <div className="menu-footer">
          <span className="price">₹{item.price}</span>
          <button className="btn small">Order</button>
        </div>
      </div>
    </div>
  )
}