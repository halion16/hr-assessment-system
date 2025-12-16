// lib/questionnaires.ts
export type Seniority = "junior" | "senior";

export type Area = {
  id: string;
  label: string;
  weight: number; // somma = 100
};

export type Question =
  | {
      id: string;
      areaId: string;
      type: "likert_1_5";
      text: string;
      required?: boolean;
    }
  | {
      id: string;
      areaId: string;
      type: "single_choice";
      text: string;
      required?: boolean;
      options: { id: string; label: string; score: number; flags?: string[] }[];
    }
  | {
      id: string;
      areaId: string;
      type: "text";
      text: string;
      required?: boolean;
      autoScoring?: {
        keywordsPositive: string[];
        keywordsNegative: string[];
        maxScore: 5;
      };
    };

export type Questionnaire = {
  id: string;
  type: Seniority;
  title: string;
  areas: Area[];
  questions: Question[];
};

export const questionnaires: Record<Seniority, Questionnaire> = {
  // =========================
  // JUNIOR (15 domande)
  // =========================
  junior: {
    id: "retail_uomo_junior_v2",
    type: "junior",
    title: "Questionario Attitudinale - Junior (Retail Uomo Classico/Semiclassico)",
    areas: [
      { id: "sales_attitude", label: "Attitudine alla vendita", weight: 20 },
      { id: "customer_mgmt", label: "Gestione cliente & comunicazione", weight: 20 },
      { id: "motivation_fit", label: "Motivazione & fit settore", weight: 15 },
      { id: "coachability", label: "Educabilità & feedback", weight: 15 },
      { id: "operations", label: "Operatività & ordine", weight: 10 },
      { id: "stress", label: "Stress & flessibilità", weight: 10 },
      { id: "teamwork", label: "Teamwork", weight: 10 }
    ],
    questions: [
      // Motivation & fit (2)
      {
        id: "j_q1",
        areaId: "motivation_fit",
        type: "text",
        text: "Perché ti sei candidato/a nel retail abbigliamento uomo classico/semiclassico?",
        required: true,
        autoScoring: {
          keywordsPositive: ["cliente", "consulenza", "stile", "qualità", "immagine", "imparare", "crescita", "eleganza"],
          keywordsNegative: ["qualsiasi", "mi va bene tutto", "solo soldi", "non so"],
          maxScore: 5
        }
      },
      {
        id: "j_q2",
        areaId: "motivation_fit",
        type: "single_choice",
        text: "Cosa ti motiva di più nel ruolo di addetto vendita?",
        required: true,
        options: [
          { id: "a", label: "Solo stabilità/orari: la vendita mi interessa poco", score: 1, flags: ["low_sales_drive"] },
          { id: "b", label: "Relazione col cliente e soddisfazione personale", score: 4 },
          { id: "c", label: "Raggiungere obiettivi e migliorare le performance", score: 5 },
          { id: "d", label: "Mi piace la moda ma non il contatto con le persone", score: 2, flags: ["low_customer_drive"] }
        ]
      },

      // Sales attitude (3)
      {
        id: "j_q3",
        areaId: "sales_attitude",
        type: "single_choice",
        text: "Se un cliente entra e dice 'sto solo guardando', cosa fai?",
        required: true,
        options: [
          { id: "a", label: "Mi allontano e aspetto che mi chiami", score: 1, flags: ["passive"] },
          { id: "b", label: "Saluto, lascio spazio e torno con una domanda semplice dopo poco", score: 4 },
          { id: "c", label: "Propongo subito vari prodotti per convincerlo", score: 2, flags: ["pushy"] },
          { id: "d", label: "Saluto, faccio una domanda aperta e mi metto a disposizione senza pressione", score: 5 }
        ]
      },
      {
        id: "j_q4",
        areaId: "sales_attitude",
        type: "single_choice",
        text: "Il cliente dice 'ci penso': qual è la tua risposta più probabile?",
        required: true,
        options: [
          { id: "a", label: "Ok, arrivederci", score: 1, flags: ["no_followup"] },
          { id: "b", label: "Gli chiedo cosa lo frena e propongo un'alternativa o un confronto", score: 5 },
          { id: "c", label: "Gli offro subito uno sconto per convincerlo", score: 2, flags: ["discount_first"] },
          { id: "d", label: "Insisto a lungo finché non compra", score: 2, flags: ["pushy"] }
        ]
      },
      {
        id: "j_q5",
        areaId: "sales_attitude",
        type: "likert_1_5",
        text: "Quanto ti senti a tuo agio nel proporre un abbinamento (es. camicia/cintura) oltre al capo richiesto?",
        required: true
      },

      // Customer management (3)
      {
        id: "j_q6",
        areaId: "customer_mgmt",
        type: "likert_1_5",
        text: "Quanto ti senti a tuo agio a gestire clienti timidi, frettolosi o indecisi?",
        required: true
      },
      {
        id: "j_q7",
        areaId: "customer_mgmt",
        type: "single_choice",
        text: "Cliente scortese: come ti comporti?",
        required: true,
        options: [
          { id: "a", label: "Rispondo a tono, mi faccio rispettare", score: 1, flags: ["conflict"] },
          { id: "b", label: "Resto professionale, ascolto e porto la conversazione su soluzioni", score: 5 },
          { id: "c", label: "Lo ignoro e passo ad altro", score: 2, flags: ["avoidance"] },
          { id: "d", label: "Chiamo subito il responsabile senza provare a gestire", score: 3 }
        ]
      },
      {
        id: "j_q8",
        areaId: "customer_mgmt",
        type: "text",
        text: "Racconta un episodio (anche non lavorativo) in cui hai gestito una persona insoddisfatta.",
        required: true,
        autoScoring: {
          keywordsPositive: ["ascolto", "calma", "scuse", "soluzione", "alternativa", "accordo", "follow-up"],
          keywordsNegative: ["colpa sua", "non è un mio problema", "impossibile", "me ne sono andato"],
          maxScore: 5
        }
      },

      // Coachability (2)
      {
        id: "j_q9",
        areaId: "coachability",
        type: "single_choice",
        text: "Se il responsabile ti corregge su un errore, come reagisci?",
        required: true,
        options: [
          { id: "a", label: "Mi dà fastidio, preferisco fare a modo mio", score: 1, flags: ["anti_feedback"] },
          { id: "b", label: "Ascolto ma applico solo se mi convince", score: 3 },
          { id: "c", label: "Ascolto, chiedo esempi e applico subito", score: 5 }
        ]
      },
      {
        id: "j_q10",
        areaId: "coachability",
        type: "likert_1_5",
        text: "Quanto ti piace imparare procedure/standard e migliorare con feedback frequenti?",
        required: true
      },

      // Operations (2)
      {
        id: "j_q11",
        areaId: "operations",
        type: "likert_1_5",
        text: "Quanto sei disponibile a svolgere attività operative (riordino, magazzino, piegature)?",
        required: true
      },
      {
        id: "j_q12",
        areaId: "operations",
        type: "single_choice",
        text: "Noti disordine in area vendita mentre ci sono pochi clienti: cosa fai?",
        required: true,
        options: [
          { id: "a", label: "Non è prioritario, lo farà qualcun altro", score: 1, flags: ["low_ownership"] },
          { id: "b", label: "Sistemo rapidamente mantenendo attenzione all'ingresso clienti", score: 5 },
          { id: "c", label: "Sistemo con calma, se entra qualcuno poi vediamo", score: 3 },
          { id: "d", label: "Mi metto in magazzino a riordinare ignorando la sala", score: 2, flags: ["poor_floor_presence"] }
        ]
      },

      // Stress (2)
      {
        id: "j_q13",
        areaId: "stress",
        type: "single_choice",
        text: "Negozio pieno e più clienti insieme: qual è la tua priorità?",
        required: true,
        options: [
          { id: "a", label: "Mi agito e passo da uno all'altro senza criterio", score: 1, flags: ["stress_high"] },
          { id: "b", label: "Gestisco uno per volta e gli altri aspettano in silenzio", score: 2, flags: ["poor_communication"] },
          { id: "c", label: "Comunico i tempi, metto in sicurezza il cliente in prova e do un primo supporto rapido al nuovo", score: 5 }
        ]
      },
      {
        id: "j_q14",
        areaId: "stress",
        type: "likert_1_5",
        text: "Quanto riesci a mantenere calma e gentilezza anche quando sei stanco/a o sotto pressione?",
        required: true
      },

      // Teamwork (1)
      {
        id: "j_q15",
        areaId: "teamwork",
        type: "single_choice",
        text: "Un collega ti chiede aiuto mentre stai finendo un compito: cosa fai?",
        required: true,
        options: [
          { id: "a", label: "Non posso: deve arrangiarsi", score: 1, flags: ["low_teamwork"] },
          { id: "b", label: "Valuto priorità: se posso aiuto subito, altrimenti do un timing chiaro", score: 5 },
          { id: "c", label: "Lo aiuto sempre, anche se lascio incompiuto il mio lavoro", score: 3, flags: ["poor_prioritization"] },
          { id: "d", label: "Chiedo al responsabile cosa fare", score: 4 }
        ]
      }
    ]
  },

  // =========================
  // SENIOR (25 domande)
  // =========================
  senior: {
    id: "retail_uomo_senior_v2",
    type: "senior",
    title: "Questionario Attitudinale - Senior (Retail Uomo Classico/Semiclassico)",
    areas: [
      { id: "sales_closing", label: "Vendita & chiusura", weight: 25 },
      { id: "customer_loyalty", label: "Gestione cliente & fidelizzazione", weight: 20 },
      { id: "product_style", label: "Prodotto & consulenza stile", weight: 15 },
      { id: "kpi", label: "Numeri & KPI", weight: 15 },
      { id: "leadership", label: "Team & leadership", weight: 10 },
      { id: "stress", label: "Stress & problem solving", weight: 10 },
      { id: "compliance", label: "Affidabilità & compliance", weight: 5 }
    ],
    questions: [
      // Vendita & chiusura (7)
      {
        id: "s_q1",
        areaId: "sales_closing",
        type: "text",
        text: "Descrivi il tuo processo di vendita dall'ingresso del cliente alla chiusura (step).",
        required: true,
        autoScoring: {
          keywordsPositive: ["domande", "bisogno", "occasione", "budget", "prova", "alternative", "chiusura", "follow-up", "abbinamento"],
          keywordsNegative: ["vado a sentimento", "spingo", "sconto subito", "improvviso"],
          maxScore: 5
        }
      },
      {
        id: "s_q2",
        areaId: "sales_closing",
        type: "single_choice",
        text: "Cliente: 'Ci penso'. Qual è la tua prossima mossa più efficace?",
        required: true,
        options: [
          { id: "a", label: "Ok, quando vuole", score: 1, flags: ["no_followup"] },
          { id: "b", label: "Chiedo cosa lo frena e provo a rimuovere l'ostacolo con opzioni/valore", score: 5 },
          { id: "c", label: "Sconto immediato", score: 2, flags: ["discount_first"] },
          { id: "d", label: "Pressione fino alla decisione", score: 2, flags: ["pushy"] }
        ]
      },
      {
        id: "s_q3",
        areaId: "sales_closing",
        type: "single_choice",
        text: "Come aumenti il ticket medio senza risultare invadente?",
        required: true,
        options: [
          { id: "a", label: "Propongo sempre extra a prescindere", score: 2, flags: ["generic_upsell"] },
          { id: "b", label: "Propongo solo se coerente con occasione/fit e spiego il valore", score: 5 },
          { id: "c", label: "Non faccio upsell: se vuole me lo chiede", score: 1, flags: ["no_upsell"] },
          { id: "d", label: "Upsell solo con promo/sconti", score: 2, flags: ["discount_first"] }
        ]
      },
      {
        id: "s_q4",
        areaId: "sales_closing",
        type: "likert_1_5",
        text: "Quanto sei efficace nel convertire un cliente indeciso in prova prodotto?",
        required: true
      },
      {
        id: "s_q5",
        areaId: "sales_closing",
        type: "single_choice",
        text: "Cliente confronta online: 'Su internet costa meno'. Cosa fai?",
        required: true,
        options: [
          { id: "a", label: "Allineo subito il prezzo (o ci provo)", score: 2, flags: ["price_only"] },
          { id: "b", label: "Spiego differenze (servizio, fit, assistenza, qualità) e verifico condizioni/pari prodotto", score: 5 },
          { id: "c", label: "Dico che qui è così e basta", score: 1, flags: ["rigid"] },
          { id: "d", label: "Lo lascio andare", score: 1, flags: ["give_up"] }
        ]
      },
      {
        id: "s_q6",
        areaId: "sales_closing",
        type: "single_choice",
        text: "Vendita outfit: qual è la sequenza migliore?",
        required: true,
        options: [
          { id: "a", label: "Mostro subito tanti prodotti", score: 2, flags: ["no_discovery"] },
          { id: "b", label: "Scoperta bisogno → 2 opzioni → prova → rifiniture/accessori → chiusura", score: 5 },
          { id: "c", label: "Parto dal prezzo e poi vedo", score: 2, flags: ["price_first"] },
          { id: "d", label: "Lascio scegliere al cliente e commento dopo", score: 2, flags: ["passive"] }
        ]
      },
      {
        id: "s_q7",
        areaId: "sales_closing",
        type: "text",
        text: "Racconta una vendita complessa (cosa è successo e come hai chiuso).",
        required: true,
        autoScoring: {
          keywordsPositive: ["obiezione", "soluzione", "alternativa", "prova", "valore", "fiducia", "chiusura", "follow-up"],
          keywordsNegative: ["sconto", "pressione", "mi sono arreso", "cliente difficile e basta"],
          maxScore: 5
        }
      },

      // Cliente & fidelizzazione (6)
      {
        id: "s_q8",
        areaId: "customer_loyalty",
        type: "likert_1_5",
        text: "Quanto lavori su fidelizzazione (preferenze cliente, ricontatto, inviti, post-vendita)?",
        required: true
      },
      {
        id: "s_q9",
        areaId: "customer_loyalty",
        type: "single_choice",
        text: "Cliente abituale: come gestisci l'accoglienza?",
        required: true,
        options: [
          { id: "a", label: "Lo tratto come tutti, per correttezza", score: 3 },
          { id: "b", label: "Ricordo preferenze/taglie e personalizzo la proposta", score: 5 },
          { id: "c", label: "Gli do priorità sempre, anche saltando la fila", score: 2, flags: ["unfair"] },
          { id: "d", label: "Lo lascio libero: tanto compra comunque", score: 2, flags: ["complacent"] }
        ]
      },
      {
        id: "s_q10",
        areaId: "customer_loyalty",
        type: "single_choice",
        text: "Gestione reclamo/resi: qual è la tua linea?",
        required: true,
        options: [
          { id: "a", label: "Faccio muro: se è un problema, non è colpa mia", score: 1, flags: ["conflict"] },
          { id: "b", label: "Ascolto, applico policy e cerco soluzione entro i limiti", score: 5 },
          { id: "c", label: "Concedo tutto per evitare discussioni", score: 2, flags: ["policy_risk"] },
          { id: "d", label: "Passo sempre al responsabile", score: 3 }
        ]
      },
      {
        id: "s_q11",
        areaId: "customer_loyalty",
        type: "likert_1_5",
        text: "Quanto sei efficace nel gestire clienti indecisi senza perdere tempo/qualità?",
        required: true
      },
      {
        id: "s_q12",
        areaId: "customer_loyalty",
        type: "text",
        text: "Descrivi come trasformi un 'non acquisto' in un ritorno futuro (follow-up).",
        required: true,
        autoScoring: {
          keywordsPositive: ["ricontatto", "taglia", "preferenze", "arrivi", "appuntamento", "invito", "messaggio", "promemoria"],
          keywordsNegative: ["non si può", "non faccio follow-up", "se torna bene"],
          maxScore: 5
        }
      },
      {
        id: "s_q13",
        areaId: "customer_loyalty",
        type: "single_choice",
        text: "Cliente frettoloso che vuole 'camicia bianca subito': cosa fai?",
        required: true,
        options: [
          { id: "a", label: "Lo mando a cercare da solo tra gli scaffali", score: 1, flags: ["poor_service"] },
          { id: "b", label: "Faccio 2 domande chiave (fit/collo/taglia) e porto 2 opzioni rapide", score: 5 },
          { id: "c", label: "Gli mostro tutte le camicie disponibili", score: 2, flags: ["slow"] },
          { id: "d", label: "Gli dico che serve tempo e di tornare dopo", score: 1, flags: ["give_up"] }
        ]
      },

      // Prodotto & stile (5)
      {
        id: "s_q14",
        areaId: "product_style",
        type: "single_choice",
        text: "Cliente insiste su un fit che lo penalizza: come intervieni?",
        required: true,
        options: [
          { id: "a", label: "Lo assecondo: scelta sua", score: 2, flags: ["low_consulting"] },
          { id: "b", label: "Gli dico che sta male in modo diretto", score: 2, flags: ["harsh"] },
          { id: "c", label: "Spiego con tatto (proporzioni/comfort) e faccio provare alternativa", score: 5 }
        ]
      },
      {
        id: "s_q15",
        areaId: "product_style",
        type: "likert_1_5",
        text: "Quanto sei sicuro/a nel consigliare outfit completi per diverse occasioni (lavoro, cerimonia, casual smart)?",
        required: true
      },
      {
        id: "s_q16",
        areaId: "product_style",
        type: "text",
        text: "Come spieghi a un cliente due capi simili con prezzo diverso (valore)?",
        required: true,
        autoScoring: {
          keywordsPositive: ["tessuto", "composizione", "costruzione", "vestibilità", "dettagli", "durata", "cura", "made"],
          keywordsNegative: ["perché costa di più", "marca", "non lo so"],
          maxScore: 5
        }
      },
      {
        id: "s_q17",
        areaId: "product_style",
        type: "single_choice",
        text: "Un abito non cade bene su spalle/torace: cosa fai?",
        required: true,
        options: [
          { id: "a", label: "Gli dico di prenderlo uguale e basta", score: 1, flags: ["poor_fit"] },
          { id: "b", label: "Cambio taglia/modello e spiego cosa guardare in vestibilità", score: 5 },
          { id: "c", label: "Propongo subito il capo più caro", score: 2, flags: ["upsell_wrong"] },
          { id: "d", label: "Gli dico che è normale e si abitua", score: 1, flags: ["poor_service"] }
        ]
      },
      {
        id: "s_q18",
        areaId: "product_style",
        type: "likert_1_5",
        text: "Quanto conosci e sai spiegare: tessuti, vestibilità, manutenzione (stiro/lavaggio), occasioni d'uso?",
        required: true
      },

      // KPI & numeri (4)
      {
        id: "s_q19",
        areaId: "kpi",
        type: "single_choice",
        text: "Quale KPI usi di più per migliorare performance?",
        required: true,
        options: [
          { id: "a", label: "Non guardo KPI", score: 1, flags: ["anti_kpi"] },
          { id: "b", label: "Solo fatturato totale", score: 2 },
          { id: "c", label: "Conversione e UPT (pezzi per scontrino)", score: 5 },
          { id: "d", label: "Ticket medio e conversione, con focus su mix prodotto", score: 5 }
        ]
      },
      {
        id: "s_q20",
        areaId: "kpi",
        type: "text",
        text: "Se la conversione cala, quali 3 azioni metti in campo in 7 giorni?",
        required: true,
        autoScoring: {
          keywordsPositive: ["accoglienza", "domande", "prova", "follow-up", "turni", "zone calde", "visual", "brief", "coaching"],
          keywordsNegative: ["colpa del traffico", "marketing", "prezzi e basta", "impossibile"],
          maxScore: 5
        }
      },
      {
        id: "s_q21",
        areaId: "kpi",
        type: "likert_1_5",
        text: "Quanto sei abituato/a a lavorare con obiettivi giornalieri/settimanali e monitorare progressi?",
        required: true
      },
      {
        id: "s_q22",
        areaId: "kpi",
        type: "single_choice",
        text: "Per aumentare UPT in modo corretto, qual è la strategia migliore?",
        required: true,
        options: [
          { id: "a", label: "Aggiungo articoli a caso alla vendita", score: 1, flags: ["unethical"] },
          { id: "b", label: "Propongo accessori coerenti con uso/occasione e spiego beneficio", score: 5 },
          { id: "c", label: "Propongo sempre 3 extra fissi", score: 2, flags: ["generic_upsell"] },
          { id: "d", label: "Non lo faccio: il cliente decide", score: 1, flags: ["no_upsell"] }
        ]
      },

      // Leadership & team (2)
      {
        id: "s_q23",
        areaId: "leadership",
        type: "single_choice",
        text: "Un junior non chiude mai: cosa fai nelle prossime 2 settimane?",
        required: true,
        options: [
          { id: "a", label: "Gli dico di impegnarsi di più e basta", score: 1, flags: ["poor_coaching"] },
          { id: "b", label: "Gli prendo le vendite io per non perdere fatturato", score: 2, flags: ["team_toxic"] },
          { id: "c", label: "Osservo, do feedback su 2 comportamenti chiave, role-play e obiettivo settimanale", score: 5 }
        ]
      },
      {
        id: "s_q24",
        areaId: "leadership",
        type: "single_choice",
        text: "Collega poco collaborativo: come agisci?",
        required: true,
        options: [
          { id: "a", label: "Lo ignoro e vado per conto mio", score: 2, flags: ["low_teamwork"] },
          { id: "b", label: "Parlo in privato, chiarisco standard e coinvolgo su obiettivi comuni", score: 5 },
          { id: "c", label: "Lo espongo davanti al team", score: 1, flags: ["conflict"] },
          { id: "d", label: "Mi lamento col responsabile senza parlarci", score: 2, flags: ["avoidance"] }
        ]
      },

      // Stress & compliance (1)
      {
        id: "s_q25",
        areaId: "stress",
        type: "likert_1_5",
        text: "Quanto ti senti efficace nella gestione di picchi (saldi, weekend, affluenza alta)?",
        required: true
      }
    ]
  }
};
