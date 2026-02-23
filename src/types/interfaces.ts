export interface IPostCard {
    mainName: string,
    profession: string,
    facePicture: string
}

export interface IComment {
    name: string,
    facePic: string,
    commentary?: string,
    commentID: number,
    
    handleDelete?: (commentID: number) => void
}