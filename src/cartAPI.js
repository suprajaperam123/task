export const fetchCartAPI = async () => {
  const response = await fetch("dummyjson.com/products");
  return response.json();
};

export const updateCartAPI = async (cartData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(cartData);
    }, 500);
  });
};