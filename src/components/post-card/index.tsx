import styles from "./styles.module.css"
import Felyppe from "../../assets/felyppe.jpg"
import Mellany from "../../assets/mellany.jpg"
import Jessy from "../../assets/jessy.jpg"
import User from "../../assets/user.jpg"
import Comment from "../comment"
import { useRef, useState, useEffect } from "react"
import type { IComment, IPostCard } from "../../types/interfaces"


export default function PostCard (props: IPostCard) {

    const { mainName, profession, facePicture } = props
    const [comment, setComment] = useState<string>("")
    const [allComments, setAllComments] = useState<IComment[]>([])
    const nextId = useRef(0)


    function createId () {
        const id = nextId.current
        nextId.current += 1
        return id
    }


    function createCommentCard () {
        if (!comment.trim()) {
            alert("Escreva um comentário antes de postar!")
        } else {
            const commentObject: IComment = {
                name: "Convidado",
                facePic: User,
                commentary: comment,
                commentID: createId()
            }
            setAllComments(() => [commentObject, ...allComments])
            setComment("")
        }
    }


    function deleteComment (commentID: number) {
        const remainingComments: IComment[] = allComments.filter(comment => comment.commentID !== commentID)
        setAllComments(remainingComments)
    }


    useEffect(() => {
        if (mainName === "Ricardo Siqueira") {
            setAllComments([
                {
                    name: "Felyppe Nunes",
                    facePic: Felyppe,
                    commentID: createId()
                },
                {
                    name: "Mellany Carter",
                    facePic: Mellany,
                    commentID: createId()
                },
                {
                    name: "Jessy Logan",
                    facePic: Jessy,
                    commentID: createId()
                }
            ])
        }
    }, [mainName])


    return (
        <div className={styles.container}>

            <section className={styles.mainPostCardSection}>
                <section className={styles.personInfo}>

                    <div className={styles.infoDiv}>
                        <img
                            src={facePicture}
                            alt={`Foto de perfil do(a) ${mainName}`}
                            className={styles.personPicture} />
                        <div className={styles.nameProfessionDiv}>
                            <h2 className={styles.name}>{mainName}</h2>
                            <h3 className={styles.profession}>{profession}</h3>
                        </div>
                    </div>

                    <p className={styles.publishedSince}>Publicado há 1h</p>
                </section>

                <p className={styles.textComment}>
                    Lorem ipsum <br/> <br/> dolor sit amet. Ex laboriosam dolorem non tempore earum et voluptatem suscipit ut cupiditate nisi est odit voluptates. Nam magni amet ut ipsam molestiae aut facilis minus et quia reiciendis sed excepturi rerum ex consequatur minima! Ex rerum sunt et incidunt officia et veritatis deserunt. Sit soluta laboriosam et incidunt sequi et eius fugiat est temporibus similique rem illum natus sit unde eveniet. <br/><br/> Non quos omnis ut autem labore nam vero consequatur est porro similique ad adipisci quisquam!
                </p>

                <section className={styles.feedbackSection}>
                    <h4 className={styles.feedbackTitle}>Deixe seu feedback</h4>
                    <textarea
                        placeholder="Escreva um comentário..."
                        className={styles.textareaComment}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}/>
                    <button
                        className={styles.buttonComment}
                        onClick={createCommentCard}>
                        Comentar</button>
                </section>

            </section>

            {/* Espaço em que os comentários entram */}
            <section className={styles.commentSection}>
                {
                    allComments.map((user) => (
                        <Comment
                            key={user.commentID}
                            name={user.name}
                            facePic={user.facePic}
                            commentary={user.commentary}
                            commentID={user.commentID}
                            handleDelete={deleteComment}/>
                    ))
                }
            </section>

        </div>
    )
}