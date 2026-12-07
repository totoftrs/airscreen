import { useState } from 'react'
import styles from './DestinationPage.module.css'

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
        </div>
    )
}
