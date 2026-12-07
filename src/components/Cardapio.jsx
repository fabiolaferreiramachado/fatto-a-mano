import { useState, useEffect } from 'react'
import FiltroCardapio from './FiltroCardapio'
import PratoCard from './PratoCard'

const Cardapio = () => {
  // useState: guarda os pratos vindos do JSON, o estado de carregamento,
  // possíveis erros, o texto da busca e a categoria escolhida
  const [pratos, setPratos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [busca, setBusca] = useState('')
  const [categoria, setCategoria] = useState('Todos')

  // useEffect + fetch: carrega o cardápio uma única vez, quando o componente aparece
  useEffect(() => {
    fetch('/cardapio.json')
      .then((resposta) => {
        if (!resposta.ok) throw new Error('Não foi possível carregar o cardápio.')
        return resposta.json()
      })
      .then((dados) => setPratos(dados))
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false))
  }, [])

  // Lista de categorias montada a partir dos próprios dados
  const categorias = ['Todos', ...new Set(pratos.map((prato) => prato.categoria))]

  // filter: aplica a busca por texto e o filtro por categoria
  const pratosFiltrados = pratos.filter((prato) => {
    const texto = busca.toLowerCase()
    const combinaBusca =
      prato.nome.toLowerCase().includes(texto) ||
      prato.descricao.toLowerCase().includes(texto)
    const combinaCategoria = categoria === 'Todos' || prato.categoria === categoria
    return combinaBusca && combinaCategoria
  })

  return (
    <section id="cardapio" className="cardapio">
      <p className="cardapio-eyebrow">Direto da cozinha</p>
      <h2>Nosso Cardápio</h2>

      {carregando && <p className="cardapio-aviso">Carregando o cardápio...</p>}
      {erro && <p className="cardapio-aviso">{erro}</p>}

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
            <p className="cardapio-aviso">Nenhum prato encontrado.</p>
          ) : (
            <ul className="cardapio-lista">
              {/* map: percorre os pratos e cria um card para cada um */}
              {pratosFiltrados.map((prato) => (
                <PratoCard key={prato.id} prato={prato} />
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  )
}

export default Cardapio
