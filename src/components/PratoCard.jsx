
const formatarPreco = (valor) =>
    valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });

const PratoCard = ({ prato }) => {

    const urlImagem = prato.imagem.startsWith('http')
        ? prato.imagem
        : `https://fabiolaferreiramachado.github.io/fatto-a-mano-api/imagens/${prato.imagem}`;

    return (
        <article className="prato-item">

            <img
                src={urlImagem}
                alt={prato.nome}
            />

            <div className="conteudo-prato">
                <div className="prato-cabecalho">
                    <h4>{prato.nome}</h4>

                    <span className="prato-preco">
                        {formatarPreco(prato.preco)}
                    </span>
                </div>

                <span className="prato-categoria">
                    {prato.categoria}
                </span>

                <p>{prato.descricao}</p>
            </div>

        </article>
    );
};

export default PratoCard;
