import Header from './components/Header'
import Historia from './components/Historia'
import Diferenciais from './components/Diferenciais'
import Cardapio from './components/Cardapio'
import Contato from './components/Contato'
import Footer from './components/Footer'

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Historia />
        <Diferenciais />
        <Cardapio />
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
