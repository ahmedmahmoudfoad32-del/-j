const quizData = [
  {
    q: "The primary function of carbohydrates in the human body is:",
    options: ["Building tissues", "Transporting oxygen", "Providing energy", "Fluid balance"],
    answer: 2,
    exp: "Carbohydrates are the main energy source for the body."
  },
  {
    q: "Which of the following is a monosaccharide?",
    options: ["Sucrose", "Lactose", "Glucose", "Starch"],
    answer: 2,
    exp: "Glucose is a single sugar unit."
  },
  {
    q: "A disaccharide is made of:",
    options: ["One sugar unit", "Two sugar units", "Many sugar units", "Three sugar units"],
    answer: 1,
    exp: "Disaccharides consist of two monosaccharides."
  },
  {
    q: "Which is an example of a polysaccharide?",
    options: ["Fructose", "Galactose", "Sucrose", "Glycogen"],
    answer: 3,
    exp: "Glycogen is a storage polysaccharide."
  },
  {
    q: "Main storage form of carbohydrates in humans:",
    options: ["Starch", "Cellulose", "Glycogen", "Fructose"],
    answer: 2,
    exp: "Glycogen is stored in liver and muscle."
  },
  {
    q: "Which of the following is a protein?",
    options: ["DNA", "Hemoglobin", "Starch", "Triglyceride"],
    answer: 1,
    exp: "Hemoglobin is a transport protein."
  },
  {
    q: "Alpha-helix and beta-sheet represent:",
    options: ["Primary structure", "Secondary structure", "Tertiary structure", "Quaternary structure"],
    answer: 1,
    exp: "They are stabilized by hydrogen bonds."
  },
  {
    q: "Final functional 3D shape of one protein chain:",
    options: ["Primary", "Secondary", "Tertiary", "Quaternary"],
    answer: 2,
    exp: "Tertiary structure determines protein function."
  },
  {
    q: "Polypeptide chains line side by side form:",
    options: ["Beta-pleated sheet", "Alpha helix", "Tertiary", "Quaternary"],
    answer: 0,
    exp: "Beta sheets are formed by adjacent chains."
  },
  {
    q: "Bond linking amino acids together:",
    options: ["Hydrogen bond", "Ionic bond", "Peptide bond", "Glycosidic bond"],
    answer: 2,
    exp: "Peptide bonds link amino acids."
  }
];

const jokes = [
  "يا سلام عليك 😎",
  "ده انت وحش بقى 💪",
  "ركز كده شوية 😂",
  "معلش المرة الجاية 🔥",
  "دماغك لسه صاحي 🧠",
  "انت قدها 👏",
  "قربت تضبطها 😉",
  "جامد فشخ 😄",
  "غلط بس بنحبك ❤️",
  "ده كلام الكبار 😎"
];

const quiz = document.getElementById("quiz");

quizData.forEach((item, i) => {
  const box = document.createElement("div");
  box.className = "question";
  box.innerHTML = `<h3>Q${i + 1}. ${item.q}</h3>`;

  item.options.forEach((opt, idx) => {
    const div = document.createElement("div");
    div.className = "option";
    div.innerText = opt;

    div.onclick = () => {
      if (box.classList.contains("done")) return;
      box.classList.add("done");

      if (idx === item.answer) {
        div.classList.add("correct");
      } else {
        div.classList.add("wrong");
        box.children[item.answer + 1].classList.add("correct");
      }

      const feed = document.createElement("div");
      feed.className = "feedback";
      feed.innerText = jokes[i % jokes.length];

      const exp = document.createElement("div");
      exp.className = "explanation";
      exp.innerText = "✔ Explanation: " + item.exp;

      box.appendChild(feed);
      if (idx !== item.answer) box.appendChild(exp);
    };

    box.appendChild(div);
  });

  quiz.appendChild(box);
});