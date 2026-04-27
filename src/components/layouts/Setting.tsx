import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { signOut } from "@/auth"
import { Button } from "@/components/ui/button"
import { Session } from "next-auth"

export default function Setting({ session }: { session: Session }) {

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="font-medium">
                    {session.user?.name}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
                <form action={async () => {
                    'use server'
                    await signOut({ redirectTo: '/login' })
                }}>
                    <DropdownMenuItem asChild className="cursor-pointer">
                        <Button type="submit" className="w-full text-left">
                            ログアウト
                        </Button>
                    </DropdownMenuItem>
                </form>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
