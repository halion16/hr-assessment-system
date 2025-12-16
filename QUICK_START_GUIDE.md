# Quick Start Guide - Sistema Valutazione Candidati HR

## 🚀 START IN 10 MINUTI

### Step 1: Setup Progetto (2 minuti)

```bash
# Crea nuovo progetto Next.js
npx create-next-app@latest retail-hr-assessment --ts --app --no-eslint
cd retail-hr-assessment
```

Quando richiesto:
- ✅ TypeScript: **Yes**
- ✅ ESLint: **No** (o Yes, a tua scelta)
- ✅ Tailwind CSS: **No** (usiamo inline styles)
- ✅ src/ directory: **No**
- ✅ App Router: **Yes**
- ✅ Import alias: **No**

### Step 2: Struttura Cartelle (1 minuto)

```bash
# Crea struttura completa
mkdir -p app/api/submit
mkdir -p app/api/hr/review
mkdir -p app/candidate
mkdir -p app/hr
mkdir -p lib
mkdir -p data

# Crea file storage iniziale
echo "[]" > data/submissions.json
```

### Step 3: Copia File Codice (5 minuti)

Il documento **Perfetto.txt** contiene tutto il codice. Copia i seguenti file nell'ordine:

#### File da creare:

1. **lib/questionnaires.ts** (riga 2155-2816 nel documento)
2. **lib/scoring.ts** (riga 766-870)
3. **lib/storage.ts** (riga 1836-1905)
4. **lib/hrInsights.ts** (riga 1942-1967)
5. **app/api/submit/route.ts** (riga 926-961)
6. **app/api/hr/review/route.ts** (riga 1908-1939)
7. **app/candidate/[type]/page.tsx** (riga 965-1125 + validazione riga 1970-1999)
8. **app/hr/page.tsx** (riga 1131-1174 + modifiche riga 2003-2026)
9. **app/hr/[id]/page.tsx** (riga 1177-1238 + modifiche riga 2029-2057 + form riga 2116-2118)
10. **app/hr/[id]/HRReviewForm.tsx** (riga 2060-2114)

### Step 4: Avvia Server (1 minuto)

```bash
npm run dev
```

Apri browser su:
- **Junior**: http://localhost:3000/candidate/junior
- **Senior**: http://localhost:3000/candidate/senior
- **Dashboard HR**: http://localhost:3000/hr

### Step 5: Test Rapido (1 minuto)

1. Vai su `/candidate/junior`
2. Compila form (puoi anche solo i campi required)
3. Submit
4. Vai su `/hr` → vedi candidatura
5. Click su nome → dettaglio completo

---

## 📋 CHECKLIST SETUP

### Prerequisiti
- [ ] Node.js 18+ installato
- [ ] npm o yarn funzionante
- [ ] Editor (VS Code raccomandato)

### Installazione
- [ ] Progetto Next.js creato
- [ ] Struttura cartelle pronta
- [ ] Tutti i file .ts/.tsx copiati
- [ ] data/submissions.json esiste

### Verifica Funzionamento
- [ ] `npm run dev` parte senza errori
- [ ] Form junior carica correttamente
- [ ] Form senior carica correttamente
- [ ] Submit salva dati
- [ ] Dashboard HR visualizza lista
- [ ] Dettaglio candidatura funziona
- [ ] Override HR salva modifiche

---

## 🎯 FILE ESSENZIALI OVERVIEW

### lib/questionnaires.ts
**Cosa contiene**: Definizione completa 15 domande Junior + 25 domande Senior

**Struttura**:
```typescript
export const questionnaires = {
  junior: {
    id: "retail_uomo_junior_v2",
    areas: [
      { id: "sales_attitude", label: "...", weight: 20 },
      // ... 7 aree totali
    ],
    questions: [
      // 15 domande con type: likert_1_5 | single_choice | text
    ]
  },
  senior: {
    // ... 25 domande
  }
}
```

### lib/scoring.ts
**Cosa contiene**: Algoritmo calcolo score 0-100 + raccomandazione + flag

**Funzione principale**:
```typescript
scoreSubmission(
  questionnaire: Questionnaire,
  answers: Record<string, any>
) → {
  totalScore: 0-100,
  areaScores: {...},
  flags: string[],
  recommendation: "ASSUMI" | "RISERVA" | "NO"
}
```

### lib/storage.ts
**Cosa contiene**: CRUD operazioni su data/submissions.json

**Funzioni**:
- `saveSubmission()` - Salva nuova candidatura
- `listSubmissions()` - Lista tutte
- `getSubmission(id)` - Dettaglio singola
- `updateSubmission(id, patch)` - Update (per HR override)

### lib/hrInsights.ts
**Cosa contiene**: Helper per semafori e top insights

**Funzioni**:
- `areaTrafficLight(avg)` - Calcola colore semaforo
- `topAreas(q, scores, n)` - Top N strengths/gaps

---

## 🔧 CUSTOMIZZAZIONE RAPIDA

### 1. Modificare Soglie Decisione

**File**: `lib/scoring.ts`

```typescript
// Riga ~858-862
const recommendation =
  isJunior
    ? totalScore >= 80 ? "ASSUMI" : totalScore >= 65 ? "RISERVA" : "NO"
    : totalScore >= 85 ? "ASSUMI" : totalScore >= 75 ? "RISERVA" : "NO";
```

**Cambia valori**: 80, 65, 85, 75 a tua scelta.

### 2. Aggiungere/Rimuovere Domande

**File**: `lib/questionnaires.ts`

**Per aggiungere domanda**:
```typescript
questions: [
  // ... domande esistenti
  {
    id: "j_q16", // ID univoco
    areaId: "teamwork", // Area di appartenenza
    type: "likert_1_5",
    text: "La tua nuova domanda?",
    required: true
  }
]
```

**Nota**: Verifica che somma pesi aree = 100.

### 3. Modificare Pesi Aree

**File**: `lib/questionnaires.ts`

```typescript
areas: [
  { id: "sales_attitude", label: "Vendita", weight: 25 }, // era 20
  { id: "customer_mgmt", label: "Cliente", weight: 20 },
  { id: "motivation_fit", label: "Motivazione", weight: 10 }, // era 15
  // ... SOMMA DEVE = 100
]
```

### 4. Cambiare Colori Semaforo

**File**: `lib/hrInsights.ts`

```typescript
export function areaTrafficLight(avg1to5: number) {
  if (avg1to5 >= 4.0) return "green";   // Cambia 4.0
  if (avg1to5 >= 3.0) return "yellow";  // Cambia 3.0
  return "red";
}
```

### 5. Aggiungere Flag Personalizzati

**File**: `lib/questionnaires.ts` (nelle opzioni single_choice)

```typescript
options: [
  {
    id: "a",
    label: "Opzione problematica",
    score: 1,
    flags: ["il_mio_flag_custom"] // Aggiungi qui
  }
]
```

**Visualizzazione**: Flag appare automaticamente in dashboard HR.

---

## 🐛 TROUBLESHOOTING

### Errore: "Module not found"

**Causa**: Import path errato
**Fix**: Verifica che file esistano e path siano corretti

```typescript
// Corretto
import { questionnaires } from "@/lib/questionnaires";

// Sbagliato
import { questionnaires } from "../lib/questionnaires";
```

### Errore: "Cannot read property 'id'"

**Causa**: Parametro [type] o [id] non passato correttamente
**Fix**: Verifica che cartelle si chiamino `[type]` e `[id]` (con parentesi quadre)

### Dati non salvano

**Causa**: Permessi file o path errato
**Fix**:
```bash
# Verifica file esista
cat data/submissions.json

# Verifica permessi
chmod 666 data/submissions.json

# Ricrea se necessario
echo "[]" > data/submissions.json
```

### Build produzione fallisce

**Causa**: TypeScript errors o import dinamici
**Fix**:
```bash
# Controlla errori TypeScript
npm run build

# Se dynamic import, aggiungi in next.config.ts:
// experimental: { serverActions: true }
```

### Dashboard HR vuota

**Causa**: File submissions.json vuoto o nessuna candidatura
**Fix**: Compila almeno 1 form candidato prima di aprire `/hr`

---

## 📦 COMANDI UTILI

### Sviluppo
```bash
npm run dev          # Avvia dev server (hot reload)
npm run build        # Build produzione
npm run start        # Avvia produzione locale
npm run lint         # Lint codice (se eslint attivo)
```

### Debug
```bash
# Visualizza contenuto storage
cat data/submissions.json | jq '.'  # (richiede jq installato)

# Oppure
node -e "console.log(JSON.stringify(require('./data/submissions.json'), null, 2))"

# Count candidature
node -e "console.log(require('./data/submissions.json').length)"
```

### Backup
```bash
# Backup manuale dati
cp data/submissions.json data/submissions.backup.$(date +%Y%m%d).json

# Restore
cp data/submissions.backup.20231216.json data/submissions.json
```

---

## 🚀 DEPLOY VERCEL (5 MINUTI)

### Step 1: Push su GitHub

```bash
# Inizializza git (se non già fatto)
git init
git add .
git commit -m "Initial commit - HR assessment system"

# Crea repo su GitHub e push
git remote add origin https://github.com/tuo-username/retail-hr.git
git push -u origin main
```

### Step 2: Deploy su Vercel

1. Vai su https://vercel.com
2. Click "New Project"
3. Importa repo GitHub
4. Configurazione:
   - Framework: **Next.js**
   - Build Command: `npm run build`
   - Output Directory: `.next`
5. Click "Deploy"

### Step 3: Configurazione Post-Deploy

**IMPORTANTE**: `data/submissions.json` su Vercel è read-only (serverless).

**Opzione A - Vercel KV (storage)**:
```bash
npm install @vercel/kv

# Modifica lib/storage.ts per usare KV
# Segui: https://vercel.com/docs/storage/vercel-kv
```

**Opzione B - Supabase (database)**:
```bash
npm install @supabase/supabase-js

# Setup Supabase e migra storage
# Segui: https://supabase.com/docs
```

**Opzione C - Deploy su VPS** (Railway, Render, Fly.io):
- File system persistente
- Nessuna modifica codice necessaria

---

## 📊 DEMO DATA

### Crea Candidature Test

**Script Node.js** (salva come `scripts/seed.js`):

```javascript
const fs = require('fs');
const crypto = require('crypto');

const demoSubmissions = [
  {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    seniority: "junior",
    questionnaireId: "retail_uomo_junior_v2",
    meta: {
      fullName: "Mario Rossi",
      email: "mario.rossi@example.com",
      phone: "+39 333 1234567",
      store: "Milano Centro"
    },
    answers: {
      j_q1: "Mi piace il contatto con i clienti e lo stile classico",
      j_q2: "c",
      j_q3: "d",
      j_q4: "b",
      j_q5: 4,
      j_q6: 5,
      j_q7: "b",
      j_q8: "Ho ascoltato il cliente insoddisfatto e trovato una soluzione",
      j_q9: "c",
      j_q10: 5,
      j_q11: 5,
      j_q12: "b",
      j_q13: "c",
      j_q14: 4,
      j_q15: "b"
    },
    scoring: {
      totalScore: 85.5,
      areaScores: {
        sales_attitude: { rawAvg1to5: 4.3, weighted: 17.2 },
        customer_mgmt: { rawAvg1to5: 4.7, weighted: 18.8 },
        motivation_fit: { rawAvg1to5: 4.0, weighted: 12.0 },
        coachability: { rawAvg1to5: 5.0, weighted: 15.0 },
        operations: { rawAvg1to5: 5.0, weighted: 10.0 },
        stress: { rawAvg1to5: 4.5, weighted: 9.0 },
        teamwork: { rawAvg1to5: 5.0, weighted: 10.0 }
      },
      flags: [],
      recommendation: "ASSUMI"
    }
  }
];

fs.writeFileSync('data/submissions.json', JSON.stringify(demoSubmissions, null, 2));
console.log('✅ Demo data created!');
```

**Esegui**:
```bash
node scripts/seed.js
```

---

## 🎓 PROSSIMI PASSI

### Immediate (Oggi)
1. ✅ Setup progetto completato
2. ✅ Test locale funzionante
3. ✅ Prima candidatura test creata

### Questa Settimana
1. [ ] Personalizza questionari (se necessario)
2. [ ] Testa tutti i flussi
3. [ ] Deploy su Vercel/Railway
4. [ ] Condividi link con 2-3 colleghi HR per feedback

### Prossimo Mese
1. [ ] Raccolta feedback utenti
2. [ ] Iterazione domande
3. [ ] Aggiungi features (filtri, export)
4. [ ] Migra a database (se volume alto)

---

## 📚 RISORSE UTILI

### Documentazione
- [Next.js App Router](https://nextjs.org/docs/app)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Vercel Deploy](https://vercel.com/docs/deployments/overview)

### Community
- [Next.js Discord](https://discord.gg/nextjs)
- [Stack Overflow - Next.js](https://stackoverflow.com/questions/tagged/next.js)

### Tools
- [VS Code](https://code.visualstudio.com/) - Editor raccomandato
- [Postman](https://www.postman.com/) - Test API
- [jq](https://stedolan.github.io/jq/) - JSON processor CLI

---

## ✅ CHECKLIST FINALE

### Setup Completato
- [ ] Progetto Next.js creato
- [ ] Tutti i file copiati
- [ ] `npm run dev` funziona
- [ ] Form candidati caricano
- [ ] Dashboard HR carica
- [ ] Submit salva dati
- [ ] Score calcolato correttamente

### Testing Base
- [ ] Compilato form junior completo
- [ ] Compilato form senior completo
- [ ] Verificato score in dashboard
- [ ] Testato override HR
- [ ] Verificato semafori e flag

### Pronto per Condivisione
- [ ] Deploy effettuato
- [ ] URLs funzionanti
- [ ] Testato su mobile
- [ ] Documentazione pronta
- [ ] Team HR informato

---

**Hai domande?** Consulta la [Roadmap Completa](./ROADMAP_SISTEMA_VALUTAZIONE_CANDIDATI_HR.md) per dettagli approfonditi.

**Tutto funziona?** Ottimo! Ora puoi iniziare a personalizzare e iterare in base al feedback degli utenti.

---

**Documento**: Quick Start Guide
**Versione**: 1.0
**Aggiornato**: 2025-12-16
