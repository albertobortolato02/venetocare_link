import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Briefcase } from "lucide-react"

export default function CareersPage() {
    return (
        <div className="container py-12 md:py-20">
            <div className="max-w-3xl mx-auto text-center mb-16">
                <h1 className="text-4xl font-bold mb-6">Lavora con Noi</h1>
                <p className="text-xl text-muted-foreground">
                    Unisciti al team che sta rivoluzionando l'assistenza domiciliare in Veneto. Cerchiamo talenti appassionati e innovatori.
                </p>
            </div>

            <div className="grid gap-6 max-w-4xl mx-auto">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <div className="bg-primary/10 p-3 rounded-full">
                                <Briefcase className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <CardTitle>Care Manager Senior</CardTitle>
                                <p className="text-sm text-muted-foreground">Padova (Ibrido) • Full Time</p>
                            </div>
                        </div>
                        <Button>Candidati</Button>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">
                            Cerchiamo un professionista esperto nella gestione di casi assistenziali complessi per supportare le famiglie nel percorso di inserimento del caregiver.
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <div className="bg-primary/10 p-3 rounded-full">
                                <Briefcase className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <CardTitle>Full Stack Developer</CardTitle>
                                <p className="text-sm text-muted-foreground">Remoto • Full Time</p>
                            </div>
                        </div>
                        <Button>Candidati</Button>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">
                            Aiutaci a costruire la piattaforma del futuro. Esperienza richiesta in Next.js, TypeScript e Supabase.
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <div className="bg-primary/10 p-3 rounded-full">
                                <Briefcase className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <CardTitle>Specialista HR & Payroll</CardTitle>
                                <p className="text-sm text-muted-foreground">Verona • Full Time</p>
                            </div>
                        </div>
                        <Button>Candidati</Button>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">
                            Gestisci la contrattualistica e le buste paga per le famiglie. Richiesta conoscenza approfondita del CCNL Lavoro Domestico.
                        </p>
                    </CardContent>
                </Card>
            </div>

            <div className="text-center mt-12">
                <p className="text-muted-foreground mb-4">Non trovi la posizione giusta per te?</p>
                <Button variant="outline">Invia Candidatura Spontanea</Button>
            </div>
        </div>
    )
}
