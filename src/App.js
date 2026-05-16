import React, { useState, useEffect, useMemo } from "react"

// =====================
// RANDOM
// =====================
const rand = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min

// =====================
// AUTOMATISMES EDUSCOL 6e
// =====================
const automatismes = [
  {
    id: 1,
    groupe: "Nombres entiers et décimaux",
    titre:
      "Restituer les relations entre fractions décimales et 1",
    generateur: () => ({
      question: "1 = 10/10 = 100/100 = ...",
      reponse: "1000/1000",
    }),
  },
  {
    id: 2,
    groupe: "Nombres entiers et décimaux",
    titre: "1/10 = 0,1",
    generateur: () => ({
      question: "1/10 = ?",
      reponse: "0,1",
    }),
  },
  {
    id: 3,
    groupe: "Nombres entiers et décimaux",
    titre: "Fraction → décimal",
    generateur: () => ({
      question: "3/10 en écriture décimale",
      reponse: "0,3",
    }),
  },

  {
    id: 4,
    groupe: "Nombres entiers et décimaux",
    titre: "Multiplier par 10/100/1000",
    generateur: () => {
      const n = rand(1, 999)
      const f = [10, 100, 1000][rand(0, 2)]
      return {
        question: `${n} × ${f}`,
        reponse: String(n * f),
      }
    },
  },

  {
    id: 5,
    groupe: "Nombres entiers et décimaux",
    titre: "Diviser par 10/100/1000",
    generateur: () => {
      const n = rand(10, 999)
      const f = [10, 100, 1000][rand(0, 2)]
      return {
        question: `${n} ÷ ${f}`,
        reponse: String(n / f),
      }
    },
  },

  // ================= FRACTIONS =================
  {
    id: 6,
    groupe: "Fractions",
    titre: "Reconnaître une fraction",
    generateur: () => ({
      question: "Quelle fraction représente la moitié ?",
      reponse: "1/2",
    }),
  },

  {
    id: 7,
    groupe: "Fractions",
    titre: "1/4 1/2 3/4",
    generateur: () => {
      const x = ["1/4", "1/2", "3/4"][rand(0, 2)]
      return {
        question: `${x} de 1`,
        reponse: x,
      }
    },
  },

  {
    id: 8,
    groupe: "Fractions",
    titre: "Fraction → décimal",
    generateur: () => ({
      question: "1/2 en décimal",
      reponse: "0,5",
    }),
  },

  {
    id: 9,
    groupe: "Fractions",
    titre: "Fraction d’une quantité",
    generateur: () => {
      const n = rand(6, 12)
      return {
        question: `2/3 de ${n}`,
        reponse: String((2 * n) / 3),
      }
    },
  },

  // ================= LONGUEURS =================
  {
    id: 10,
    groupe: "Longueurs",
    titre: "1 km = 1000 m",
    generateur: () => ({
      question: "1 km = ? m",
      reponse: "1000",
    }),
  },

  {
    id: 11,
    groupe: "Longueurs",
    titre: "1 dm = 10 cm",
    generateur: () => ({
      question: "1 dm = ? cm",
      reponse: "10",
    }),
  },

  {
    id: 12,
    groupe: "Longueurs",
    titre: "Conversions",
    generateur: () => {
      const m = rand(1, 10)
      return {
        question: `${m} m = ? cm`,
        reponse: String(m * 100),
      }
    },
  },

  // ================= AIRES =================
  {
    id: 13,
    groupe: "Aires",
    titre: "1 m² = 100 dm²",
    generateur: () => ({
      question: "1 m² = ? dm²",
      reponse: "100",
    }),
  },

  {
    id: 14,
    groupe: "Aires",
    titre: "Aire carré",
    generateur: () => {
      const c = rand(2, 10)
      return {
        question: `côté ${c}`,
        reponse: String(c * c),
      }
    },
  },

  // ================= TEMPS =================
  {
    id: 15,
    groupe: "Temps et durée",
    titre: "1 heure = 60 min",
    generateur: () => ({
      question: "1 heure = ? minutes",
      reponse: "60",
    }),
  },

  {
    id: 16,
    groupe: "Temps et durée",
    titre: "1/2 heure",
    generateur: () => ({
      question: "1/2 heure = ? minutes",
      reponse: "30",
    }),
  },

  // ================= DONNÉES =================
  {
    id: 17,
    groupe: "Organisation et données",
    titre: "Lire un tableau",
    generateur: () => ({
      question: "Lire un tableau simple",
      reponse: "Interprétation",
    }),
  },

  // ================= PROPORTIONNALITÉ =================
  {
    id: 18,
    groupe: "Proportionnalité",
    titre: "Double",
    generateur: () => {
      const n = rand(2, 20)
      return {
        question: `double de ${n}`,
        reponse: String(n * 2),
      }
    },
  },

  // ================= GÉOMÉTRIE =================
  {
    id: 19,
    groupe: "Configurations planes",
    titre: "Carré",
    generateur: () => ({
      question: "Combien de côtés a un carré ?",
      reponse: "4",
    }),
  },

  // ================= ESPACE =================
  {
    id: 20,
    groupe: "Vision dans l’espace",
    titre: "Solides",
    generateur: () => ({
      question: "Cite un solide",
      reponse: "cube, cylindre, pyramide",
    }),
  },

  // ================= CALCUL MENTAL =================
  ...Array.from({ length: 30 }, (_, i) => ({
    id: 21 + i,
    groupe: "Calcul mental",
    titre: `Calcul ${21 + i}`,
    generateur: () => {
      const a = rand(10, 99)
      const b = rand(1, 10)
      return {
        question: `${a} + ${b}`,
        reponse: String(a + b),
      }
    },
  })),
]

// =====================
// GROUPES (ONGLETS)
// =====================
const groupes = [
  "Nombres entiers et décimaux",
  "Fractions",
  "Longueurs",
  "Aires",
  "Temps et durée",
  "Organisation et données",
  "Proportionnalité",
  "Configurations planes",
  "Vision dans l’espace",
  "Calcul mental",
]

// =====================
// APP
// =====================
export default function App() {
  const [onglet, setOnglet] = useState(groupes[0])
  const [selection, setSelection] = useState([])
  const [temps, setTemps] = useState(10)
  const [mode, setMode] = useState(false)
  const [index, setIndex] = useState(0)

  const visibles = automatismes.filter((a) => a.groupe === onglet)

  const seance = selection.map((id) =>
    automatismes.find((a) => a.id === id)
  )

  const question =
    mode && seance[index]
      ? seance[index].generateur()
      : null

  useEffect(() => {
    if (!mode) return
    const t = setTimeout(() => {
      setIndex((i) => i + 1)
    }, temps * 1000)
    return () => clearTimeout(t)
  }, [mode, index, temps])

  if (mode) {
    if (index >= seance.length) {
      return (
        <div style={{ padding: 40 }}>
          <h1>Fin de séance 🎉</h1>
          <button onClick={() => setMode(false)}>
            Revenir
          </button>
        </div>
      )
    }

    return (
      <div
        style={{
          padding: 40,
          fontSize: 40,
          textAlign: "center",
        }}
      >
        <div>{question?.question}</div>
        <div style={{ marginTop: 20, fontSize: 30 }}>
          Réponse : {question?.reponse}
        </div>
      </div>
    )
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Automatismes 6e</h1>

      {/* ONGLET */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {groupes.map((g) => (
          <button
            key={g}
            onClick={() => setOnglet(g)}
            style={{
              padding: 8,
              background: onglet === g ? "black" : "#eee",
              color: onglet === g ? "white" : "black",
            }}
          >
            {g}
          </button>
        ))}
      </div>

      {/* TEMPS */}
      <div style={{ marginTop: 20 }}>
        Temps par question :
        <input
          type="number"
          value={temps}
          onChange={(e) => setTemps(Number(e.target.value))}
          style={{ marginLeft: 10, width: 60 }}
        />
        sec
      </div>

      {/* LISTE */}
      <div style={{ marginTop: 20 }}>
        {visibles.map((a) => (
          <div key={a.id}>
            <label>
              <input
                type="checkbox"
                checked={selection.includes(a.id)}
                onChange={() =>
                  setSelection((s) =>
                    s.includes(a.id)
                      ? s.filter((x) => x !== a.id)
                      : [...s, a.id]
                  )
                }
              />
              {a.titre}
            </label>
          </div>
        ))}
      </div>

      <button
        style={{ marginTop: 20 }}
        disabled={selection.length === 0}
        onClick={() => {
          setIndex(0)
          setMode(true)
        }}
      >
        ▶ Lancer séance
      </button>
    </div>
  )
}