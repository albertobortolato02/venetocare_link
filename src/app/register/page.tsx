'use client'

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { HeartHandshake, Loader2 } from "lucide-react"
import { signup } from "../auth/actions"
import { useState } from "react"

export default function RegisterPage() {
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    async function handleSubmit(formData: FormData) {
        setIsLoading(true)
        setError(null)

        const password = formData.get('password') as string
        const confirmPassword = formData.get('confirm-password') as string

        if (password !== confirmPassword) {
            setError("Le password non coincidono")
            setIsLoading(false)
            return
        }

        const result = await signup(formData)

        if (result?.error) {
            setError(result.error)
            setIsLoading(false)
        }
        // If successful, the server action will redirect
    }

    return (
        <div className="flex min-h-[calc(100vh-4rem)] bg-slate-50">
            {/* Left Side - Image & Welcome */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900 text-white overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="/images/caregiver-4.png"
                        alt="Happy family"
                        className="w-full h-full object-cover opacity-60"
                    />
                </div>
                <div className="relative z-10 p-12 flex flex-col justify-between h-full">
                    <div className="flex items-center gap-2 text-xl font-bold">
                        <HeartHandshake className="h-8 w-8" />
                        VenetoCare Link
                    </div>
                    <div className="max-w-md">
                        <h2 className="text-4xl font-bold mb-6">
                            La serenità per i tuoi cari inizia qui.
                        </h2>
                        <p className="text-lg opacity-90 mb-8">
                            "Finalmente una piattaforma che si occupa di tutto. Ho trovato una persona fidata per mia madre in meno di 48 ore."
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center font-bold text-lg">
                                M
                            </div>
                            <div>
                                <p className="font-semibold">Marco B.</p>
                                <p className="text-sm opacity-75">Cliente soddisfatto</p>
                            </div>
                        </div>
                    </div>
                    <div className="text-sm opacity-60">
                        © 2024 VenetoCare Link. Tutti i diritti riservati.
                    </div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8 lg:p-12">
                <Card className="w-full max-w-md border-0 shadow-none bg-transparent">
                    <CardHeader className="space-y-1 text-center lg:text-left px-0">
                        <div className="flex justify-center lg:justify-start mb-4 lg:hidden">
                            <HeartHandshake className="h-10 w-10 text-primary" />
                        </div>
                        <CardTitle className="text-3xl font-bold">Crea un account Famiglia</CardTitle>
                        <CardDescription className="text-base">
                            Inizia a gestire il tuo caregiver in modo semplice e sicuro.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="px-0">
                        <form action={handleSubmit} className="grid gap-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="name">Nome</Label>
                                    <Input id="name" name="name" placeholder="Mario" required />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="surname">Cognome</Label>
                                    <Input id="surname" name="surname" placeholder="Rossi" required />
                                </div>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" name="email" type="email" placeholder="nome@esempio.it" required />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="password">Password</Label>
                                <Input id="password" name="password" type="password" required />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="confirm-password">Conferma Password</Label>
                                <Input id="confirm-password" name="confirm-password" type="password" required />
                            </div>

                            {error && (
                                <div className="text-sm text-red-500 font-medium">
                                    {error}
                                </div>
                            )}

                            <Button className="w-full" size="lg" disabled={isLoading}>
                                {isLoading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Registrazione in corso...
                                    </>
                                ) : (
                                    "Registrati"
                                )}
                            </Button>
                        </form>
                    </CardContent>
                    <CardFooter className="flex flex-col px-0">
                        <div className="mt-4 text-center text-sm text-muted-foreground">
                            Hai già un account?{" "}
                            <Link href="/login" className="text-primary hover:underline">
                                Accedi
                            </Link>
                        </div>
                        <div className="mt-2 text-center text-sm text-muted-foreground">
                            Sei un caregiver?{" "}
                            <Link href="/register-caregiver" className="text-primary hover:underline">
                                Registrati qui
                            </Link>
                        </div>
                    </CardFooter>
                </Card>
            </div>
        </div>
    )
}
