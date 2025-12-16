# Executive Summary - Sistema Valutazione Candidati HR

## 🎯 OBIETTIVO

Creare un sistema web completo per **automatizzare la valutazione di candidati** nel retail abbigliamento uomo classico/semiclassico, con questionari differenziati per **Junior** (15 domande) e **Senior** (25 domande), scoring automatico e dashboard HR per gestione candidature.

---

## 📊 COSA RISOLVE

### Problemi Attuali
- ❌ Screening CV manuale e soggettivo
- ❌ Colloqui non strutturati
- ❌ Difficoltà confronto candidati
- ❌ Tempo HR elevato per selezione iniziale
- ❌ Bias inconsci nella valutazione

### Soluzione Proposta
- ✅ Questionario standardizzato e scientifico
- ✅ Scoring automatico 0-100 con pesi per area
- ✅ Confronto oggettivo tra candidati
- ✅ Riduzione -50% tempo screening
- ✅ Red flags comportamentali automatici
- ✅ Dashboard centralizzata per HR

---

## 🏗️ ARCHITETTURA

```
┌─────────────────────┐
│  PORTAL CANDIDATI   │ → Form web interattivo
│  /candidate/junior  │   (15 o 25 domande)
│  /candidate/senior  │
└──────────┬──────────┘
           │ POST /api/submit
           ▼
┌─────────────────────┐
│    API BACKEND      │ → Scoring automatico
│  - Validazione      │   + Salvataggio
│  - Calcolo score    │
│  - Storage          │
└──────────┬──────────┘
           │ Salva in
           ▼
┌─────────────────────┐
│  DATA STORAGE       │ → File JSON (MVP)
│  submissions.json   │   PostgreSQL (Produzione)
└──────────┬──────────┘
           │ Legge
           ▼
┌─────────────────────┐
│  DASHBOARD HR       │ → Lista + Dettagli
│  /hr                │   + Override manuale
│  /hr/[id]           │   + Insights automatici
└─────────────────────┘
```

---

## 📋 QUESTIONARI

### JUNIOR (15 domande)

**Aree valutate** (somma pesi = 100):
- **Attitudine vendita** (20%) - 3 domande
- **Gestione cliente** (20%) - 3 domande
- **Motivazione & fit** (15%) - 2 domande
- **Educabilità** (15%) - 2 domande
- **Operatività** (10%) - 2 domande
- **Stress** (10%) - 2 domande
- **Teamwork** (10%) - 1 domanda

**Soglie**:
- 80-100: Assunzione forte
- 65-79: Training necessario
- <65: Non idoneo

### SENIOR (25 domande)

**Aree valutate** (somma pesi = 100):
- **Vendita & chiusura** (25%) - 7 domande
- **Cliente & fidelizzazione** (20%) - 6 domande
- **Prodotto & stile** (15%) - 5 domande
- **Numeri & KPI** (15%) - 4 domande
- **Leadership** (10%) - 2 domande
- **Stress** (10%) - 1 domanda
- **Compliance** (5%) - integrato in altre aree

**Soglie**:
- 85-100: Assunzione immediata
- 75-84: Assumibile
- <75: Non idoneo

---

## 🎨 TIPI DI DOMANDE

1. **Likert 1-5**: Scala numerica
   - Esempio: "Quanto sei a tuo agio nel proporre abbinamenti?"
   - Score diretto 1-5

2. **Single Choice**: Scelta multipla con score
   - Ogni opzione ha punteggio 1-5
   - Flag comportamentali: "passive", "pushy", "anti_kpi"
   - Esempio: "Cliente dice 'sto solo guardando', cosa fai?"

3. **Text**: Risposta aperta con auto-scoring
   - Keyword matching (positive/negative)
   - Score base 3, modificato da keywords
   - Esempio: "Descrivi processo vendita dall'ingresso alla chiusura"

---

## 🧮 SISTEMA SCORING

### Algoritmo

```
1. Per ogni domanda → Score 1-5
   - Likert: valore diretto
   - Choice: score opzione scelta
   - Text: keyword analysis

2. Per ogni Area → Media score domande area
   Media = Σ(score domande area) / n_domande

3. Score Area Pesato
   Pesato = (Media / 5) × Peso_Area

4. Score Totale
   Totale = Σ(Score Pesati Tutte Aree)
   Range: 0-100

5. Raccomandazione
   IF Junior:
     ≥80 → ASSUMI
     ≥65 → RISERVA
     <65 → NO
   IF Senior:
     ≥85 → ASSUMI
     ≥75 → RISERVA
     <75 → NO

6. Estrazione Flag
   Red flags da opzioni scelte
```

### Red Flags Critici

**Vendita**:
- `passive` - Troppo passivo
- `pushy` - Troppo aggressivo
- `no_followup` - Non fa follow-up
- `discount_first` - Sconto come prima opzione

**Cliente**:
- `conflict` - Conflittuale
- `avoidance` - Evita problemi
- `poor_service` - Servizio scarso

**Team**:
- `low_teamwork` - Scarsa collaborazione
- `team_toxic` - Comportamento tossico
- `poor_coaching` - Coaching inefficace

**KPI & Standards**:
- `anti_kpi` - Rifiuta obiettivi
- `anti_feedback` - Rifiuta feedback
- `low_ownership` - Basso senso responsabilità

---

## 💻 DASHBOARD HR

### Lista Candidature

**Colonne**:
- Data candidatura
- Nome + Email
- Seniority (Junior/Senior)
- **Score Totale** (evidenziato)
- **Esito** (ASSUMI/RISERVA/NO)
- **Top Gap** (area più debole + semaforo 🟢🟡🔴)
- **Flag** (se presenti)

**Semaforo per Area**:
- 🟢 Verde: Media ≥ 4.0/5
- 🟡 Giallo: Media ≥ 3.0/5
- 🔴 Rosso: Media < 3.0/5

### Dettaglio Candidatura

**Sezioni**:

1. **Header**: Nome, contatti, link lista
2. **KPI Card**: Score totale, esito, flag
3. **Insights Automatici**:
   - Top 3 Punti Forti
   - Top 3 Gap (con semaforo)
4. **Score per Area**: Tabella dettagliata (media, pesato)
5. **Risposte Complete**: Tutte domande + risposte
6. **Override HR**: Form modifica manuale

### Override HR

**Funzionalità**:
- Modifica Score Totale (0-100)
- Modifica Raccomandazione (ASSUMI/RISERVA/NO)
- Aggiunta Nota HR
- **Audit trail**: salva timestamp + reviewer
- **Visibilità**: badge "(override)" in lista

---

## 🔐 SICUREZZA E PRIVACY

### GDPR Compliance

- ✅ Informativa privacy visibile
- ✅ Consenso esplicito candidato
- ✅ Data retention 12 mesi (configurabile)
- ✅ Right to erasure
- ✅ Access control dashboard HR
- ✅ Audit log accessi

### Security Best Practices

- ✅ Input validation server-side
- ✅ Sanitizzazione dati
- ✅ Rate limiting API
- ✅ HTTPS obbligatorio
- ✅ Auth robusto dashboard HR
- ✅ Crittografia dati sensibili

---

## 🚀 DEPLOYMENT

### MVP (2-3 settimane)

**Stack**:
- Next.js 14+ (App Router)
- TypeScript
- Storage: File JSON
- Deploy: Vercel

**URLs**:
- `/candidate/junior` - Form candidati junior
- `/candidate/senior` - Form candidati senior
- `/hr` - Dashboard HR (protetta)
- `/hr/[id]` - Dettaglio candidatura

### Produzione (4-6 settimane)

**Upgrade**:
- Database: PostgreSQL + Prisma
- Auth: NextAuth.js (email/OAuth)
- Features: Filtri, export CSV/PDF, analytics
- Multi-tenancy: gestione multi-store
- AI scoring: OpenAI per risposte aperte

---

## 📈 ROI ATTESO

### Metriche di Successo

**Efficienza HR**:
- ⏱️ Tempo screening CV: **-50%** (da 30min a 15min)
- 📊 Candidati valutati/giorno: **+100%** (da 10 a 20)
- 🎯 Tasso conversione shortlist→hire: **+30%**

**Qualità Selezione**:
- ✅ Riduzione turnover primi 6 mesi: **-25%**
- ✅ Soddisfazione store manager: **+40%**
- ✅ Performance media nuovi assunti: **+20%**

**Costi**:
- 💰 Costo sviluppo MVP: ~€5.000-8.000 (outsourcing)
- 💰 Costo manutenzione annuo: ~€1.500 (hosting + update)
- 💰 ROI breakeven: **3-6 mesi**

---

## ⚡ QUICK WINS

### Fase 1 (Settimana 1-2)
- ✅ MVP funzionante
- ✅ 2 questionari (Junior/Senior)
- ✅ Scoring automatico
- ✅ Dashboard base

### Fase 2 (Settimana 3-4)
- ✅ Deploy produzione
- ✅ Auth HR
- ✅ Testing completo
- ✅ Documentazione

### Fase 3 (Mese 2)
- ✅ Database PostgreSQL
- ✅ Filtri e export
- ✅ Analytics base
- ✅ Mobile optimization

---

## 🎓 TRAINING

### HR Team (2 ore)
- Overview sistema
- Interpretazione score e semafori
- Uso dashboard (filtri, dettagli, override)
- Best practices colloquio post-screening

### Store Manager (1 ora)
- Come inviare link candidati
- Come leggere report basic
- Quando escalare a HR

---

## 📞 NEXT STEPS

### Immediate (Questa settimana)
1. ✅ Review roadmap con stakeholder
2. ✅ Approvazione budget
3. ✅ Setup team sviluppo
4. ✅ Kick-off meeting

### Short-term (Prossime 2 settimane)
1. Setup progetto Next.js
2. Implementazione questionari
3. Build MVP portal + dashboard
4. Testing interno

### Mid-term (Prossimo mese)
1. User acceptance testing
2. Deploy produzione
3. Training HR team
4. Soft launch (1-2 store pilota)

### Long-term (Prossimi 3 mesi)
1. Rollout completo
2. Raccolta feedback
3. Iterazione questionari
4. Upgrade features avanzate

---

## 📝 DELIVERABLES

### Codice
- ✅ Tutti i file sorgente (.ts, .tsx)
- ✅ Configurazione progetto (package.json, tsconfig, next.config)
- ✅ README con istruzioni setup

### Documentazione
- ✅ Roadmap tecnica completa
- ✅ API documentation
- ✅ User guide (candidati + HR)
- ✅ Schema dati e logica scoring

### Testing
- ✅ Test suite completa
- ✅ Report coverage
- ✅ Edge cases documentati

### Deploy
- ✅ Ambiente produzione
- ✅ Backup strategy
- ✅ Monitoring setup
- ✅ Rollback plan

---

## ✅ CHECKLIST APPROVAZIONE

### Business
- [ ] ROI confermato positivo
- [ ] Budget approvato
- [ ] Timeline accettata
- [ ] Stakeholder allineati

### Legale
- [ ] Privacy policy redatta
- [ ] GDPR compliance verificata
- [ ] Data retention policy definita
- [ ] Consensi candidati predisposti

### Tecnico
- [ ] Stack tecnologico approvato
- [ ] Hosting/deploy strategy definita
- [ ] Security audit pianificato
- [ ] Backup strategy approvata

---

**Documento**: Executive Summary
**Versione**: 1.0
**Data**: 2025-12-16
**Preparato per**: HR Management Team
**Preparato da**: Tech Team

---

## 🔗 RISORSE CORRELATE

- 📄 [Roadmap Completa](./ROADMAP_SISTEMA_VALUTAZIONE_CANDIDATI_HR.md)
- 📄 [Documento Originale](C:\Users\localadmin\Desktop\Perfetto.txt)
- 🌐 [Next.js Documentation](https://nextjs.org/docs)
- 🌐 [Vercel Deploy Guide](https://vercel.com/docs)
