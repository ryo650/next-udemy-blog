'use server'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'

type ActionState = {
    success: boolean,
    errors: Record<string, string[]>
}
// 本来はtrycatchでエラーをキャッチして、失敗した場合はエラーメッセージを返すべきだが、今回は簡略化のために省略する後transactionも省略
export async function deletePost(postId: string)
: Promise<ActionState>{
    await prisma.post.delete({
        where: {id: postId}
    })

    redirect('/dashboard')
}
