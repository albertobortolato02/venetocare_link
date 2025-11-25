export default function TermsPage() {
    return (
        <div className="container py-12 md:py-20 max-w-4xl">
            <h1 className="text-3xl font-bold mb-8">Termini e Condizioni di Servizio</h1>
            <div className="prose prose-slate max-w-none">
                <p className="text-muted-foreground mb-6">Ultimo aggiornamento: 25 Novembre 2024</p>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-4">1. Accettazione dei Termini</h2>
                    <p>
                        Utilizzando la piattaforma VenetoCare Link, l'utente accetta integralmente i presenti Termini e Condizioni. Se non si accettano tali termini, si prega di non utilizzare il servizio.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-4">2. Descrizione del Servizio</h2>
                    <p>
                        VenetoCare Link è una piattaforma digitale che facilita l'incontro tra famiglie in cerca di assistenza domiciliare e lavoratori domestici (caregiver). La piattaforma non è un'agenzia di somministrazione di lavoro, ma un intermediario tecnologico.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-4">3. Registrazione e Account</h2>
                    <p>
                        Per utilizzare alcune funzionalità è necessario registrarsi. L'utente è responsabile della veridicità dei dati forniti e della custodia delle proprie credenziali di accesso.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-4">4. Obblighi degli Utenti</h2>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>Le Famiglie si impegnano a fornire informazioni corrette sulle esigenze assistenziali e a rispettare le normative sul lavoro domestico (CCNL).</li>
                        <li>I Caregiver si impegnano a fornire informazioni veritiere sulle proprie competenze ed esperienze.</li>
                        <li>È vietato utilizzare la piattaforma per scopi illeciti o per inviare spam.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-4">5. Limitazione di Responsabilità</h2>
                    <p>
                        VenetoCare Link verifica i profili dei caregiver con la massima diligenza, ma non può garantire l'assoluta idoneità o affidabilità dei lavoratori. Il rapporto di lavoro si instaura direttamente tra Famiglia e Caregiver. VenetoCare Link non è responsabile per eventuali controversie lavorative.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-4">6. Modifiche ai Termini</h2>
                    <p>
                        Ci riserviamo il diritto di modificare i presenti termini in qualsiasi momento. Le modifiche saranno comunicate agli utenti tramite la piattaforma o via email.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-4">7. Legge Applicabile</h2>
                    <p>
                        I presenti termini sono regolati dalla legge italiana. Per qualsiasi controversia è competente il Foro di Padova.
                    </p>
                </section>
            </div>
        </div>
    )
}
