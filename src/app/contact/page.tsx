import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, MapPin } from "lucide-react"

export default function ContactPage() {
    return (
        <div className="container py-12 md:py-20">
            <div className="max-w-3xl mx-auto text-center mb-16">
                <h1 className="text-4xl font-bold mb-6">Contattaci</h1>
                <p className="text-xl text-muted-foreground">
                    Siamo qui per aiutarti. Scrivici per qualsiasi domanda o richiesta di supporto.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                <div className="space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Informazioni di Contatto</CardTitle>
                            <CardDescription>I nostri canali diretti</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center space-x-3">
                                <Mail className="h-5 w-5 text-primary" />
                                <span>supporto@venetocarelink.it</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Phone className="h-5 w-5 text-primary" />
                                <span>+39 049 1234567</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <MapPin className="h-5 w-5 text-primary" />
                                <span>Via Roma 1, 35100 Padova (PD)</span>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="bg-slate-50 p-6 rounded-lg border">
                        <h3 className="font-semibold mb-2">Orari Assistenza</h3>
                        <p className="text-sm text-muted-foreground">
                            Lunedì - Venerdì: 9:00 - 18:00<br />
                            Sabato: 9:00 - 13:00<br />
                            Domenica: Chiuso
                        </p>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Inviaci un Messaggio</CardTitle>
                        <CardDescription>Ti risponderemo entro 24 ore lavorative.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Nome</Label>
                                    <Input id="name" placeholder="Mario" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="surname">Cognome</Label>
                                    <Input id="surname" placeholder="Rossi" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="mario@esempio.it" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="subject">Oggetto</Label>
                                <select id="subject" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                                    <option>Informazioni Generali</option>
                                    <option>Supporto Tecnico</option>
                                    <option>Amministrazione</option>
                                    <option>Collaborazioni</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="message">Messaggio</Label>
                                <Textarea id="message" placeholder="Come possiamo aiutarti?" className="min-h-[120px]" />
                            </div>
                            <Button className="w-full">Invia Messaggio</Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
