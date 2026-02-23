import { useState } from "react"
import styles from "./styles.module.css"
import TrashIcon from "../../assets/trash.png"
import LikeFalse from "../../assets/likeFalse.png"
import LikeTrue from "../../assets/likeTrue.png"
import type { IComment } from "../../types/interfaces"


export default function Comment (props: IComment) {
    
    const { name, facePic, commentary, commentID, handleDelete } = props
    const [isLiked, setIsLiked] = useState<boolean>(false)
    const [likeCount, setLikeCount] = useState<number>(0)


    function handleLike () {
        if (isLiked) {
            setLikeCount(likeCount - 1)
        } else {
            setLikeCount(likeCount + 1)
        }
        setIsLiked(!isLiked)
    }


    return (
        <div className={styles.container}>

            <img
                src={facePic}
                alt={`foto de perfil do(a) ${name}`}
                className={styles.picture}/>

            <section className={styles.likeInfoSection}>

                <div className={styles.allInfoDiv}>
                    <div className={styles.nameHourTrashDiv}>
                        <div className={styles.nameHour}>
                            <h2 className={styles.name}>{name}</h2>
                            <p className={styles.hour}>{commentary ? "Agora" : "Cerca de 2h"}</p>
                        </div>

                        <button className={styles.trashButton}
                            onClick={() => handleDelete?.(commentID)}>
                            <img
                                src={TrashIcon}
                                alt="Ícone de lixeira"
                                className={styles.trashIcon}/>
                        </button>
                    </div>

                    <p
                        className={styles.textComment}>
                        {commentary ? commentary : "Est aspernatur quis eos natus dicta et internos."}
                    </p>
                </div>

                <button
                    onClick={() => handleLike()}
                    className={`${styles.likeButton} ${isLiked ? styles.blueLikeButton : ""}`}>
                        <img
                            src={isLiked ? LikeTrue : LikeFalse}
                            alt="Ícone de like"/>
                        Like • {likeCount}
                </button>

            </section>
        </div>
    )
}