import styles from "./styles.module.css"
import Profile from "../../assets/profile-pic.jpg"
import PostCard from "../post-card"
import Thais from "../../assets/thais.jpg"
import Ricardo from "../../assets/ricardo.jpg"
import type { IPostCard } from "../../types/interfaces"


export default function MainSection () {

    const postCardsInfo: IPostCard[] = [
        {
            mainName: "Thaís Gomes",
            profession:"Designer",
            facePicture: Thais
        },
        {
            mainName: "Ricardo Siqueira",
            profession:"Dev Back-end",
            facePicture: Ricardo
        }
    ]

    return (

        <div className={styles.mainSection}>

            <section className={styles.profileSection}>

                <img
                    src={Profile}
                    alt="Foto de perfil"
                    className={styles.profilePicture}/>

                <div className={styles.infoDiv}>
                    <h2 className={styles.name}>Emanuel Fontanha</h2>
                    <h3 className={styles.profession}>Dev Front-End</h3>
                </div>
                
            </section>

            <section className={styles.cardsSection}>
                {
                    postCardsInfo.map((person, index) => (
                        <PostCard
                            key={index}
                            mainName= {person.mainName}
                            profession={person.profession}
                            facePicture={person.facePicture}/>
                    ))
                }
            </section>

        </div>
    )
}