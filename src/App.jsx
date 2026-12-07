
import { useEffect, useState } from 'react'

import Header from './components/Header'
import Historia from './components/Historia'
import Diferenciais from './components/Diferenciais'
import Cardapio from './components/Cardapio'
import Contato from './components/Contato'
import Footer from './components/Footer'

const URL_CARDAPIO =
  'https://fabiolaferreiramachado.github.io/fatto-a-mano-api/cardapio.json'

const App = () => {
  const [pratos, setPratos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    const buscarCardapio = async () => {
      try {
        const resposta = await fetch(URL_CARDAPIO)

        if (!resposta.ok) {
          throw new Error('Não foi possível carregar o cardápio.')
        }

        const dados = await resposta.json()
        setPratos(dados)

      } catch (erro) {
        setErro(erro.message)

      } finally {
        setCarregando(false)
      }
    }

    buscarCardapio()
  }, [])

  return (
    <>
      <Header />

      <main>
        <Historia />
        <Diferenciais />

        <Cardapio
          pratos={pratos}
          carregando={carregando}
          erro={erro}
        />

        <Contato />
      </main>

      <Footer
        integrantes={[
          'Fabiola F Machado',
          'Lorena G Gomes',
          'Luis Eduardo Zimmer'
        ]}
      />
    </>
  )
}

export default App
