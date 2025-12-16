# Getting Started - HR Assessment System

Benvenuto nel progetto **HR Assessment System**!

Questa guida ti aiuterà a orientarti nel progetto e iniziare lo sviluppo.

---

## 📚 Documentazione Disponibile

### 1️⃣ Prima Lettura (20 minuti)

**README.md** - Overview generale progetto
- Caratteristiche principali
- Struttura progetto
- Quick commands

**EXECUTIVE_SUMMARY_PROGETTO_HR.md** - Per Management
- Obiettivi e ROI
- Architettura sistema
- Timeline e deliverables

### 2️⃣ Setup Pratico (30 minuti)

**QUICK_START_GUIDE.md** - Setup in 10 minuti
- Comandi setup immediato
- File da creare
- Testing rapido
- Troubleshooting

### 3️⃣ Implementazione Dettagliata (1-2 ore)

**ROADMAP_SISTEMA_VALUTAZIONE_CANDIDATI_HR.md** - Roadmap completa
- 10 fasi sviluppo dettagliate
- Checklist per ogni fase
- Best practices
- Timeline estimata

### 4️⃣ Task Management

**TODO.md** - Lista task operative
- Setup iniziale
- Implementazione MVP
- Testing & Deploy
- Upgrade produzione

---

## 🚀 Il Tuo Primo Giorno

### Mattina (2-3 ore)

1. **Lettura documentazione** (1 ora)
   - [ ] Leggi README.md
   - [ ] Sfoglia Executive Summary
   - [ ] Review Quick Start Guide

2. **Setup ambiente** (30 min)
   - [ ] Verifica Node.js 18+ installato
   - [ ] Verifica npm/yarn funzionante
   - [ ] Installa VS Code (se non presente)
   - [ ] Installa estensioni consigliate (vedi sotto)

3. **Setup progetto** (1 ora)
   - [ ] Segui Quick Start Guide
   - [ ] Crea progetto Next.js
   - [ ] Verifica `npm run dev` funziona

### Pomeriggio (3-4 ore)

4. **Prima implementazione** (2 ore)
   - [ ] Crea `lib/questionnaires.ts`
   - [ ] Crea `lib/scoring.ts`
   - [ ] Testa logica scoring

5. **Primo form** (1-2 ore)
   - [ ] Crea portal candidati base
   - [ ] Implementa form Junior
   - [ ] Test compilazione e submit

6. **Review & Planning** (30 min)
   - [ ] Review codice scritto
   - [ ] Aggiorna TODO.md con progressi
   - [ ] Pianifica giorno successivo

---

## 🎯 Milestone Chiave

### Settimana 1
**Obiettivo**: MVP Backend + Portal Candidati

- [ ] Questionari completi (15 Junior + 25 Senior)
- [ ] Scoring engine funzionante
- [ ] Portal candidati con validazione
- [ ] API submit funzionante

### Settimana 2
**Obiettivo**: Dashboard HR + Testing

- [ ] Dashboard HR lista candidature
- [ ] Dettaglio candidatura con insights
- [ ] Override HR funzionante
- [ ] Testing completo end-to-end

### Settimana 3
**Obiettivo**: Deploy & Launch

- [ ] Deploy Vercel produzione
- [ ] Documentazione finale
- [ ] Training HR team
- [ ] Soft launch pilota

---

## 🛠️ Setup Ambiente Consigliato

### VS Code Extensions

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "ms-vscode.vscode-typescript-next",
    "usernamehw.errorlens",
    "christian-kohler.path-intellisense"
  ]
}
```

### Package.json (quando crei progetto Next.js)

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit"
  }
}
```

---

## 📂 Struttura File da Creare

Quando inizi l'implementazione, segui questo ordine:

### 1. Business Logic (lib/)
```
lib/
├── questionnaires.ts    # PRIMA - Definizioni questionari
├── scoring.ts           # SECONDA - Algoritmo scoring
├── storage.ts           # TERZA - Persistenza dati
└── hrInsights.ts        # QUARTA - Semafori e insights
```

### 2. API Routes (app/api/)
```
app/api/
├── submit/
│   └── route.ts         # QUINTA - Endpoint submit candidatura
└── hr/review/
    └── route.ts         # SESTA - Endpoint HR override
```

### 3. Frontend Pages (app/)
```
app/
├── candidate/[type]/
│   └── page.tsx         # SETTIMA - Portal candidati
└── hr/
    ├── page.tsx         # OTTAVA - Lista candidature
    └── [id]/
        ├── page.tsx     # NONA - Dettaglio candidatura
        └── HRReviewForm.tsx  # DECIMA - Form override HR
```

---

## 🧪 Testing Strategy

### Unit Tests (da implementare successivamente)
- Algoritmo scoring
- Validazione input
- Keyword matching testi

### Integration Tests
- API submit → storage
- API review → update
- Form → API → storage

### E2E Tests
- Flusso completo candidato Junior
- Flusso completo candidato Senior
- Flusso HR review

---

## 🔍 Debug Tips

### Problemi Comuni

**1. Import non trovati**
```bash
# Verifica tsconfig.json paths
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./app/*", "./lib/*"]
    }
  }
}
```

**2. Data non persiste**
```bash
# Verifica file esista
cat data/submissions.json

# Se vuoto, ricrea
echo "[]" > data/submissions.json
```

**3. Score sempre uguale**
```bash
# Debug scoring in console
console.log('Answers:', answers);
console.log('Area scores:', areaScores);
console.log('Total:', totalScore);
```

---

## 📞 Supporto

### Risorse Interne
- **Documentazione**: Tutti i .md file in questa cartella
- **TODO**: Checklist operativa

### Risorse Esterne
- [Next.js Docs](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Vercel Guides](https://vercel.com/guides)

---

## ✅ Checklist Prima di Committare

Prima di ogni commit, verifica:

- [ ] `npm run build` passa senza errori
- [ ] Nessun console.log dimenticato
- [ ] Codice formattato (Prettier)
- [ ] Import organizzati
- [ ] Commento se logica complessa
- [ ] Update TODO.md con progressi

---

## 🎉 Next Steps

1. **Leggi** README.md per overview
2. **Segui** Quick Start Guide per setup
3. **Consulta** Roadmap per implementazione
4. **Aggiorna** TODO.md con progressi

**Buon lavoro!** 🚀

---

**Documento**: Getting Started
**Versione**: 1.0
**Data**: 2025-12-16
