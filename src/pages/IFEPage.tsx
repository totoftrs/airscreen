import { Link } from 'react-router-dom'
import { BlockedScreen } from '../components/BlockedScreen'
import styles from './IFEPage.module.css'

export const IFEPage = () => {
    return (
        <div className={styles.wrapper}>
            <BlockedScreen message="Pour une meilleure expérience, testez l'IFE sur tablette ou ordinateur." />
            <nav className={styles.navbar}>
                <Link to="/" className={styles.logo}>AirScreen</Link>
            </nav>
            <p className={styles.tagline}>Prenez place, l'IFE est prêt.</p>
        <div className={styles.tablet}>
                <div className={styles.screen}>
                    <iframe
                        src="/accueil"
                        className={styles.iframe}
                        title="AirScreen IFE"
                    />
                </div>
            </div>
        </div>
    )
}
