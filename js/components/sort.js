export function sortProducts(products, sortValue) {
  const sorted = [...(products || [])];
  const price = (p) => (p.price && typeof p.price.new === 'number' ? p.price.new : 0);
  const rating = (p) => (typeof p.rating === 'number' ? p.rating : 0);

  switch (sortValue) {
    case 'price-min':
      sorted.sort((a, b) => price(a) - price(b));
      break;
    case 'price-max':
      sorted.sort((a, b) => price(b) - price(a));
      break;
    case 'rating-max':
      sorted.sort((a, b) => rating(b) - rating(a));
      break;
    default:
      sorted.sort((a, b) => a.id - b.id);
  }
  return sorted;
}
