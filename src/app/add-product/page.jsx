// "use client";

import { addProduct } from "../action/product";
import "./AddProduct.css";
// import { useState } from "react";

const initProduct = {
	title: "",
	price: "",
	image: ""
};


const AddProductPage = () => {
	// const [product, setProduct] = useState(initProduct);

	// const handleChange = (e) => {
	// 	const { name, value } = e.target;
	// 	setProduct((prev) => ({ ...prev, [name]: value }));
	// };

	// const submitHandler = async (e) => {
	// 	e.preventDefault();
	// 	await addProduct(product);
		// await fetch(`http://localhost:3001/products`,{
		// method: "POST",
		// body: JSON.stringify(product),
		// headers: {
		// 	"Content-Type" : "application/json",
		// }
		// });
		// await fetch(`http://localhost:3001/products`);
		// alert(`Product Added your Shop`)
// };

	return (
		<div className="add-product-container">
			<h2>Add Product</h2>
			<form className="add-product-form" action={addProduct}>
				<label>
					<span>Title</span>
					<input type="text" name="title" required />
				</label>

				<label>
					<span>Price</span>
					<input type="number" name="price" required />
				</label>

				<label>
					<span>Image URL</span>
					<input type="text" name="image" required />
				</label>

				<button type="submit">Add Product</button>
			</form>
		</div>
	);
};
export default AddProductPage


