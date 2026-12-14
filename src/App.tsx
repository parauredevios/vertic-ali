const newStudioUrl = 'https://www.verticalipolestudio.fr/'

function App() {
  return (
    <main className="farewell-page">
      <div className="farewell-glow farewell-glow-one" aria-hidden="true" />
      <div className="farewell-glow farewell-glow-two" aria-hidden="true" />

      <section className="farewell-card" aria-labelledby="farewell-title">
        <img className="farewell-logo" src="/logo.png" alt="Vertic'Ali Pole Studio" />

        <div className="farewell-divider" aria-hidden="true" />

        <p className="farewell-eyebrow">Une nouvelle page s&apos;ouvre</p>
        <h1 id="farewell-title">Vertic&apos;Ali, c&apos;est fini...</h1>
        <p className="farewell-message">
          Mais pour mieux ! Direction ci dessous pour découvrir cette nouvelle page qui se tourne. (Attention enregistre le lien du nouveau site car le site actuel ne sera plus accessible d'ici quelques mois)
        </p>

        <a className="farewell-button" href={newStudioUrl}>
          Découvrir la nouvelle page
          <span aria-hidden="true">→</span>
        </a>

        <p className="farewell-heart" aria-label="Avec amour">♥</p>
      </section>
    </main>
  )
}

export default App
