import { useState } from 'react'

const Contato = () => {
  const [nome, setNome] = useState('')
  const [enviado, setEnviado] = useState(false)

  const enviarReserva = (event) => {
    event.preventDefault()
    setEnviado(true)
  }

  return (
    <section id="contato" className="contato">
      <div className="contato-info">
        <p className="contato-eyebrow">Venha nos visitar</p>
        <h2>Reserve sua Mesa</h2>
        <p>Rua das Oliveiras, 245 — Centro</p>
        <p>Terça a Domingo, das 18h às 23h30</p>
        <p>(67) 99999-0000</p>
      </div>

      <form className="contato-form" onSubmit={enviarReserva}>
        <label htmlFor="nome">Nome</label>
        <input
          id="nome"
          type="text"
          placeholder="Seu nome"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
        />

        <button type="submit">Confirmar Reserva</button>

        {enviado && (
          <p className="contato-confirmacao">
            Obrigado, {nome || 'convidado'}! Em breve confirmaremos sua reserva.
          </p>
        )}
      </form>
    </section>
  )
}

export default Contato
