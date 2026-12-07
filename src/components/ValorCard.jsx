
const ValorCard = (props) => {
  return (
    <div className="valor-card">
      <img src={props.icone} alt="" className="valor-icone" />
      <h3>{props.titulo}</h3>
      <p>{props.descricao}</p>
    </div>
  )
}

export default ValorCard
