import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, HeartHandshake, PieChart } from "lucide-react"

export default function CompaniesPage() {
    return (
        <div className="container py-12 md:py-20">
            <div className="max-w-3xl mx-auto text-center mb-16">
                <h1 className="text-4xl font-bold mb-6">VenetoCare per le Aziende</h1>
                <p className="text-xl text-muted-foreground">
                    Integra il supporto caregiver nel tuo piano di Welfare Aziendale. Migliora la vita dei tuoi dipendenti riducendo lo stress familiare.
                </p>
                <div className="mt-8">
                    <Button size="lg">Richiedi una Demo</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                <Card>
                    <CardHeader>
                        <div className="bg-primary/10 p-4 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                            <HeartHandshake className="h-7 w-7 text-primary" />
                        </div>
                        <CardTitle>Supporto Reale</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">
                            Offri ai tuoi dipendenti un aiuto concreto nella gestione dei familiari anziani, riducendo l'assenteismo e aumentando la serenità.
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <div className="bg-primary/10 p-4 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                            <Building2 className="h-7 w-7 text-primary" />
                        </div>
                        <CardTitle>Integrazione Welfare</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">
                            Soluzioni compatibili con le principali piattaforme di welfare aziendale. Fatturazione semplificata e deducibilità fiscale.
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <div className="bg-primary/10 p-4 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                            <PieChart className="h-7 w-7 text-primary" />
                        </div>
                        <CardTitle>Reportistica</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">
                            Monitora l'utilizzo del servizio e l'impatto sul benessere aziendale con report dettagliati e anonimizzati.
                        </p>
                    </CardContent>
                </Card>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 md:p-12 text-center">
                <h2 className="text-3xl font-bold mb-4">Pronto a migliorare il tuo Welfare?</h2>
                <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                    Contattaci per scoprire come VenetoCare Link può integrarsi nella tua strategia HR. Offriamo piani personalizzati per aziende di ogni dimensione.
                </p>
                <Button size="lg" variant="outline">Contatta il Team Corporate</Button>
            </div>
        </div>
    )
}
