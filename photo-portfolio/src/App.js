import './App.css';
const albums = [
  { id: 1, title: "Casamento Julho 2024", cover: "/assets/casamento1.jpg" },
  { id: 2, title: "Ensaio Gestante", cover: "/assets/gestante1.jpg" },
  { id: 3, title: "Newborn Abril 2024", cover: "/assets/newborn1.jpg" },
  { id: 4, title: "Aniversário Infantil", cover: "/assets/aniversario1.jpg" },
];

function App() {
  return (
    <div className="App">
      <header className="header-background">
        {/* Camada da imagem de fundo */}
        <div className="header-overlay"></div>

        {/* Conteúdo central */}
        <div className="header-content">
          <div className="App-logo">
            <img src="logo.jpg" alt="Logo" />
          </div>
          <h1 className="header-text-style">LANEFOTOGRAFIAS</h1>
        </div>
      </header>

    {/* Grid de álbuns */}
      <main className="albums-grid">
        {albums.map((album) => (
          <div key={album.id} className="album-card">
            <img src={album.cover} alt={album.title} />
            <p>{album.title}</p>
          </div>
        ))}
      </main>

    </div>
  );
}
export default App;
