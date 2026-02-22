import GoogleProvider from "next-auth/providers/google";
import connectDB from "@/db/connectDB";
import User from "@/models/User";

export const authOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_ID,
            clientSecret: process.env.GOOGLE_SECRET
        }),
    ],
    session: {
        strategy: "jwt",
        maxAge: 60 * 60 * 24,
    },

    jwt: {
        maxAge: 60 * 60 * 24,
    },

    callbacks: {
        async signIn({ user, account }) {
            if (account.provider === "google") {
                await connectDB();
                const currentUser = await User.findOne({ email: user.email });

                if (!currentUser) {
                    await User.create({
                        email: user.email,
                        name: user.email.split("@")[0],
                    });
                }
            }
            return true;
        },

        async session({ session }) {
            await connectDB();
            const dbUser = await User.findOne({ email: session.user.email });
            session.user.id = dbUser._id.toString();
            return session;
        }
    }
};
