document.querySelector('.search-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const query = document.getElementById('searchInput').value.toLowerCase();
  const results = products.filter(p => p.name.toLowerCase().includes(query));
  
  // сохраняем результаты в localStorage
  localStorage.setItem('searchResults', JSON.stringify(results));
  
  // переходим на страницу результатов
  window.location.href = 'search.html';
});
