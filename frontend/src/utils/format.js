export const formatCurrencyJPY = (value) => {
  const amount = Number(value || 0);
  return new Intl.NumberFormat('ja-JP', {
    style: 'currency',
    currency: 'JPY'
  }).format(amount);
};

export const resolveImageUrl = (image) => {
  if (!image) return '';
  if (image.startsWith('http')) return image;
  const apiBaseUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
  return `${apiBaseUrl}${image}`;
};
