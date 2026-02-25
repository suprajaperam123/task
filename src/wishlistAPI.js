export const fetchWishlistAPI = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([{ id: 1, title: "Wishlist Product" }]);
    }, 500);
  });
};