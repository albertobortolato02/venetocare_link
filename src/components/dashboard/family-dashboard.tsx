import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Search, User } from "lucide-react"
import Link from "next/link"

export function FamilyDashboard({ user }: { user: any }) {
    const isPremium = user.user_metadata.subscription_status === 'active'

    return (
        <div className="container py-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Benvenuto, {user.user_metadata.first_name || 'Utente'}</h1>
                    <p className="text-muted-foreground">
                        Gestisci i tuoi caregiver e i contratti da qui.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${isPremium ? 'bg-amber-100 text-amber-700 border border-amber-200' : 'bg-slate-100 text-slate-600 border border-slate-200'}`}>
                        {isPremium ? 'Piano Famiglia Premium' : 'Piano Gratuito'}
                    </span>
                    {!isPremium && (
                        <Button size="sm" asChild>
                            <Link href="/search">Passa a Premium</Link>
                        </Button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* User Info Card */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Il tuo Profilo</CardTitle>
                        <User className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{user.user_metadata.first_name} {user.user_metadata.last_name}</div>
                        <p className="text-xs text-muted-foreground">
                            {user.email}
                        </p>
                        <div className="mt-4">
                            <Button variant="secondary" size="sm" className="w-full">Modifica Profilo</Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Quick Action: Search */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Cerca Caregiver</CardTitle>
                        <Search className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Trova Aiuto</div>
                        <p className="text-xs text-muted-foreground">
                            Sfoglia i profili verificati nella tua zona.
                        </p>
                        <div className="mt-4">
                            <Button size="sm" className="w-full" asChild>
                                <Link href="/search">Vai alla Ricerca</Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Quick Action: Contracts */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Contratti & Buste Paga</CardTitle>
                        <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">0 Attivi</div>
                        <p className="text-xs text-muted-foreground">
                            Nessun contratto attivo al momento.
                        </p>
                        <div className="mt-4">
                            <Button variant="secondary" size="sm" className="w-full">Gestisci Documenti</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
