
const casaIlustracao = 'casa-ilustracao.svg'
const folha = 'folha.svg'

const urlCasa = casaIlustracao.startsWith('http')
  ? casaIlustracao
  : `https://fabiolaferreiramachado.github.io/fatto-a-mano-api/imagens/${casaIlustracao}`

const urlFolha = folha.startsWith('http')
  ? folha
  : `https://fabiolaferreiramachado.github.io/fatto-a-mano-api/imagens/${folha}`

const linhaDoTempo = [
  {
    ano: '1960',
    nome: 'Nonna Maria',
    texto: 'Na pequena Bologna, a nonna Maria preparava massas frescas todos os dias para a família. Para ela, cozinhar era um ato de amor.'
  },
  {
    ano: '1985',
    nome: 'Antonio',
    texto: 'O filho de Maria atravessou o oceano com o conhecimento e a paixão da mãe, e começou a compartilhar essas receitas em terras brasileiras.'
  },
  {
    ano: 'Hoje',
    nome: 'Fatto a Mano',
    texto: 'Cada massa, cada molho e cada detalhe continuam sendo preparados à mão, unindo o passado e o presente em um só lugar: à mesa.'
  }
]

const Historia = () => {
  return (
    <section id="sobre" className="historia">
      <div className="historia-conteudo">
        <p className="historia-eyebrow">
          Uma história de família, massa e tradição
        </p>

        <h2>Fatto a Mano não é apenas um restaurante</h2>

        <p className="historia-destaque">
          é o resultado de gerações.
        </p>

        <div className="historia-linha-do-tempo">
          {linhaDoTempo.map((item, index) => (
            <div className="historia-item" key={index}>
              <span className="historia-ano">{item.ano}</span>

              <div>
                <h3>{item.nome}</h3>
                <p>{item.texto}</p>
              </div>
            </div>
          ))}
        </div>

        <img
          src={urlFolha}
          alt=""
          className="historia-folha"
        />

        <p className="historia-assinatura">
          Da Itália para o Brasil, com o mesmo sabor de sempre.
        </p>
      </div>

      <div className="historia-imagem">
        <img
          src={urlCasa}
          alt="Ilustração de uma casa de campo italiana entre ciprestes"
        />
      </div>
    </section>
  )
}

export default Historia
