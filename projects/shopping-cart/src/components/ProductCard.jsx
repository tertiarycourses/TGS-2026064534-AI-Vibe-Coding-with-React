import AddToCartButton from './AddToCartButton'

export default function ProductCard({ product }) {
  return (
    <article className='card product-card'>
      <div className='product-card__image' aria-hidden='true'>
        {product.image}
      </div>
      <span className='badge'>{product.category}</span>
      <h3 className='product-card__name'>{product.name}</h3>
      <p className='product-card__price'>${product.price.toFixed(2)}</p>
      <AddToCartButton product={product} />
    </article>
  )
}
