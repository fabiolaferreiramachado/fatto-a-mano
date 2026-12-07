const formatarPreco = (valor) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

const PratoCard = ({ prato }) => {
  return (
    <li className="prato-item">
      <div className="prato-cabecalho">
        <h4>{prato.nome}</h4>
        <span className="prato-preco">{formatarPreco(prato.preco)}</span>
      </div>
      <span className="prato-categoria">{prato.categoria}</span>
      <p>{prato.descricao}</p>
    </li>
  )
}

export default PratoCard
