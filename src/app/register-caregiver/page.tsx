'use client'

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { HeartHandshake, Loader2 } from "lucide-react"
import { signupCaregiver } from "../auth/actions"
import { useState } from "react"

export default function RegisterCaregiverPage() {
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    async function handleSubmit(formData: FormData) {
        setIsLoading(true)
        setError(null)

        const result = await signupCaregiver(formData)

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
                        src="/images/caregiver-5.png"
                        alt="Caregiver working"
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
                            Il tuo lavoro ha un valore immenso.
                        </h2>
                        <p className="text-lg opacity-90 mb-8">
                            "Da quando uso VenetoCare ho contratti regolari e famiglie che rispettano il mio lavoro. Mai più pagamenti in ritardo."
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center font-bold text-lg">
                                E
                            </div>
                            <div>
                                <p className="font-semibold">Elena R.</p>
                                <p className="text-sm opacity-75">OSS, iscritta da 2 anni</p>
                            </div>
                        </div>
                    </div>
                    <div className="text-sm opacity-60">
                        © 2024 VenetoCare Link. Tutti i diritti riservati.
                    </div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8 lg:p-12 overflow-y-auto">
                <Card className="w-full max-w-xl border-0 shadow-none bg-transparent">
                    <CardHeader className="space-y-1 text-center lg:text-left px-0">
                        <div className="flex justify-center lg:justify-start mb-4 lg:hidden">
                            <HeartHandshake className="h-10 w-10 text-primary" />
                        </div>
                        <CardTitle className="text-3xl font-bold">Diventa un Caregiver</CardTitle>
                        <CardDescription className="text-base">
                            Unisciti alla nostra rete di professionisti verificati e trova lavoro sicuro in tutto il Veneto.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="px-0">
                        <form action={handleSubmit} className="grid gap-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="name">Nome</Label>
                                    <Input id="name" name="name" placeholder="Maria" required />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="surname">Cognome</Label>
                                    <Input id="surname" name="surname" placeholder="Rossi" required />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" name="email" type="email" placeholder="maria@esempio.it" required />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="phone">Telefono</Label>
                                    <Input id="phone" name="phone" type="tel" placeholder="+39 333 1234567" required />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="location">Città</Label>
                                    <Input id="location" name="location" placeholder="Padova" required />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="gender">Sesso</Label>
                                    <select id="gender" name="gender" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" required>
                                        <option value="">Seleziona</option>
                                        <option value="F">Donna</option>
                                        <option value="M">Uomo</option>
                                    </select>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="age">Età</Label>
                                    <Input id="age" name="age" type="number" min="18" max="99" placeholder="35" required />
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="role">Ruolo Principale</Label>
                                <select id="role" name="role" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" required>
                                    <option value="">Seleziona un ruolo</option>
                                    <option value="oss">OSS (Operatore Socio Sanitario)</option>
                                    <option value="badante">Badante Convivente</option>
                                    <option value="infermiere">Infermiera/e</option>
                                    <option value="colf">Colf / Assistente Familiare</option>
                                </select>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="experience">Anni di Esperienza</Label>
                                <Input id="experience" name="experience" type="number" min="0" placeholder="Es. 5" required />
                            </div>

                            <div className="grid gap-2">
                                <Label>Competenze Chiave</Label>
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="flex items-center space-x-2">
                                        <input type="checkbox" id="skill-alzheimer" name="skills" value="alzheimer" className="rounded border-gray-300" />
                                        <label htmlFor="skill-alzheimer" className="text-sm">Gestione Alzheimer</label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <input type="checkbox" id="skill-mobility" name="skills" value="mobility" className="rounded border-gray-300" />
                                        <label htmlFor="skill-mobility" className="text-sm">Mobilitazione</label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <input type="checkbox" id="skill-meds" name="skills" value="meds" className="rounded border-gray-300" />
                                        <label htmlFor="skill-meds" className="text-sm">Somm. Farmaci</label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <input type="checkbox" id="skill-cooking" name="skills" value="cooking" className="rounded border-gray-300" />
                                        <label htmlFor="skill-cooking" className="text-sm">Cucina Italiana</label>
                                    </div>
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="password">Password</Label>
                                <Input id="password" name="password" type="password" required />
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
                                    "Invia Candidatura"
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
                    </CardFooter>
                </Card>
            </div>
        </div>
    )
}
