export default function PrivacyPage() {
    return (
        <div className="container py-12 md:py-20 max-w-4xl">
            <h1 className="text-3xl font-bold mb-8">Informativa sulla Privacy</h1>
            <div className="prose prose-slate max-w-none">
                <p className="text-muted-foreground mb-6">Ultimo aggiornamento: 25 Novembre 2024</p>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-4">1. Titolare del Trattamento</h2>
                    <p>
                        Il titolare del trattamento dei dati è VenetoCare Link S.r.l., con sede legale in Via Roma 1, 35100 Padova (PD), P.IVA 12345678901.
                        Per qualsiasi richiesta relativa alla privacy, è possibile contattarci all'indirizzo privacy@venetocarelink.it.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-4">2. Dati Raccolti</h2>
                    <p className="mb-4">Raccogliamo i seguenti dati personali:</p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>Dati anagrafici (nome, cognome, indirizzo, codice fiscale)</li>
                        <li>Dati di contatto (email, numero di telefono)</li>
                        <li>Dati relativi alle esigenze assistenziali (per le famiglie)</li>
                        <li>Dati professionali e curriculum vitae (per i caregiver)</li>
                        <li>Dati di navigazione e cookie</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-4">3. Finalità del Trattamento</h2>
                    <p className="mb-4">I dati sono trattati per le seguenti finalità:</p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>Erogazione del servizio di matching tra domanda e offerta di lavoro domestico</li>
                        <li>Gestione amministrativa e contabile</li>
                        <li>Adempimento di obblighi di legge</li>
                        <li>Comunicazioni di servizio e assistenza clienti</li>
                        <li>Marketing e newsletter (solo previo consenso esplicito)</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-4">4. Base Giuridica</h2>
                    <p>
                        Il trattamento è basato sull'esecuzione del contratto di cui l'interessato è parte, sull'adempimento di obblighi legali e, per alcune finalità specifiche, sul consenso dell'interessato.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-4">5. Destinatari dei Dati</h2>
                    <p>
                        I dati potranno essere comunicati a terzi fornitori di servizi (es. consulenti del lavoro, provider tecnologici) che agiscono come responsabili del trattamento, nonché a enti pubblici ove richiesto dalla legge.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-4">6. Diritti dell'Interessato</h2>
                    <p>
                        L'interessato ha diritto di accedere ai propri dati, chiederne la rettifica o la cancellazione, limitarne il trattamento o opporsi allo stesso, oltre al diritto alla portabilità dei dati.
                    </p>
                </section>
            </div>
        </div>
    )
}
