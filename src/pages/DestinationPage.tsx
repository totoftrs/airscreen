import { useState } from 'react'
import styles from './DestinationPage.module.css'
import data from '../data/destination.json'

import tombolo from '../assets/destination/tombolo.jpg'
import restaurantSm from '../assets/destination/restaurant-sm.jpg'
import restaurantSc from '../assets/destination/restaurant-sc.jpeg'
import baignore from '../assets/destination/baignore.jpeg'
import distillerie from '../assets/destination/distiellerie.jpeg'
import cupVideo from '../assets/destination/cup.mp4'
import riviereVideo from '../assets/destination/riviere.mp4'
import bellefontaineVideo from '../assets/destination/bellefontaine.mp4'

const assetMap: Record<string, string> = {
    'tombolo.jpg': tombolo,
    'restaurant-sm.jpg': restaurantSm,
    'restaurant-sc.jpeg': restaurantSc,
    'baignore.jpeg': baignore,
    'distiellerie.jpeg': distillerie,
    'cup.mp4': cupVideo,
    'riviere.mp4': riviereVideo,
    'bellefontaine.mp4': bellefontaineVideo,
}

const chips = [
    { label: 'Tous', value: 'all' },
    { label: 'Nautiques', value: 'nautiques' },
    { label: 'Plages', value: 'plages' },
    { label: 'Nature & randonnée', value: 'nature' },
    { label: 'Culture & visites', value: 'culture' },
    { label: 'Excursions & expérience', value: 'excursions' },
    { label: 'Détente & loisirs', value: 'detente' },
]

export const DestinationPage = () => {
    const [active, setActive] = useState('all')

    const filtered = active === 'all' ? data : data.filter(i => i.category === active)

    return (
        <div className={styles.page}>
            <div className={styles.chips}>
                {chips.map(chip => (
                    <button
                        key={chip.value}
                        onClick={() => setActive(chip.value)}
                        className={`${styles.chip} ${active === chip.value ? styles.chipActive : ''}`}
                    >
                        {chip.label}
                    </button>
                ))}
            </div>

            <div className={active === 'all' ? styles.grid : styles.carousel}>
                {filtered.map(item => {
                    const src = assetMap[item.filename]
                    return (
                        <div key={item.id} className={active === 'all' ? styles.card : styles.cardFull}>
                            {item.type === 'image' ? (
                                <img src={src} alt={item.label} className={styles.media} />
                            ) : (
                                <video src={src} className={styles.media} autoPlay muted loop playsInline />
                            )}
                            <span className={styles.label}>{item.label}</span>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
