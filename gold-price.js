async function fetchGoldPrice() {
  const response = await fetch('https://www.goldapi.io/api/XAU/USD', {
    headers: {
      'x-access-token': 'YOUR_API_KEY'
    }
  });
  const data = await response.json();
  const goldPrice = data.price;
  document.getElementById('gold-price').textContent = `ﬁÌ„  ÿ·«: ${goldPrice} USD`;
}

// œ—Ì«›  ﬁÌ„  ÿ·« œ— «» œ«Ì »«—ê–«—Ì ’›ÕÂ
fetchGoldPrice();
