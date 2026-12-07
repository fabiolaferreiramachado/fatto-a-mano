import ValorCard from './ValorCard'
import iconMassas from '../assets/icon-massas.svg'
import iconIngredientes from '../assets/icon-ingredientes.svg'
import iconReceitas from '../assets/icon-receitas.svg'
import iconRefeicao from '../assets/icon-refeicao.svg'

const Diferenciais = () => {
  return (
    <section id="diferenciais" className="diferenciais">
      <div className="diferenciais-grid">
        <ValorCard
          icone={iconMassas}
          titulo="Massas Artesanais"
          descricao="Preparadas diariamente, com ingredientes selecionados e muito cuidado."
        />
        <ValorCard
          icone={iconIngredientes}
          titulo="Ingredientes Frescos"
          descricao="Valorizamos o que há de melhor na natureza, da nossa terra e da Itália."
        />
        <ValorCard
          icone={iconReceitas}
          titulo="Receitas Tradicionais"
          descricao="Preservamos o sabor de gerações, com um toque de modernidade."
        />
        <ValorCard
          icone={iconRefeicao}
          titulo="Mais que uma Refeição"
          descricao="Um convite para viver momentos especiais com quem você gosta."
        />
      </div>
    </section>
  )
}

export default Diferenciais
