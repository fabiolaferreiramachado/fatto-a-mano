import folha2 from '../assets/folha2.svg'

const Footer = (props) => {
    const anoAtual = new Date().getFullYear()

    return (
        <footer className="footer">
            <img src={folha2} alt="" className="footer-folha" />
            <h3>Fatto a Mano</h3>
            <p className="footer-subtitulo">Ristorante Italiano</p>

            <ul className="footer-integrantes">
                {props.integrantes.map((integrante, index) => (
                    <li key={index}>{integrante}</li>
                ))}
            </ul>

            <p className="footer-copy">
                © {anoAtual} Fatto a Mano. Todos os direitos reservados.
            </p>
        </footer>
    )
}

export default Footer
