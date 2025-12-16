# HR Assessment System
## Sistema di Valutazione Candidati Retail Uomo Classico/Semiclassico

Sistema web completo per la valutazione automatica di candidati per posizioni di addetto vendita nel retail abbigliamento uomo.

---

## 📚 Documentazione

### 🚀 Inizia Qui
- **[Quick Start Guide](./QUICK_START_GUIDE.md)** - Setup in 10 minuti
- **[Executive Summary](./EXECUTIVE_SUMMARY_PROGETTO_HR.md)** - Overview completa per management

### 📋 Approfondimenti
- **[Roadmap Completa](./ROADMAP_SISTEMA_VALUTAZIONE_CANDIDATI_HR.md)** - Guida implementazione dettagliata

---

## 🎯 Caratteristiche Principali

### Portal Candidati
- ✅ Form Junior (15 domande) e Senior (25 domande)
- ✅ Validazione real-time campi obbligatori
- ✅ Invio automatico con scoring

### Sistema Scoring
- ✅ Algoritmo automatico 0-100 con pesi per area
- ✅ 3 tipi domande: Likert (1-5), Multiple Choice, Text (AI-based)
- ✅ Red flags comportamentali automatici
- ✅ Raccomandazione: ASSUMI / RISERVA / NO

### Dashboard HR
- ✅ Lista candidature con semafori 🟢🟡🔴
- ✅ Dettaglio completo con insights automatici
- ✅ Override manuale score/esito
- ✅ Audit trail modifiche HR

---

## 🏗️ Tecnologie

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Storage MVP**: File JSON
- **Storage Production**: PostgreSQL + Prisma
- **Deploy**: Vercel / Railway / Render
- **Auth**: NextAuth.js

---

## 📊 Struttura Progetto

```
hr-assessment-system/
├── README.md                                    # Questo file
├── QUICK_START_GUIDE.md                         # Guida setup rapido
├── EXECUTIVE_SUMMARY_PROGETTO_HR.md             # Executive summary
├── ROADMAP_SISTEMA_VALUTAZIONE_CANDIDATI_HR.md  # Roadmap dettagliata
│
├── docs/                                        # Documentazione aggiuntiva
│   ├── api/                                     # API documentation
│   ├── deployment/                              # Guide deploy
│   └── user-guides/                             # Guide utente
│
└── src/                                         # Codice sorgente (da creare)
    ├── app/                                     # Next.js App Router
    │   ├── api/                                 # API routes
    │   │   ├── submit/                          # Submit candidatura
    │   │   └── hr/review/                       # HR override
    │   ├── candidate/[type]/                    # Portal candidati
    │   └── hr/                                  # Dashboard HR
    │       ├── page.tsx                         # Lista
    │       └── [id]/                            # Dettaglio + Override
    ├── lib/                                     # Business logic
    │   ├── questionnaires.ts                    # Definizione questionari
    │   ├── scoring.ts                           # Algoritmo scoring
    │   ├── storage.ts                           # Data persistence
    │   └── hrInsights.ts                        # Semafori e insights
    └── data/                                    # Storage locale
        └── submissions.json                     # Candidature (MVP)
```

---

## 🚀 Quick Start

### 1. Setup Progetto (2 minuti)

```bash
cd /c/Users/localadmin/projects/hr-assessment-system

# Crea progetto Next.js
npx create-next-app@latest src --ts --app --no-eslint
cd src
```

### 2. Crea Struttura (1 minuto)

```bash
mkdir -p app/api/submit
mkdir -p app/api/hr/review
mkdir -p app/candidate
mkdir -p app/hr
mkdir -p lib
mkdir -p data

echo "[]" > data/submissions.json
```

### 3. Copia Codice (5 minuti)

Segui la [Quick Start Guide](./QUICK_START_GUIDE.md) per i file da copiare.

### 4. Avvia (1 minuto)

```bash
npm run dev
```

Apri browser:
- Junior: http://localhost:3000/candidate/junior
- Senior: http://localhost:3000/candidate/senior
- Dashboard HR: http://localhost:3000/hr

---

## 📋 Roadmap Sviluppo

### ✅ Fase 1: MVP Base (Settimana 1-2)
- [ ] Setup progetto Next.js
- [ ] Implementazione questionari (15 Junior + 25 Senior)
- [ ] Sistema scoring automatico
- [ ] Portal candidati con validazione
- [ ] Dashboard HR base

### 🔄 Fase 2: Testing & Deploy (Settimana 3)
- [ ] Testing completo (unit + integration)
- [ ] Documentazione finale
- [ ] Deploy MVP su Vercel
- [ ] Training team HR

### 🎯 Fase 3: Produzione (Mese 2)
- [ ] Migrazione a PostgreSQL + Prisma
- [ ] Autenticazione HR (NextAuth.js)
- [ ] Features avanzate (filtri, export CSV/PDF)
- [ ] Analytics e monitoring

---

## 🎓 Questionari

### Junior (15 domande)

**Aree valutate**:
- Attitudine vendita (20%) - 3 domande
- Gestione cliente (20%) - 3 domande
- Motivazione & fit (15%) - 2 domande
- Educabilità (15%) - 2 domande
- Operatività (10%) - 2 domande
- Stress (10%) - 2 domande
- Teamwork (10%) - 1 domanda

**Soglie**: 80+ ASSUMI | 65-79 RISERVA | <65 NO

### Senior (25 domande)

**Aree valutate**:
- Vendita & chiusura (25%) - 7 domande
- Cliente & fidelizzazione (20%) - 6 domande
- Prodotto & stile (15%) - 5 domande
- Numeri & KPI (15%) - 4 domande
- Leadership (10%) - 2 domande
- Stress (10%) - 1 domanda

**Soglie**: 85+ ASSUMI | 75-84 RISERVA | <75 NO

---

## 📊 ROI Atteso

- ⏱️ Tempo screening CV: **-50%** (da 30min a 15min)
- 📈 Candidati valutati/giorno: **+100%** (da 10 a 20)
- 🎯 Tasso conversione hire: **+30%**
- 💰 ROI breakeven: **3-6 mesi**

---

## 🛠️ Comandi Utili

### Sviluppo
```bash
npm run dev          # Dev server
npm run build        # Build produzione
npm run start        # Avvia produzione
```

### Testing
```bash
npm run test         # Run tests (se configurato)
npm run lint         # Lint code
```

### Deploy
```bash
vercel               # Deploy su Vercel
vercel --prod        # Deploy produzione
```

---

## 📞 Supporto

### Documentazione
- [Next.js Docs](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Vercel Deploy](https://vercel.com/docs)

### Issues
Per segnalare bug o richiedere features, apri un issue nel repository.

---

## 📄 Licenza

Progetto interno - Tutti i diritti riservati

---

## 👥 Contributors

- **Tech Team** - Sviluppo e architettura
- **HR Team** - Requirements e testing

---

**Ultimo aggiornamento**: 2025-12-16
**Versione**: 1.0.0
**Status**: 🚧 In Development
