import Calculator from './components/Calculator'
import { image } from './assets'
import { tips, limitations } from './content'

export default function App() {
  return (
    <>
      <main className="page">
        <section className="hero" aria-labelledby="page-title">
          <div className="hero-inner content-width">
            <img className="logo" src={image('logo.svg')} alt="" width="64" height="64" />
            <div className="hero-grid">
              <div className="hero-copy">
                <h1 id="page-title">Body Mass<br />Index Calculator</h1>
                <p>Better understand your weight in relation to your height with our adult body mass index (BMI) calculator. BMI alone cannot determine your health, but it offers a starting point for understanding your overall well-being.</p>
              </div>
              <Calculator />
            </div>
          </div>
        </section>

        <section className="meaning content-width" aria-labelledby="meaning-title">
          <img className="meaning-photo" src={image('image-man-eating.webp')} alt="A smiling man eating with chopsticks" width="1128" height="1066" />
          <div className="meaning-copy">
            <h2 id="meaning-title">What your BMI result means</h2>
            <p>A BMI range of 18.5 to 24.9 is considered a ‘healthy weight’ for adults. BMI is a screening measure, not a diagnosis, and it cannot describe your health on its own. A varied, nutritious diet, regular physical activity, and enough rest can support overall well-being at any weight. Your healthcare professional can help you interpret your BMI alongside other measures of health.</p>
          </div>
          <img className="curve curve--left" src={image('pattern-curved-line-left.svg')} alt="" />
        </section>

        <section className="tips" aria-label="Healthy habits">
          <div className="tips-grid content-width">
            {tips.map(tip => (
              <article className="tip" key={tip.icon}>
                <img src={image(`icon-${tip.icon}.svg`)} alt="" width="64" height="64" />
                <div>
                  <h2>{tip.title}</h2>
                  <p>{tip.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="limitations content-width" aria-labelledby="limitations-title">
          <div className="limitations-intro">
            <h2 id="limitations-title">Limitations of BMI</h2>
            <p>Although BMI is often a practical indicator of healthy weight, it is not suited for every person. Specific groups should carefully consider their BMI outcomes, and in certain cases, the measurement may not be beneficial to use.</p>
          </div>
          <img className="curve curve--right" src={image('pattern-curved-line-right.svg')} alt="" />
          <div className="limitations-grid">
            {limitations.map(item => (
              <article className={`limitation limitation--${item.icon}`} key={item.icon}>
                <h3><img src={image(`icon-${item.icon}.svg`)} alt="" width="32" height="32" />{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <p>coded by <a href="https://github.com/yehudahason">yehuda hason</a></p>
      </footer>
    </>
  )
}
