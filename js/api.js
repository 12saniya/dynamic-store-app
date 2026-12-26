async function fetchProducts() {
  const response = await fetch("https://fakestoreapi.com/products");
  if (!response.ok) {
    throw new Error("Request failed: " + response.status);
  }
  return await response.json();
}
