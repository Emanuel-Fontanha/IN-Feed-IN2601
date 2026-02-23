export interface IPostCard {
    mainName: string,
    profession: string,
    facePicture: string
}

export interface IComment {
    name: string,
    facePic: string,
    commentary?: string,
    id: number,
}

export interface ICommentProps extends IComment {
    handleDelete: (commentID: number) => void
}