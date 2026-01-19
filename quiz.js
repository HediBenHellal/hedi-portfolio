function calculateScore() {

  const answers = {
    q1: "a",
    q2: "a",
    q3: "a",
    q4: "a",
    q5: "a",
    q6: "a",
    q7: "a",
    q8: "a",
    q9: "a",
    q10: "a"
  };

  let score = 0;
  let resultHTML = "<h2>Résultat du quiz</h2><ul>";

  for (let q in answers) {
    const selected = document.querySelector(`input[name="${q}"]:checked`);

    if (selected && selected.value === answers[q]) {
      score++;
      resultHTML += `
        <li class="correct">
          ${q.toUpperCase()} : Bonne réponse (${answers[q]})
        </li>
      `;
    } else {
      resultHTML += `
        <li class="wrong">
          ${q.toUpperCase()} : Mauvaise réponse 
          (bonne réponse : ${answers[q]})
        </li>
      `;
    }
  }

  resultHTML += "</ul>";
  resultHTML += `<h3>Votre note : ${score} / 10</h3>`;

  document.getElementById("result").innerHTML = resultHTML;
}
