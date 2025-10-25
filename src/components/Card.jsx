import React from 'react'

export default function Card({item, delay=0}){
  return (
    <article className="dish-card" style={{animationDelay:`${delay}ms`}}>
      <div className="thumb" role="img" aria-label={item.name} />
      <div className="card-body">
        <h3 className="dish-title">{item.name}</h3>
        <p className="dish-desc">{item.desc}</p>
        <div className="card-footer">
          <span className="price">€{item.price}</span>
          <button className="btn small">Add</button>
        </div>
      </div>
    </article>
  )
}
