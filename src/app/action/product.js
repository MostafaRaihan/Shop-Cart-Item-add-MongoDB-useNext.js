"use server";
import { revalidatePath, revalidateTag, updateTag } from "next/cache";

export const addProduct = async (formData) => {

	const product = {
		name: formData.get("title"),
		price: Number(formData.get("price")),
		image: formData.get("image"),
	};

	const res = await fetch(`http://localhost:3000/api/products`, {
		method: "POST",
		body: JSON.stringify(product),
		headers: {
			"Content-Type": "application/json",
		},
	});
	// revalidateTag('products');
	// revalidatePath("/");
	updateTag('products');
};

