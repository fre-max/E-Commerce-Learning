"use client";

import { Button } from "@/components/ui/button";
import auth from "@/lib/Firebase/Firebase.config";
import { GoogleAuthProvider, signInWithPopup, signOut, User } from "firebase/auth";
import { LogOut, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export function EmailAuthStatusFirebase() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged((currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });
        return () => unsubscribe();
    }, [])

    const handleSignIn = async () => {
        const provider = new GoogleAuthProvider();
        // Note: We do NOT add the Gmail scope here. It will be requested on send.
        try {
            await signInWithPopup(auth, provider);
            toast.success("Connecté avec succès !");
        } catch (error) {
            console.error("Error signing in:", error);
            toast.error("Erreur de connexion");
        }
    };

    const handleSignOut = async () => {
        try {
            await signOut(auth);
            toast.info("Déconnecté");
        } catch (error) {
            console.error("Error signing out:", error);
        }
    };

    if (loading) {
        return (
            <Button disabled className="w-full">
                Chargement...
            </Button>
        );
    }

    if (user) {
        return (
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg border border-green-200">
                    <Mail className="w-5 h-5 text-green-600" />
                    <div className="flex-1">
                        <p className="text-sm font-medium text-green-900">Connecté avec Google</p>
                        <p className="text-xs text-green-700">{user.email}</p>
                    </div>
                </div>
                <Button
                    variant="outline"
                    onClick={handleSignOut}
                    className="w-full"
                >
                    <LogOut className="w-4 h-4 mr-2" />
                    Se déconnecter
                </Button>
            </div>
        );
    }

    return (
        <Button
            onClick={handleSignIn}
            className="w-full bg-white hover:bg-gray-50 text-gray-900 border border-gray-300"
        >
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
            </svg>
            Connecter avec Google
        </Button>
    );
}
