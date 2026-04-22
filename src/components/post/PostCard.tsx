import { formatDistanceToNow } from "date-fns"
import { ja } from "date-fns/locale"
import Link from "next/link"
import Image from "next/image"

import {
    Card,
    CardAction,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

import { PostCardProps } from "@/types/post"

export default function PostCard({ post }: PostCardProps) {
    return (
            <Card className="hover:shadow-lg transition-shadow overflow-hidden">
                <Link href={`/posts/${post.id}`}>
                    {post.topImage && (
                        <div className="relative w-full h-48">
                            <Image
                                src={post.topImage}
                                alt={post.title}
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                className="object-cover" // rounded-t-mdは元々Cardコンポーネントで適用されているため削除
                                priority
                            />
                        </div>
                    )}
                    <CardHeader>
                        <CardTitle className="line-clamp-2">{post.title}</CardTitle>
                        <CardAction>Card Action</CardAction>
                    </CardHeader>
                <CardContent className="text-sm text-gray-600 mb-2 line-clamp-2">
                    <p>
                        {post.content}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>{post.author.name}</span>
                        <time>{
                            formatDistanceToNow(new Date(post.createdAt),{
                            addSuffix: true, // 「〇〇前」や「〇〇後」といった表現を追加
                            locale: ja 
                            })}</time>
                    </div>
                </CardContent>
                </Link>
            </Card>
    )
}
