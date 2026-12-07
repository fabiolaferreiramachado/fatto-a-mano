const FiltroCardapio = ({ busca, setBusca, categorias, categoria, setCategoria }) => {
  return (
    <div className="cardapio-filtro">
      <input
        type="search"
        className="cardapio-busca"
        placeholder="Buscar prato ou ingrediente..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        aria-label="Buscar no cardápio"
      />

      <div className="cardapio-categorias">
        {categorias.map((cat) => (
          <button
            key={cat}
            type="button"
            className={cat === categoria ? 'categoria-btn ativo' : 'categoria-btn'}
            onClick={() => setCategoria(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  )
}

export default FiltroCardapio
