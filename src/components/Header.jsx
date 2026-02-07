import '../styles/Header.css'

export function Header({ fillData }) {
  return (
    <header className="header">
      <h1>CV Builder</h1>
      <button className="sample-btn" onClick={fillData}>
        Fill Sample Data
      </button>
    </header>
  );
}