fetch('words.json')
  .then(res => res.json())
  .then(words => {
    const list = document.getElementById('list');
    words.forEach(w => {
      list.innerHTML += `<div class="card">
        <h3>${w.word}</h3>
        <p>${w.meaning}</p>
        <small>${w.example}</small>
      </div>`;
    });
  });
