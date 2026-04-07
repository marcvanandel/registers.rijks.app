import cards from './cards.json'
import { SiteCard } from './components/SiteCard'
import './App.css'

export function App() {
  return (
    <div className="page-shell">
      <main className="page-main" id="main">
        <h1 className="page-heading">Registers @ Overheid.nl</h1>
        <section className="card-grid" aria-label="Registers en initiatieven">
          {cards.map((card) => (
            <SiteCard
              key={card.title}
              title={card.title}
              description={card.description}
              url={card.url}
              disabled={card.disabled}
            />
          ))}
        </section>
      </main>

      <footer className="page-footer">
        <nav className="page-footer__links" aria-label="Footer navigatie">
          <a href="https://registers.rijks.app">home</a>
          <a href="https://data.overheid.nl" target="_blank" rel="noopener noreferrer">
            data.overheid.nl
          </a>
          <a href="https://developer.overheid.nl" target="_blank" rel="noopener noreferrer">
            developer.overheid.nl
          </a>
          <a href="https://realisatieibds.nl/page/view/564cc96c-115e-4e81-b5e6-01c99b1814ec/de-ontwikkeling-van-het-federatief-datastelsel" target="_blank" rel="noopener noreferrer">
            federatief datastelsel
          </a>
        </nav>
        <p className="page-footer__copyright">
          &copy; {new Date().getFullYear()} Registers van de Nederlandse overheid — <a href="https://github.com/marcvanandel/registers.rijks.app" target="_blank" rel="noopener noreferrer">Open source initiatief</a>
        </p>
      </footer>
    </div>
  )
}
