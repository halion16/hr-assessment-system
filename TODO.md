# TODO - HR Assessment System

## 🎯 Prossimi Step

### Setup Iniziale
- [ ] Leggere Quick Start Guide completa
- [ ] Leggere Executive Summary
- [ ] Review Roadmap con team

### Implementazione MVP (Settimana 1-2)

#### Fase 1: Setup Progetto
- [ ] Creare progetto Next.js in cartella `src/`
- [ ] Configurare TypeScript
- [ ] Creare struttura cartelle (app, lib, data)
- [ ] Inizializzare Git

#### Fase 2: Questionari e Scoring
- [ ] Creare `lib/questionnaires.ts` (15 Junior + 25 Senior)
- [ ] Creare `lib/scoring.ts` (algoritmo 0-100)
- [ ] Creare `lib/storage.ts` (CRUD file JSON)
- [ ] Creare `lib/hrInsights.ts` (semafori + top insights)
- [ ] Testing logica scoring

#### Fase 3: Portal Candidati
- [ ] Creare `app/candidate/[type]/page.tsx`
- [ ] Implementare form dinamico da JSON
- [ ] Validazione campi required
- [ ] Gestione invio + conferma
- [ ] Testing completo (Junior + Senior)

#### Fase 4: API Backend
- [ ] Creare `app/api/submit/route.ts`
- [ ] Validazione input server-side
- [ ] Integrazione scoring engine
- [ ] Salvataggio storage
- [ ] Creare `app/api/hr/review/route.ts` (override HR)
- [ ] Testing API (Postman/Thunder Client)

#### Fase 5: Dashboard HR
- [ ] Creare `app/hr/page.tsx` (lista candidature)
- [ ] Implementare tabella con score/semafori
- [ ] Creare `app/hr/[id]/page.tsx` (dettaglio)
- [ ] Implementare insights automatici (top 3 strengths/gaps)
- [ ] Creare `app/hr/[id]/HRReviewForm.tsx` (override)
- [ ] Testing dashboard completo

### Testing & QA (Settimana 3)
- [ ] Test end-to-end completo
- [ ] Test edge cases (score min/max, molti flag)
- [ ] Test responsive mobile
- [ ] Test validazione form
- [ ] Test override HR
- [ ] Verifica GDPR compliance

### Deploy MVP (Settimana 3)
- [ ] Setup Vercel account
- [ ] Collegare repository GitHub
- [ ] Configurare environment variables (se necessario)
- [ ] Deploy staging
- [ ] Test produzione
- [ ] Deploy production
- [ ] Documentare URLs

### Post-Deploy
- [ ] Training HR team (2 ore)
- [ ] Soft launch (2-3 store pilota)
- [ ] Raccolta feedback
- [ ] Iterazione questionari (se necessario)

## 🚀 Upgrade Produzione (Mese 2+)

### Database Migration
- [ ] Setup Supabase/Neon (Postgres)
- [ ] Installare Prisma ORM
- [ ] Definire schema database
- [ ] Script migrazione da JSON
- [ ] Aggiornare `lib/storage.ts`
- [ ] Testing migrazione

### Autenticazione
- [ ] Installare NextAuth.js
- [ ] Configurare provider (email/OAuth)
- [ ] Proteggere routes `/hr/*`
- [ ] Gestire ruoli (admin, viewer)
- [ ] Testing auth flow

### Features Avanzate
- [ ] Filtri dashboard (seniority, score, data, store)
- [ ] Ricerca candidati (nome, email)
- [ ] Export CSV lista candidati
- [ ] Export PDF singola candidatura
- [ ] Analytics aggregate (avg score, distribuzione esiti)
- [ ] Grafici trend temporale

### AI Enhancement
- [ ] Setup OpenAI API
- [ ] Scoring AI per risposte aperte
- [ ] Score suggerito + confidence
- [ ] HR review AI suggestions
- [ ] A/B testing AI vs keyword-based

## 📝 Note

### Priorità Alta
- Setup progetto e questionari
- Portal candidati funzionante
- Scoring automatico accurato
- Dashboard HR base

### Priorità Media
- Deploy produzione
- Testing completo
- Documentazione
- Training HR

### Priorità Bassa (Nice to Have)
- Analytics avanzate
- AI scoring
- Multi-tenancy
- Export PDF avanzato

---

**Ultima revisione**: 2025-12-16
**Owner**: Tech Team
