import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';
import bcryptjs from 'bcryptjs';
import { prisma } from '@/lib/prisma';

async function getUser(email: string) { // ユーザー取得関数
    return await prisma.user.findUnique({
        where: { email: email}
    })}

export const { auth, signIn, signOut, handlers } = NextAuth({
    ...authConfig,
    providers: [Credentials({
        async authorize(credentials) {
            const parsedCredentials = z
                .object({ email: z.string().email(), password: z.string().min(8) })
                .safeParse(credentials);

                if (parsedCredentials.success) {
                    const {email, password} = parsedCredentials.data;
                    const user = await getUser(email);// ユーザー取得
                    if (!user) return null; // ユーザーが存在しない場合はnullを返す
                    const passwordsMatch = await bcryptjs.compare(password, user.password);// パスワードの照合
                    if (passwordsMatch) return user; // パスワードが一致する場合はユーザーを返す
                }
                return null; // 認証失敗の場合はnullを返す
        },
    }),
    ],
    // セッションにユーザーIDを含めるためのコールバック
    callbacks: {
        async session({ session, token}) {
            if (session.user) {
                session.user.id = (token.id || token.sub || '') as string;
                session.user.name = token.name ?? '';
                session.user.email = token.email ?? '';
            }
            return session;
        }
    }
});
