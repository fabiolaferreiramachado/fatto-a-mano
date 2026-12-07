
import { useState } from 'react'
import FiltroCardapio from './FiltroCardapio'
import PratoCard from './PratoCard'

const Cardapio = ({ pratos, carregando, erro }) => {
  const [busca, setBusca] = useState('')
  const [categoria, setCategoria] = useState('Todos')

  const categorias = [
    'Todos',
    ...new Set(pratos.map((prato) => prato.categoria))
  ]

  const pratosFiltrados = pratos.filter((prato) => {
    const texto = busca.toLowerCase()

    const combinaBusca =
      prato.nome.toLowerCase().includes(texto) ||
      prato.descricao.toLowerCase().includes(texto)

    const combinaCategoria =
      categoria === 'Todos' || prato.categoria === categoria

    return combinaBusca && combinaCategoria
  })

  return (
    <section id="cardapio" className="cardapio">

      <p className="cardapio-eyebrow">Direto da cozinha</p>
      <h2>Nosso Cardápio</h2>

      {carregando && (
        <p className="cardapio-aviso">
          Carregando o cardápio...
        </p>
      )}

      {erro && (
        <p className="cardapio-aviso">{erro}</p>
      )}

      {!carregando && !erro && (
        <>
          <FiltroCardapio
            busca={busca}
            setBusca={setBusca}
            categorias={categorias}
            categoria={categoria}
            setCategoria={setCategoria}
          />

          {pratosFiltrados.length === 0 ? (
            <p className="cardapio-aviso">
              Nenhum prato encontrado.
            </p>
          ) : (
            <ul className="cardapio-lista">
              {pratosFiltrados.map((prato) => (
                <PratoCard
                  key={prato.id}
                  prato={prato}
                />
              ))}
            </ul>
          )}
        </>
      )}

    </section>
  )
}

export default Cardapio
