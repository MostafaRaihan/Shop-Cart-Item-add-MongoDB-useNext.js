"use client";
import "./ProductCard.css";

const ProductCard = ({ product, onRemove, onAddToCart }) => {
	return (
		<div className="ingredient">
		<div className="ingredient__image">
			<figure>
			<img src={product.image} alt={product.title} />
			</figure>
		</div>
		<div className="ingredient__title">
			<h3>{product.title}</h3>
		</div>
		<div className="ingredient__content">
			<p className="price">
			<span>${product.price}</span>
			</p>
		</div>
</div>
	);
};

export default ProductCard;
