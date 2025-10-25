import React from 'react'

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <h1 className="hero-title">Experience the Taste of Italy</h1>
          <p className="hero-subtitle">Freshly brewed coffee and handmade pastries served with love.</p>
          <button className="btn primary">Explore Menu</button>
        </div>
        <div className="hero-img" aria-hidden="true"></div>
      </div>
    </section>
  )
}