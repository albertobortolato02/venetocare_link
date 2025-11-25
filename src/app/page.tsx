import { Button } from "@/components/ui/button";
import { BrainCircuit, FileText, Landmark, UserCheck, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative py-20 md:py-32 bg-gradient-to-b from-blue-50 to-white overflow-hidden">
                <div className="container relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="text-center lg:text-left">
                            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary/10 text-primary hover:bg-primary/20 mb-6">
                                Novità: Integrazione Bonus DGR 564
                            </div>
                            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">
                                Il Care Manager Digitale <br className="hidden md:block" />
                                <span className="text-primary">per la tua famiglia</span>
                            </h1>
                            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 mb-10">
                                Non solo una bacheca. VenetoCare Link gestisce ricerca, contratti, buste paga e rimborsi regionali.
                                Tutto in un'unica piattaforma.
                            </p>
                            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                                <Button size="lg" className="text-lg px-8 h-12" asChild>
                                    <Link href="/search">Trova Caregiver</Link>
                                </Button>
                                <Button size="lg" variant="outline" className="text-lg px-8 h-12" asChild>
                                    <Link href="/register-caregiver">Sono un Caregiver</Link>
                                </Button>
                            </div>
                        </div>
                        <div className="relative hidden lg:block">
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500">
                                <img
                                    src="/images/caregiver-1.png"
                                    alt="Caregiver sorridente con anziano"
                                    className="w-full h-auto object-cover"
                                />
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6 text-white">
                                    <p className="font-medium">"Grazie a VenetoCare ho trovato Maria in 24h"</p>
                                    <p className="text-sm opacity-80">- Famiglia Rossi, Padova</p>
                                </div>
                            </div>
                            {/* Decorative elements */}
                            <div className="absolute -z-10 top-10 -right-10 w-24 h-24 bg-yellow-200 rounded-full blur-2xl opacity-60"></div>
                            <div className="absolute -z-10 -bottom-10 -left-10 w-32 h-32 bg-blue-200 rounded-full blur-2xl opacity-60"></div>
                        </div>
                    </div>
                </div>

                {/* Abstract Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                    <div className="absolute -top-[30%] -left-[10%] w-[70%] h-[70%] rounded-full bg-blue-100/50 blur-3xl" />
                    <div className="absolute top-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-teal-100/50 blur-3xl" />
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 bg-white">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Molto più di un'agenzia</h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Risolviamo i problemi reali delle famiglie venete: burocrazia, turnover e costi imprevisti.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Feature 1 */}
                        <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow">
                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 text-primary">
                                <BrainCircuit className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Matching AI-Driven</h3>
                            <p className="text-muted-foreground">
                                Analisi delle competenze mediche e compatibilità caratteriale per ridurre il turnover.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow">
                            <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-6 text-teal-600">
                                <FileText className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Contratti & Buste Paga</h3>
                            <p className="text-muted-foreground">
                                Generazione automatica contratti CCNL, buste paga mensili e calcolo contributi.
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow">
                            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-6 text-amber-600">
                                <Landmark className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Welfare Integrato</h3>
                            <p className="text-muted-foreground">
                                Accesso semplificato ai fondi regionali (ICD, Bonus) con rendicontazione automatica.
                            </p>
                        </div>

                        {/* Feature 4 */}
                        <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow">
                            <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-6 text-indigo-600">
                                <UserCheck className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Sostituzione Volante</h3>
                            <p className="text-muted-foreground">
                                Sostituzione garantita in 12-24h in caso di malattia o ferie del caregiver.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="py-20 bg-slate-50">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Semplice e Trasparente</h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Nessuna commissione nascosta. Scegli la tranquillità.
                        </p>
                    </div>

                    <div className="max-w-lg mx-auto bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
                        <div className="p-10">
                            <h3 className="text-2xl font-bold text-center mb-2">Abbonamento Famiglia</h3>
                            <div className="flex justify-center items-baseline mb-6">
                                <span className="text-5xl font-extrabold text-slate-900">€29</span>
                                <span className="text-xl text-muted-foreground">/mese</span>
                            </div>
                            <p className="text-center text-muted-foreground mb-8">
                                Tutto incluso per la gestione completa del tuo caregiver.
                            </p>

                            <ul className="space-y-4 mb-8">
                                <li className="flex items-start">
                                    <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
                                    <span>Ricerca e Matching illimitati</span>
                                </li>
                                <li className="flex items-start">
                                    <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
                                    <span>Gestione Buste Paga & Contributi</span>
                                </li>
                                <li className="flex items-start">
                                    <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
                                    <span>Supporto pratiche Welfare (ICD)</span>
                                </li>
                                <li className="flex items-start">
                                    <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
                                    <span>Sostituzione prioritaria</span>
                                </li>
                            </ul>

                            <Button className="w-full h-12 text-lg" asChild>
                                <Link href="/register">Inizia Ora <ArrowRight className="ml-2 w-4 h-4" /></Link>
                            </Button>
                        </div>
                        <div className="bg-slate-50 p-4 text-center text-sm text-muted-foreground border-t">
                            Disdici quando vuoi. Nessun vincolo.
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative py-24 bg-primary overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/caregiver-2.png"
                        alt="Background"
                        className="w-full h-full object-cover opacity-20 mix-blend-overlay"
                    />
                    <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
                </div>
                <div className="container relative z-10 text-center text-primary-foreground">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Pronto a trovare il caregiver perfetto?</h2>
                    <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
                        Unisciti a centinaia di famiglie venete che hanno scelto la serenità.
                    </p>
                    <Button size="lg" variant="secondary" className="text-lg px-8 h-12 text-primary font-bold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1" asChild>
                        <Link href="/register">Registrati Gratuitamente</Link>
                    </Button>
                </div>
            </section>
        </div>
    );
}
