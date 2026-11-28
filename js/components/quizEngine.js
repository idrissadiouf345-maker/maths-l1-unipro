// Moteur Interactif de Quiz et Contrôles

export class QuizEngine {
  constructor(containerId, progressTracker) {
    this.container = document.getElementById(containerId);
    this.progressTracker = progressTracker;
    this.currentQuiz = null;
    this.userAnswers = {};
    this.isSubmitted = false;
  }

  loadQuiz(quiz) {
    this.currentQuiz = quiz;
    this.userAnswers = {};
    this.isSubmitted = false;
    this.render();
  }

  selectOption(qIdx, optIdx) {
    if (this.isSubmitted) return;
    this.userAnswers[qIdx] = optIdx;
    this.render();
  }

  submit() {
    this.isSubmitted = true;
    let score = 0;
    this.currentQuiz.questions.forEach((q, i) => {
      if (this.userAnswers[i] === q.correctIndex) {
        score++;
      }
    });
    this.progressTracker.saveQuizScore(this.currentQuiz.id, score, this.currentQuiz.questions.length);
    this.render();
  }

  render() {
    if (!this.container || !this.currentQuiz) return;
    const qz = this.currentQuiz;
    const totalQ = qz.questions.length;
    let answeredCount = Object.keys(this.userAnswers).length;

    let score = 0;
    if (this.isSubmitted) {
      qz.questions.forEach((q, i) => {
        if (this.userAnswers[i] === q.correctIndex) score++;
      });
    }

    let html = `
      <div class="quiz-engine-wrapper">
        <div class="quiz-header">
          <div class="quiz-title-box">
            <h2><i class="fas fa-tasks"></i> ${qz.title}</h2>
            <p class="quiz-sub">Auto-évaluation universitaire pour vérifier ta maîtrise des notions.</p>
          </div>
          ${this.isSubmitted ? `
            <div class="score-pill ${score >= totalQ * 0.75 ? 'score-good' : (score >= totalQ * 0.5 ? 'score-avg' : 'score-low')}">
              Score : <strong>${score} / ${totalQ}</strong> (${Math.round((score/totalQ)*100)}%)
            </div>
          ` : `
            <div class="progress-pill">
              Questions répondues : <strong>${answeredCount} / ${totalQ}</strong>
            </div>
          `}
        </div>

        <div class="questions-list">
          ${qz.questions.map((q, qIdx) => {
            const selectedOpt = this.userAnswers[qIdx];
            const isCorrect = this.isSubmitted && selectedOpt === q.correctIndex;
            const isWrong = this.isSubmitted && selectedOpt !== undefined && selectedOpt !== q.correctIndex;

            return `
              <div class="quiz-question-card ${this.isSubmitted ? (isCorrect ? 'q-card-correct' : 'q-card-wrong') : ''}">
                <div class="q-header">
                  <span class="q-badge">Question ${qIdx + 1}</span>
                  <div class="q-text">${q.question}</div>
                </div>

                <div class="q-options-group">
                  ${q.options.map((opt, optIdx) => {
                    const isSelected = selectedOpt === optIdx;
                    let optClass = "";
                    if (this.isSubmitted) {
                      if (optIdx === q.correctIndex) optClass = "opt-is-correct";
                      else if (isSelected) optClass = "opt-is-wrong";
                    } else if (isSelected) {
                      optClass = "opt-selected";
                    }

                    return `
                      <button class="quiz-opt-btn ${optClass}" data-q="${qIdx}" data-opt="${optIdx}">
                        <span class="opt-bullet">${String.fromCharCode(65 + optIdx)}</span>
                        <span class="opt-label">${opt}</span>
                        ${this.isSubmitted && optIdx === q.correctIndex ? '<i class="fas fa-check opt-icon"></i>' : ''}
                        ${this.isSubmitted && isSelected && optIdx !== q.correctIndex ? '<i class="fas fa-times opt-icon"></i>' : ''}
                      </button>
                    `;
                  }).join('')}
                </div>

                ${this.isSubmitted ? `
                  <div class="quiz-explanation-box">
                    <strong><i class="fas fa-info-circle"></i> Explication détaillée :</strong>
                    <p>${q.explanation}</p>
                  </div>
                  ${(typeof quizSimple !== 'undefined' && quizSimple[q.id]) ? `
                  <div class="quiz-simple-box">
                    <strong><i class="fas fa-seedling"></i> En termes simples :</strong>
                    <p>${quizSimple[q.id]}</p>
                  </div>` : ''}
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <div class="quiz-actions-footer">
          ${!this.isSubmitted ? `
            <button class="btn btn-primary btn-lg" id="btn-submit-quiz" ${answeredCount < totalQ ? 'disabled' : ''}>
              <i class="fas fa-paper-plane"></i> Valider mes réponses
            </button>
          ` : `
            <button class="btn btn-outline btn-lg" id="btn-retry-quiz">
              <i class="fas fa-redo"></i> Recommencer le test
            </button>
          `}
        </div>
      </div>
    `;

    this.container.innerHTML = html;
    this.attachEvents();

    if (window.renderMathInElement) {
      window.renderMathInElement(this.container, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }

  attachEvents() {
    this.container.querySelectorAll(".quiz-opt-btn").forEach(btn => {
      btn.onclick = () => {
        const qIdx = parseInt(btn.dataset.q, 10);
        const optIdx = parseInt(btn.dataset.opt, 10);
        this.selectOption(qIdx, optIdx);
      };
    });

    const btnSubmit = this.container.querySelector("#btn-submit-quiz");
    if (btnSubmit) {
      btnSubmit.onclick = () => this.submit();
    }

    const btnRetry = this.container.querySelector("#btn-retry-quiz");
    if (btnRetry) {
      btnRetry.onclick = () => {
        this.userAnswers = {};
        this.isSubmitted = false;
        this.render();
      };
    }
  }
}
