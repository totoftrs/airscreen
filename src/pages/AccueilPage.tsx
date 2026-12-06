import { Link } from 'react-router-dom'
import caraibsImg from '../assets/caraibes.webp'
import styles from './AccueilPage.module.css'

export const AccueilPage = () => {
    return (
        <div className={styles.wrapper}>
            <nav className={styles.navbar}>
                <span className={styles.logo}>AirScreen</span>
                <div className={styles.links}>
                    <a href="mailto:c.guillaume027@gmail.com" className={styles.link}>
                        c.guillaume027@gmail.com
                    </a>
                    <a
                        href="https://www.linkedin.com/in/guillaumec-226/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.link}
                    >
                        LinkedIn
                    </a>
                </div>
            </nav>

            <section className={styles.hero}>
                <img src={caraibsImg} alt="Caraïbes" className={styles.heroImg} />
                <div className={styles.heroOverlay}>
                    <h1 className={styles.heroTitle}>Une expérience repensée pour les longs trajets.</h1>
                    <Link to="/ife" className={styles.heroBtn}>Mon IFE</Link>
                </div>
            </section>

            <section className={styles.about}>
                <h2 className={styles.aboutTitle}>Le projet</h2>
                <p className={styles.aboutText}>
                    Vivez un moment unique. Découvrez les merveilles de votre destination, de la gastronomie en passant par des visites culturelles ou des lieux de détente.
                </p>
                <h2 className={styles.aboutTitle}>À propos</h2>
                <p className={styles.aboutText}>
                    Antillais né à Paris, voilà près de 30 ans que je reviens régulièrement dans les Caraïbes — et toujours ce même constat. Le trajet est long, malgré des films de qualité qui font passer le temps, et à mon arrivée à la commune du Diamant, je rencontre toujours des touristes qui cherchent des activités à faire.
                </p>
                <p className={styles.aboutText}>
                    Et si on profitait du parcours pour explorer la destination ? Connaître son histoire ? Verrons-nous un jour le tour cycliste de la Guadeloupe ou le tour des yoles de la Martinique lors de notre vol ? Tant de questions qui, je l'espère, trouveront réponse un jour.
                </p>

            </section>
        </div>
    )
}
