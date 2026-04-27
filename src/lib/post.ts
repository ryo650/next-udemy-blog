import { prisma } from '@/lib/prisma'

export async function getPosts(){
    return await prisma.post.findMany({
        where: { published: true},
        include: {
            author: {
                select: {
                    name: true
                }
            }
        },
        orderBy: {
            createdAt: 'desc'
        }
    })
}

export async function getPost(id: string){
    return await prisma.post.findUnique({
        where: { id },
        include: {
            author: {
                select: {
                    name: true
                }
            }
        }
    })
}

export async function searchPosts(search: string){
    // 全角スペースを半角スペースに変換しつつスペースで分割（空文字などを除外)
    const decodedSearch = decodeURIComponent(search)
    const normalizedSearch = decodedSearch.replace(/[s　]+/g,'').trim()
    const searchWoords = normalizedSearch.split(' ').filter(Boolean)

    // 各ワードに対してタイトルまたは内容にそのワードが含まれる条件を作成
    const filters = searchWoords.map( word => ({
        OR : [
            { title: { contains: word }},
            { content: { contains: word}},
        ]
    }))

    return await prisma.post.findMany({
        // すべてのワードがタイトルまたは内容のいずれかに含まれる投稿を検索データベースで検索
        where: {
            AND: filters
        },
        include: {
            author: {
                select: {
                    name: true
                }
            }
        },
        orderBy: {
            createdAt: 'desc'
        }
    })
}
