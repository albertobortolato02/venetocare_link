import Link from "next/link"
import { Button } from "@/components/ui/button"
import { HeartHandshake, User } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { logout } from "@/app/auth/actions"

export async function Navbar() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between">
                <Link href="/" className="flex items-center space-x-2">
                    <HeartHandshake className="h-6 w-6 text-primary" />
                    <span className="text-xl font-bold text-primary">VenetoCare Link</span>
                </Link>
                <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                    <Link href="/#features" className="transition-colors hover:text-primary">Features</Link>
                    <Link href="/#pricing" className="transition-colors hover:text-primary">Pricing</Link>
                    <Link href="/search" className="transition-colors hover:text-primary">Cerca Caregiver</Link>
                </nav>
                <div className="flex items-center space-x-4">
                    {user ? (
                        <>
                            <Button variant="ghost" asChild>
                                <Link href="/dashboard">
                                    <User className="mr-2 h-4 w-4" />
                                    Dashboard
                                </Link>
                            </Button>
                            <form action={logout}>
                                <Button variant="outline" size="sm">Esci</Button>
                            </form>
                        </>
                    ) : (
                        <>
                            <Button variant="ghost" asChild>
                                <Link href="/login">Accedi</Link>
                            </Button>
                            <Button asChild>
                                <Link href="/register">Inizia Ora</Link>
                            </Button>
                        </>
                    )}
                </div>
            </div>
        </header>
    )
}
