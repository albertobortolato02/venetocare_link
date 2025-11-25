import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { HeartHandshake, Users, ShieldCheck } from "lucide-react"

export default function AboutPage() {
    return (
        <div className="container py-12 md:py-20">
            <div className="max-w-3xl mx-auto text-center mb-16">
                <h1 className="text-4xl font-bold mb-6">Chi Siamo</h1>
                <p className="text-xl text-muted-foreground">
                    VenetoCare Link nasce con una missione semplice: rendere l'assistenza domiciliare accessibile, sicura e trasparente per ogni famiglia veneta.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                <Card className="text-center">
                    <CardHeader>
                        <div className="mx-auto bg-primary/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                            <HeartHandshake className="h-8 w-8 text-primary" />
                        </div>
                        <CardTitle>Empatia</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">
                            Mettiamo al centro le persone. Comprendiamo le sfide delle famiglie e dei caregiver, offrendo supporto umano oltre che tecnologico.
                        </p>
                    </CardContent>
                </Card>
                <Card className="text-center">
                    <CardHeader>
                        <div className="mx-auto bg-primary/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                            <ShieldCheck className="h-8 w-8 text-primary" />
                        </div>
                        <CardTitle>Sicurezza</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">
                            Ogni caregiver sulla nostra piattaforma è verificato. Garantiamo contratti regolari e tutele per entrambe le parti.
                        </p>
                    </CardContent>
                </Card>
                <Card className="text-center">
                    <CardHeader>
                        <div className="mx-auto bg-primary/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                            <Users className="h-8 w-8 text-primary" />
                        </div>
                        <CardTitle>Comunità</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">
                            Costruiamo una rete di fiducia nel territorio, collegando bisogni e competenze per un welfare di prossimità più forte.
                        </p>
                    </CardContent>
                </Card>
            </div>

            <div className="prose prose-lg mx-auto text-muted-foreground">
                <h2 className="text-2xl font-bold text-foreground mb-4">La Nostra Storia</h2>
                <p className="mb-6">
                    Fondata nel 2024 a Padova, VenetoCare Link è la risposta alla crescente domanda di assistenza qualificata in una società che invecchia. Abbiamo visto troppe famiglie lottare con la burocrazia e l'incertezza nella ricerca di una badante.
                </p>
                <p>
                    Abbiamo deciso di cambiare le cose. Unendo tecnologia avanzata per il matching e una profonda conoscenza del settore assistenziale, abbiamo creato una piattaforma che semplifica ogni passo: dalla ricerca alla gestione contrattuale.
                </p>
            </div>
        </div>
    )
}
