const movies = [
  { title: "Extraction", desc: "Action thriller.", img: "https://i.ibb.co/5BzYJqH/extraction.jpg" },
  { title: "Bird Box", desc: "Mystery survival movie.", img: "https://i.ibb.co/2gFvC42/birdbox.jpg" },
  { title: "RRR", desc: "Indian blockbuster action.", img: "https://i.ibb.co/6tkG9Zd/rrr.jpg" },
  { title: "KGF", desc: "Action drama film.", img: "https://i.ibb.co/PwBdV0P/kgf.jpg" },
];

const movieList = document.getElementById("movieList");

movies.forEach(movie => {
  movieList.innerHTML += `
    <div class="movie" onclick="openModal('${movie.title}', '${movie.desc}')">
      <img src="${movie.img}" alt="${movie.title}">
      <p>${movie.title}</p>
    </div>
  `;
});

function openModal(title, desc) {
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalDesc").innerText = desc;
  document.getElementById("movieModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("movieModal").style.display = "none";
}

function playRandom() {
  const random = movies[Math.floor(Math.random() * movies.length)];
  alert("Playing: " + random.title);
}

document.getElementById("searchInput").addEventListener("input", (e) => {
  const search = e.target.value.toLowerCase();
  movieList.innerHTML = "";
  movies
    .filter(m => m.title.toLowerCase().includes(search))
    .forEach(movie => {
      movieList.innerHTML += `
        <div class="movie" onclick="openModal('${movie.title}', '${movie.desc}')">
          <img src="${movie.img}" alt="${movie.title}">
          <p>${movie.title}</p>
        </div>
      `;
    });
});
