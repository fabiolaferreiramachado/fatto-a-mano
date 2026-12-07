import logo from '../assets/logo.svg'

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <a href="#topo" className="header-logo">
          <img src={logo} alt="Logotipo Fatto a Mano" className="header-logo-img" />
          <span className="header-logo-texto">
            <span className="header-nome">Fatto a Mano</span>
            <span className="header-subtitulo">Ristorante Italiano</span>
          </span>
        </a>

        <nav className="header-nav">
          <a href="#sobre">Nossa história</a>
          <a href="#diferenciais">Diferenciais</a>
          <a href="#cardapio">Cardápio</a>
          <a href="#contato">Reservas</a>
        </nav>
      </div>
    </header>
  )
}

export default Header
