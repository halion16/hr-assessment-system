# ROADMAP - Sistema di Valutazione Candidati Retail Uomo

## 📋 PANORAMICA PROGETTO

**Obiettivo**: Implementare un sistema web completo per la valutazione automatica di candidati per posizioni di addetto vendita nel retail abbigliamento uomo classico/semiclassico.

**Tecnologie**: Next.js 14+ (App Router), TypeScript, React, Node.js

**Architettura**:
- Portal Candidati (form web interattivo)
- API Backend (scoring automatico)
- Dashboard HR (visualizzazione e gestione candidature)

---

## 🎯 FASE 1: SETUP PROGETTO (1-2 ore)

### 1.1 Inizializzazione Progetto
- [ ] Creare nuovo progetto Next.js con TypeScript
  ```bash
  npx create-next-app@latest retail-hr-assessment --ts --app
  cd retail-hr-assessment
  ```
- [ ] Configurare struttura cartelle:
  ```
  app/
    api/
      submit/route.ts
      hr/review/route.ts
    candidate/[type]/page.tsx
    hr/
      page.tsx
      [id]/page.tsx
      [id]/HRReviewForm.tsx
  lib/
    questionnaires.ts
    scoring.ts
    storage.ts
    hrInsights.ts
  data/
    submissions.json
  ```

### 1.2 File Iniziali
- [ ] Creare `data/submissions.json` con contenuto iniziale: `[]`
- [ ] Configurare `.gitignore` per escludere `data/submissions.json`

---

## 🎯 FASE 2: QUESTIONARI E LOGICA DI SCORING (3-4 ore)

### 2.1 Definizione Questionari (lib/questionnaires.ts)

**JUNIOR - 15 domande**
- 2 domande: Motivazione & fit settore (peso 15%)
- 3 domande: Attitudine alla vendita (peso 20%)
- 3 domande: Gestione cliente & comunicazione (peso 20%)
- 2 domande: Educabilità & feedback (peso 15%)
- 2 domande: Operatività & ordine (peso 10%)
- 2 domande: Stress & flessibilità (peso 10%)
- 1 domanda: Teamwork (peso 10%)

**Soglie decisionali Junior**:
- 80-100: Assunzione forte
- 65-79: Assumibile con training
- <65: Non idoneo

**SENIOR - 25 domande**
- 7 domande: Vendita & chiusura (peso 25%)
- 6 domande: Gestione cliente & fidelizzazione (peso 20%)
- 5 domande: Prodotto & consulenza stile (peso 15%)
- 4 domande: Numeri & KPI (peso 15%)
- 2 domande: Team & leadership (peso 10%)
- 1 domanda: Stress & problem solving (peso 10%)
- 0 domande: Affidabilità & compliance (coperto da altre aree)

**Soglie decisionali Senior**:
- 85-100: Assunzione immediata
- 75-84: Assumibile con allineamento
- <75: Non idoneo

### 2.2 Tipi di Domande

**Likert 1-5**: Scala numerica (1=insufficiente, 5=eccellente)
- Scoring diretto: valore = score

**Single Choice**: Scelta multipla con score e flag
- Ogni opzione ha: `{ id, label, score, flags[] }`
- Flag esempio: "passive", "pushy", "anti_kpi", "conflict"

**Text (Risposta aperta)**: Con auto-scoring keyword-based
- Keywords positive: aumentano score
- Keywords negative: diminuiscono score
- Score base neutro: 3/5

### 2.3 Sistema di Scoring (lib/scoring.ts)

**Algoritmo**:
1. Per ogni domanda, calcola score 1-5
2. Per ogni area: media score domande area
3. Score area pesato = (media/5) × peso_area
4. Score totale = somma score pesati (0-100)
5. Raccomandazione basata su soglie (Junior/Senior)
6. Estrazione flag comportamentali

**Red Flags Critici**:
- anti_feedback, anti_kpi, pushy, conflict
- passive, no_followup, discount_first
- low_teamwork, poor_coaching, team_toxic

---

## 🎯 FASE 3: PORTAL CANDIDATI (3-4 ore)

### 3.1 Form Dinamico (app/candidate/[type]/page.tsx)

**Funzionalità**:
- [ ] Rilevamento automatico seniority da URL (/candidate/junior o /candidate/senior)
- [ ] Rendering dinamico form da JSON questionario
- [ ] Sezione dati anagrafici candidato (nome, email*, telefono, store, note)
- [ ] Organizzazione domande per area (box separati)
- [ ] Supporto 3 tipi di input:
  - Radio 1-5 per Likert
  - Radio multipla per Single Choice
  - Textarea per Text
- [ ] Indicatore required (*) per campi obbligatori

### 3.2 Validazione Pre-Submit

**Controlli**:
- [ ] Nome e Cognome obbligatori
- [ ] Email obbligatoria e formato valido
- [ ] Tutte le domande con `required: true` devono essere compilate
- [ ] Messaggio errore chiaro con lista campi mancanti
- [ ] Blocco submit se validazione fallisce

### 3.3 Invio e Conferma

- [ ] Chiamata POST `/api/submit` con dati completi
- [ ] Loading state durante invio
- [ ] Schermata conferma post-invio
- [ ] Gestione errori API con messaggi utente

### 3.4 UX e Styling

- [ ] Layout responsive (max-width 920px)
- [ ] Spazi e separatori tra aree
- [ ] Consenso GDPR (checkbox + link informativa)
- [ ] Font system-ui, stile minimale e professionale

---

## 🎯 FASE 4: API E STORAGE (2-3 ore)

### 4.1 Storage File-Based (lib/storage.ts)

**Struttura StoredSubmission**:
```typescript
{
  id: string (UUID)
  createdAt: ISO timestamp
  seniority: "junior" | "senior"
  questionnaireId: string
  meta: { fullName, email, phone?, store?, notesCandidate? }
  answers: Record<questionId, answer>
  scoring: {
    totalScore: 0-100
    areaScores: { areaId: { rawAvg1to5, weighted } }
    flags: string[]
    recommendation: "ASSUMI" | "RISERVA" | "NO"
  }
  hrReview?: {
    reviewedAt: ISO timestamp
    reviewer?: string
    overrideRecommendation?: "ASSUMI" | "RISERVA" | "NO"
    overrideTotalScore?: 0-100
    note?: string
  }
}
```

**Funzioni**:
- [ ] `saveSubmission()`: append nuovo record
- [ ] `listSubmissions()`: lista tutte candidature (ordine cronologico inverso)
- [ ] `getSubmission(id)`: dettaglio singola candidatura
- [ ] `updateSubmission(id, patch)`: aggiorna record (per HR review)

### 4.2 API Submit (app/api/submit/route.ts)

**Flusso**:
1. Riceve POST con { seniority, meta, answers }
2. Valida campi obbligatori (fullName, email)
3. Carica questionario corretto (junior/senior)
4. Calcola scoring automatico
5. Genera UUID
6. Salva su storage
7. Ritorna { ok: true, id, scoring }

### 4.3 API HR Review (app/api/hr/review/route.ts)

**Funzionalità**:
- [ ] POST per salvare override HR
- [ ] Validazione: id esistente, overrideTotalScore 0-100
- [ ] Update campo `hrReview` su record
- [ ] Ritorna { ok: true }

---

## 🎯 FASE 5: DASHBOARD HR (4-5 ore)

### 5.1 Lista Candidature (app/hr/page.tsx)

**Tabella con colonne**:
- Data candidatura (formato locale)
- Nome candidato (link a dettaglio)
- Email (sotto nome, font piccolo)
- Seniority (Junior/Senior)
- Score totale (evidenziato, usa override se presente)
- Esito/Raccomandazione (ASSUMI/RISERVA/NO)
  - Mostra badge "(override)" se HR ha modificato
- Top gap (1° area più debole + semaforo verde/giallo/rosso)
- Flag comportamentali (se presenti)

**Funzionalità**:
- [ ] Ordinamento cronologico (più recenti primi)
- [ ] Evidenza visiva score: colori per fasce
- [ ] Link cliccabile su nome → pagina dettaglio

### 5.2 Semaforo per Aree (lib/hrInsights.ts)

**Logica Traffic Light**:
- Verde: avg >= 4.0/5
- Giallo: avg >= 3.0/5
- Rosso: avg < 3.0/5

### 5.3 Top Insights Automatici

**Calcolo Top 3**:
- [ ] Top 3 Strengths: aree con avg più alto
- [ ] Top 3 Gaps: aree con avg più basso
- [ ] Visualizzazione con semaforo per gap

### 5.4 Dettaglio Candidatura (app/hr/[id]/page.tsx)

**Sezioni**:

1. **Header**
   - Nome, email, telefono, store
   - Link "← Torna alla lista"

2. **KPI Card**
   - Score Totale (grande, evidenziato)
   - Esito/Raccomandazione
   - Badge se override HR presente
   - Lista flag comportamentali

3. **Insight Automatici** (box 2 colonne)
   - Colonna SX: Top 3 Punti Forti (label + avg)
   - Colonna DX: Top 3 Gap (label + avg + semaforo)

4. **Score per Area** (tabella dettagliata)
   - Nome area + peso
   - Media raw 1-5
   - Score pesato
   - Totale finale

5. **Risposte Complete** (box espandibile)
   - Tutte le domande con risposta data
   - Testo domanda (bold)
   - Risposta (formattata, preserva line break)

6. **Form Override HR** (componente client separato)
   - Override Score Totale (0-100, opzionale)
   - Override Raccomandazione (dropdown: ASSUMI/RISERVA/NO, opzionale)
   - Nota HR (textarea, opzionale)
   - Bottone "Salva override"
   - Messaggio conferma post-salvataggio

### 5.5 Form Override (app/hr/[id]/HRReviewForm.tsx)

**Componente Client**:
- [ ] State locale per campi form
- [ ] Pre-popolamento se hrReview già esistente
- [ ] Validazione: score 0-100 se presente
- [ ] POST a `/api/hr/review`
- [ ] Messaggio "Salvato ✓ (ricarica pagina)" o errore
- [ ] Styling coerente con dashboard

---

## 🎯 FASE 6: TESTING E REFINEMENT (2-3 ore)

### 6.1 Test Funzionali

**Portal Candidati**:
- [ ] Test compilazione Junior completa
- [ ] Test compilazione Senior completa
- [ ] Test validazione campi obbligatori
- [ ] Test invio con dati parziali (deve bloccare)
- [ ] Test invio con dati completi (deve confermare)

**API**:
- [ ] Test submit con dati validi → verifica storage
- [ ] Test submit con dati invalidi → verifica errori
- [ ] Test scoring: verifica calcoli matematici
- [ ] Test flag detection: verifica red flag
- [ ] Test HR review → verifica update record

**Dashboard HR**:
- [ ] Test visualizzazione lista candidati
- [ ] Test link dettaglio → caricamento corretto
- [ ] Test semafori → colori corretti
- [ ] Test top insights → ordine corretto
- [ ] Test override HR → salvataggio e visualizzazione

### 6.2 Test Edge Cases

- [ ] Candidato con tutte risposte 1 (score minimo)
- [ ] Candidato con tutte risposte 5 (score massimo)
- [ ] Candidato con molti flag rossi
- [ ] Candidato senza risposte opzionali
- [ ] HR override con solo nota (no score/raccomandazione)
- [ ] HR override completo

### 6.3 Refinement UX

- [ ] Verifica responsive su mobile
- [ ] Verifica leggibilità testi
- [ ] Verifica accessibilità (contrast ratio)
- [ ] Verifica tempi di risposta
- [ ] Ottimizzazione layout dashboard

---

## 🎯 FASE 7: DOCUMENTAZIONE (1-2 ore)

### 7.1 README Progetto

**Contenuti**:
- [ ] Descrizione progetto
- [ ] Requisiti (Node.js version)
- [ ] Istruzioni installazione
- [ ] Comandi disponibili (dev, build, start)
- [ ] Struttura cartelle
- [ ] Link utili (portal candidati, dashboard HR)

### 7.2 Documentazione Tecnica

- [ ] Schema dati (StoredSubmission)
- [ ] Logica scoring (algoritmo, pesi, soglie)
- [ ] API endpoints (submit, review)
- [ ] Tipi TypeScript esportati

### 7.3 Guide Utente

**Per Candidati**:
- [ ] Come accedere (URL differenziato Junior/Senior)
- [ ] Come compilare questionario
- [ ] Privacy e consenso

**Per HR**:
- [ ] Come accedere dashboard
- [ ] Come interpretare score e semafori
- [ ] Come leggere flag comportamentali
- [ ] Come fare override manuale
- [ ] Come esportare dati (se implementato)

---

## 🎯 FASE 8: DEPLOYMENT MVP (2-3 ore)

### 8.1 Preparazione Deploy

- [ ] Configurare variabili ambiente (se necessario)
- [ ] Build produzione locale (`npm run build`)
- [ ] Test build produzione (`npm run start`)
- [ ] Verifica performance e bundle size

### 8.2 Deploy su Vercel (raccomandato)

**Setup**:
- [ ] Creare account Vercel
- [ ] Collegare repository GitHub
- [ ] Configurare progetto Next.js
- [ ] Deploy automatico da main branch

**Post-Deploy**:
- [ ] Verifica URLs:
  - `/candidate/junior`
  - `/candidate/senior`
  - `/hr`
  - `/hr/[id]`
- [ ] Test end-to-end su produzione
- [ ] Configurare dominio custom (opzionale)

### 8.3 Protezione Dashboard HR (MVP)

**Opzione 1 - Password Semplice** (quickstart):
- [ ] Middleware Next.js con basic auth
- [ ] Password hardcoded (env var)
- [ ] Redirect a login se non autenticato

**Opzione 2 - NextAuth / Auth.js** (production-ready):
- [ ] Installare next-auth
- [ ] Configurare provider (email, credentials)
- [ ] Proteggere routes `/hr/*`
- [ ] Gestire ruoli (admin, viewer)

---

## 🎯 FASE 9: UPGRADE PRODUZIONE (opzionale, 4-6 ore)

### 9.1 Database Persistente

**Migrazione da File a Postgres**:
- [ ] Setup Supabase o Neon (Postgres managed)
- [ ] Installare Prisma ORM
- [ ] Definire schema:
  - `candidates` (profilo)
  - `applications` (submission)
  - `hr_reviews` (override)
- [ ] Migration script da JSON a DB
- [ ] Aggiornare storage.ts per usare Prisma
- [ ] Test completo migrazione dati

### 9.2 Features Avanzate Dashboard

**Filtri e Ricerca**:
- [ ] Filtro per seniority (Junior/Senior)
- [ ] Filtro per esito (ASSUMI/RISERVA/NO)
- [ ] Filtro per range score (es. 70-85)
- [ ] Filtro per data (range)
- [ ] Ricerca per nome/email
- [ ] Filtro per store

**Export Dati**:
- [ ] Export CSV lista candidati
- [ ] Export PDF singola candidatura
- [ ] Selezione multipla per export batch

**Analytics**:
- [ ] Statistiche aggregate (avg score per seniority)
- [ ] Distribuzione esiti (torta/bar chart)
- [ ] Trend temporale (candidature per settimana)
- [ ] Top flag più frequenti

### 9.3 Auto-Score Avanzato per Testi

**AI-Enhanced Scoring** (opzionale):
- [ ] Integrazione OpenAI/Anthropic API
- [ ] Prompt engineering per valutazione risposte aperte
- [ ] Score suggerito + confidence level
- [ ] HR può confermare/modificare score AI
- [ ] Audit trail: score AI vs HR override

### 9.4 Multi-Tenancy

**Per catene multi-store**:
- [ ] Tabella `organizations` / `stores`
- [ ] Associazione candidature a store
- [ ] Permessi HR per store (role-based access)
- [ ] Dashboard filtrata per store manager
- [ ] Dashboard globale per HR corporate

---

## 🎯 FASE 10: MAINTENANCE E EVOLUZIONE

### 10.1 Monitoring

- [ ] Setup error tracking (Sentry)
- [ ] Analytics utenti (Plausible, Simple Analytics)
- [ ] Monitoring performance (Vercel Analytics)
- [ ] Alerting su errori critici

### 10.2 Iterazione Questionari

**Processo di aggiornamento**:
- [ ] Versionare questionari (v1, v2, v3)
- [ ] Mantenere backward compatibility
- [ ] A/B testing nuove domande
- [ ] Raccolta feedback HR sull'efficacia

### 10.3 Training e Onboarding

**Per HR Team**:
- [ ] Video tutorial dashboard
- [ ] FAQ e troubleshooting
- [ ] Best practices interpretazione score
- [ ] Sessioni training live

**Per Store Manager**:
- [ ] Guida uso base dashboard
- [ ] Come inoltrare link candidati
- [ ] Come leggere report

---

## 📊 METRICHE DI SUCCESSO

### KPI Tecnici
- [ ] Tempo compilazione medio candidato: <15 min
- [ ] Tasso completamento form: >80%
- [ ] Uptime sistema: >99%
- [ ] Tempo caricamento dashboard: <2s

### KPI Business
- [ ] Riduzione tempo screening CV: -50%
- [ ] Aumento qualità candidati selezionati: +30%
- [ ] Tasso assunzione da shortlist: >60%
- [ ] Soddisfazione HR con tool: >4/5

---

## 🔧 STACK TECNOLOGICO FINALE

### Frontend
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Inline styles → Tailwind CSS (upgrade opzionale)
- **Forms**: React controlled components

### Backend
- **Runtime**: Node.js 18+
- **API**: Next.js API Routes (serverless)
- **Scoring**: Custom algorithm (lib/scoring.ts)

### Storage
- **MVP**: File system (data/submissions.json)
- **Production**: PostgreSQL + Prisma ORM
- **Alternative**: Supabase, MongoDB

### Auth (produzione)
- **Library**: NextAuth.js / Auth.js
- **Provider**: Email magic link, Credentials, OAuth

### Deploy
- **Platform**: Vercel (raccomandato)
- **Alternative**: Railway, Render, Fly.io
- **CI/CD**: GitHub Actions (opzionale)

---

## ⚠️ ATTENZIONI E BEST PRACTICES

### Sicurezza
- [ ] Validazione input lato server (mai fidarsi del client)
- [ ] Sanitizzazione dati prima del salvataggio
- [ ] Rate limiting API submit (anti-spam)
- [ ] HTTPS obbligatorio in produzione
- [ ] Protezione dashboard HR (autenticazione robusta)
- [ ] Audit log per modifiche HR

### Performance
- [ ] Lazy loading componenti pesanti
- [ ] Pagination lista candidati (se >100)
- [ ] Caching read-only data
- [ ] Ottimizzazione bundle size
- [ ] Image optimization (se presenti avatar)

### GDPR / Privacy
- [ ] Informativa privacy visibile e chiara
- [ ] Consenso esplicito candidato
- [ ] Data retention policy (es. 12 mesi)
- [ ] Right to erasure (cancellazione dati)
- [ ] Access control dashboard HR
- [ ] Audit log accessi dati sensibili
- [ ] Crittografia dati sensibili a riposo

### UX
- [ ] Messaggi errore chiari e actionable
- [ ] Loading states per operazioni async
- [ ] Conferme visive azioni completate
- [ ] Accessibilità (WCAG 2.1 AA)
- [ ] Mobile-first design
- [ ] Progressive disclosure (non sovraccarico info)

---

## 📅 TIMELINE STIMATA

### Sprint 1 (5-7 giorni) - MVP Base
- Fase 1: Setup progetto
- Fase 2: Questionari e scoring
- Fase 3: Portal candidati
- Fase 4: API e storage
- Fase 5: Dashboard HR base

### Sprint 2 (3-4 giorni) - Testing e Deploy
- Fase 6: Testing completo
- Fase 7: Documentazione
- Fase 8: Deploy MVP

### Sprint 3 (5-7 giorni) - Produzione
- Fase 9: Upgrade database
- Fase 9: Features avanzate
- Fase 9: Auth e permessi

### Ongoing - Maintenance
- Fase 10: Monitoring
- Fase 10: Iterazioni
- Fase 10: Training

**Timeline totale MVP**: 2-3 settimane
**Timeline produzione completa**: 4-6 settimane

---

## 🚀 QUICK START

### Comandi Rapidi

```bash
# 1. Setup iniziale
npx create-next-app@latest retail-hr-assessment --ts --app
cd retail-hr-assessment

# 2. Creare struttura cartelle
mkdir -p app/api/submit app/api/hr/review app/candidate app/hr lib data

# 3. Creare file vuoto submissions
echo "[]" > data/submissions.json

# 4. Copiare codice da documento (tutti i file .ts e .tsx)

# 5. Installare dipendenze (se necessario)
npm install

# 6. Avviare dev server
npm run dev

# 7. Testare URLs
# http://localhost:3000/candidate/junior
# http://localhost:3000/candidate/senior
# http://localhost:3000/hr
```

---

## 📞 SUPPORTO E RISORSE

### Link Utili
- Next.js Docs: https://nextjs.org/docs
- TypeScript Handbook: https://www.typescriptlang.org/docs
- Vercel Deploy: https://vercel.com/docs
- Prisma Docs: https://www.prisma.io/docs

### Troubleshooting Comuni
- **Errore "Module not found"**: verificare import paths
- **API non risponde**: controllare route.ts naming
- **Dati non persistono**: verificare permessi file data/
- **Build fallisce**: controllare TypeScript errors

---

## ✅ CHECKLIST LANCIO

### Pre-Launch
- [ ] Tutti i test passano
- [ ] Build produzione senza errori
- [ ] Documentazione completa
- [ ] Backup strategia definita
- [ ] Rollback plan pronto

### Launch Day
- [ ] Deploy su produzione
- [ ] Smoke test end-to-end
- [ ] Comunicazione URLs a stakeholder
- [ ] Monitoring attivo
- [ ] Support channel disponibile

### Post-Launch
- [ ] Raccogliere feedback primi utenti
- [ ] Monitorare metriche chiave
- [ ] Risolvere bug critici entro 24h
- [ ] Pianificare iterazione successiva

---

**Documento creato il**: 2025-12-16
**Ultima revisione**: 2025-12-16
**Versione**: 1.0
**Owner**: HR Tech Team
