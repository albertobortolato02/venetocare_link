import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Users, TrendingUp, Clock, MapPin } from "lucide-react"

export function CaregiverDashboard({ user }: { user: any }) {
    return (
        <div className="container py-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Ciao, {user.user_metadata.first_name}!</h1>
                    <p className="text-muted-foreground">
                        Ecco il riepilogo della tua attività lavorativa.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button>Aggiorna Disponibilità</Button>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Clienti Attivi</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">2</div>
                        <p className="text-xs text-muted-foreground">
                            +1 rispetto al mese scorso
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Ore Lavorate (Mese)</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">124h</div>
                        <p className="text-xs text-muted-foreground">
                            95% dell'obiettivo mensile
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Guadagni Stimati</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">€ 1.450</div>
                        <p className="text-xs text-muted-foreground">
                            Pagamenti regolari
                        </p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Calendar / Schedule */}
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-xl font-semibold">Prossimi Impegni</h2>
                    <Card>
                        <CardContent className="p-0">
                            <div className="divide-y">
                                {[
                                    { day: "Oggi", time: "09:00 - 13:00", client: "Famiglia Rossi", task: "Assistenza domiciliare", loc: "Padova Centro" },
                                    { day: "Oggi", time: "15:00 - 18:00", client: "Famiglia Bianchi", task: "Compagnia e Spesa", loc: "Arcella" },
                                    { day: "Domani", time: "09:00 - 13:00", client: "Famiglia Rossi", task: "Assistenza domiciliare", loc: "Padova Centro" },
                                    { day: "Domani", time: "14:00 - 16:00", client: "Sig. Verdi", task: "Visita medica", loc: "Ospedale Civile" },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center p-4 hover:bg-slate-50 transition-colors">
                                        <div className="w-20 font-bold text-sm text-slate-500">{item.day}</div>
                                        <div className="flex-1">
                                            <div className="font-semibold">{item.time}</div>
                                            <div className="text-sm text-muted-foreground">{item.client} • {item.task}</div>
                                        </div>
                                        <div className="text-xs text-muted-foreground flex items-center bg-slate-100 px-2 py-1 rounded">
                                            <MapPin className="w-3 h-3 mr-1" />
                                            {item.loc}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Client List */}
                <div className="space-y-6">
                    <h2 className="text-xl font-semibold">I Tuoi Clienti</h2>
                    <div className="space-y-4">
                        {[
                            { name: "Famiglia Rossi", status: "Attivo", type: "Part-time Mattina" },
                            { name: "Famiglia Bianchi", status: "Attivo", type: "Ore Pomeridiane" },
                            { name: "Sig. Verdi", status: "Occasionale", type: "A chiamata" },
                        ].map((client, i) => (
                            <Card key={i}>
                                <CardContent className="p-4 flex items-center justify-between">
                                    <div>
                                        <div className="font-semibold">{client.name}</div>
                                        <div className="text-xs text-muted-foreground">{client.type}</div>
                                    </div>
                                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                                        {client.status}
                                    </span>
                                </CardContent>
                            </Card>
                        ))}
                        <Button variant="outline" className="w-full">Vedi Tutti i Clienti</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
