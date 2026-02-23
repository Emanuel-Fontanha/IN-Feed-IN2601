import styles from "./styles.module.css"
import INJuniorLogo from "../../assets/in-junior-logo.svg"


export default function Header () {
    
    return (
        <>
            <div className={styles.headerDiv}>
                <img
                    src={INJuniorLogo}
                    alt="Logo da IN Júnior"
                    className={styles.inJuniorLogo}/>
                <h1 className={styles.mainTitle}>Feed</h1>
            </div>
        </>
    )
}