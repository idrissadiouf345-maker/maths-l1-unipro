// Rendu Pédagogique Strict en 7 Étapes

import { SagittalDiagram } from "./sagittalDiagram.js";
import { QuadraticExplorer } from "./quadraticExplorer.js";
import { MatrixCalculator } from "./matrixCalculator.js";
import { beginnerGuides } from "../data/beginner.js";
import { exampleBank } from "../data/examples.js";
import { scratchBank } from "../data/scratch.js";
import { rigorBank, rigorTools } from "../data/rigor.js";

export class CourseViewer {
  constructor(containerId, progressTracker, onNavigate) {
    this.container = document.getElementById(containerId);
    this.progressTracker = progressTracker;
    this.onNavigate = onNavigate;
    this.currentNotion = null;
    this.currentChapter = null;
    this.allNotions = [];
  }

  setContext(chapter, notion, allNotions) {
    this.currentChapter = chapter;
    this.currentNotion = notion;
    this.allNotions = allNotions;
    this.progressTracker.setResumePoint(notion.id);
    this.render();
  }

  render() {
    if (!this.container || !this.currentNotion) return;
    const n = this.currentNotion;
    const isCompleted = this.progressTracker.isNotionCompleted(n.id);

    // Trouver notion précédente et suivante
    const curIdx = this.allNotions.findIndex(item => item.id === n.id);
    const prevNotion = curIdx > 0 ? this.allNotions[curIdx - 1] : null;
    const nextNotion = curIdx < this.allNotions.length - 1 ? this.allNotions[curIdx + 1] : null;

    let html = `
      <div class="course-page-wrapper">
        <!-- Barre de fil d'Ariane et actions -->
        <div class="course-top-bar">
          <div class="breadcrumb">
            <span class="crumb-chap"><i class="${this.currentChapter.icon}"></i> ${this.currentChapter.title}</span>
            <span class="crumb-sep">/</span>
            <span class="crumb-notion">${n.title}</span>
          </div>

          <div class="course-actions">
            <button class="btn btn-sm ${isCompleted ? 'btn-success' : 'btn-outline'}" id="btn-toggle-mastery">
              <i class="fas ${isCompleted ? 'fa-check-circle' : 'fa-circle'}"></i> 
              ${isCompleted ? 'Notion Maîtrisée' : 'Marquer comme maîtrisée'}
            </button>
          </div>
        </div>

        ${n.isCurrentFocus ? `
          <div class="resume-hero-banner">
            <div class="banner-icon"><i class="fas fa-flag-checkered"></i></div>
            <div class="banner-body">
              <h3>Reprise de ton cours : La Surjection</h3>
              <p>Tu as déjà validé les Ensembles, les Relations, les Généralités et l'Injection. Voici exactement la notion où tu t'étais arrêté !</p>
            </div>
          </div>
        ` : ''}

        <!-- 1. DÉFINITION -->
        <section class="pedagogical-step step-definition" id="step-1">
          <div class="step-badge"><span class="step-num">1</span> Définition Mathématique & Reformulation</div>
          <div class="step-card">
            <div class="formal-definition-box">
              <div class="box-tag"><i class="fas fa-scroll"></i> Définition Universitaire Formelle</div>
              <div class="box-content">${n.definition.formal}</div>
            </div>
            <div class="simple-definition-box">
              <div class="box-tag"><i class="fas fa-comment-dots"></i> En Mots Simples (Pour débutant)</div>
              <div class="box-content">${n.definition.simple}</div>
            </div>
          </div>
        </section>

        ${(typeof scratchBank !== 'undefined' && scratchBank[n.id]) ? `
        <!-- COMPRENDRE DEPUIS ZÉRO -->
        <section class="pedagogical-step step-scratch" id="step-scratch">
          <div class="step-badge"><span class="step-num"><i class="fas fa-lightbulb"></i></span> Comprendre depuis zéro</div>
          <div class="step-card">
            <p class="scratch-intro">Ici, on explique l'idée avec des mots simples. Juste après, la rédaction rigoureuse (celle du professeur) est expliquée ligne par ligne : c'est elle que tu dois utiliser en devoir.</p>
            ${scratchBank[n.id].map(t => `<p class="scratch-p">${t}</p>`).join('')}
          </div>
        </section>` : ''}

        ${(typeof rigorBank !== 'undefined' && rigorBank[n.id]) ? (() => { const rb = rigorBank[n.id]; return `
        <!-- RÉDACTION RIGOUREUSE (comme en cours) -->
        <section class="pedagogical-step step-rigor" id="step-rigor">
          <div class="step-badge"><span class="step-num"><i class="fas fa-pen-nib"></i></span> Rédaction rigoureuse, comme en cours</div>
          <div class="step-card">
            <p class="rigor-intro">C'est ainsi qu'on rédige en devoir et à l'examen, exactement comme le professeur. À gauche : ce qu'on écrit. À droite : ce que cela veut dire.</p>
            ${(rb.tools && rb.tools.length) ? `
            <div class="rigor-tools">
              <h4><i class="fas fa-toolbox"></i> Rappels de 3ème dont tu as besoin</h4>
              ${rb.tools.map(id => rigorTools[id]).filter(Boolean).map(t => `
                <div class="rigor-tool"><strong>${t.t}</strong><p>${t.b}</p>${t.e ? `<p class="rigor-tool-ex"><em>Exemple :</em> ${t.e}</p>` : ''}</div>`).join('')}
            </div>` : ''}
            ${rb.proofs.map((p, i) => `
              <div class="rigor-proof">
                <h4 class="rigor-title"><span class="typed-num">${i + 1}</span> ${p.t}</h4>
                <p class="rigor-q"><strong>Énoncé :</strong> ${p.q}</p>
                <div class="rigor-table">
                  <div class="rigor-head"><div>Ce qu'on écrit (rédaction de devoir)</div><div>Ce que ça veut dire</div></div>
                  ${p.lines.map(l => `<div class="rigor-row"><div class="rigor-f">${l[0]}</div><div class="rigor-w">${l[1]}</div></div>`).join('')}
                </div>
                <p class="rigor-c"><strong>Conclusion :</strong> ${p.c}</p>
              </div>`).join('')}
          </div>
        </section>`; })() : ''}

        ${(typeof beginnerGuides !== 'undefined' && beginnerGuides[n.id]) ? (() => { const g = beginnerGuides[n.id]; return `
        <!-- POUR BIEN DÉMARRER (sans jargon) -->
        <section class="pedagogical-step step-beginner" id="step-beginner">
          <div class="step-badge"><span class="step-num"><i class="fas fa-seedling"></i></span> Pour bien démarrer (sans jargon)</div>
          <div class="step-card">
            <div class="beginner-analogy"><strong>L'idée en une image :</strong> ${g.analogy}</div>
            <h4 class="beginner-h"><i class="fas fa-spell-check"></i> Le vocabulaire expliqué</h4>
            <ul class="beginner-vocab">${g.vocabulary.map(v => `<li><strong>${v.term}</strong> : ${v.meaning}</li>`).join('')}</ul>
            <h4 class="beginner-h"><i class="fas fa-list-ol"></i> La méthode en peu de mots</h4>
            <ol class="beginner-steps">${g.steps.map(t => `<li>${t}</li>`).join('')}</ol>
            <h4 class="beginner-h"><i class="fas fa-pen"></i> Un exemple corrigé, ligne par ligne</h4>
            <div class="beginner-example">
              <p><strong>Énoncé :</strong> ${g.example.enonce}</p>
              <ol>${g.example.solution.map(t => `<li>${t}</li>`).join('')}</ol>
              <p><strong>Réponse :</strong> $$${g.example.result}$$</p>
              <p><strong>Vérification :</strong> ${g.example.check}</p>
            </div>
            <p class="beginner-tip"><i class="fas fa-exclamation-circle"></i> ${g.tip}</p>
          </div>
        </section>`; })() : ''}

        ${(typeof exampleBank !== 'undefined' && exampleBank[n.id]) ? `
        <!-- EXERCICES TYPES CORRIGÉS -->
        <section class="pedagogical-step step-typed" id="step-typed">
          <div class="step-badge"><span class="step-num"><i class="fas fa-clipboard-list"></i></span> Exercices types corrigés (comme en devoir)</div>
          <div class="step-card">
            <p class="typed-intro">Voici les modèles d'exercices que tu peux rencontrer en devoir. Essaie d'abord seul(e), puis ouvre la correction.</p>
            ${exampleBank[n.id].map((ex, i) => `
              <div class="typed-ex">
                <h4 class="typed-title"><span class="typed-num">${i + 1}</span> ${ex.t}</h4>
                <p class="typed-q"><strong>Énoncé :</strong> ${ex.q}</p>
                <details class="typed-sol">
                  <summary>Voir la correction pas à pas</summary>
                  <ol>${ex.s.map(t => `<li>${t}</li>`).join('')}</ol>
                  <div class="typed-res"><strong>Réponse :</strong> $$${ex.r}$$</div>
                </details>
              </div>`).join('')}
          </div>
        </section>` : ''}

        <!-- 2. EXPLICATION INTUITIVE -->
        <section class="pedagogical-step step-intuition" id="step-2">
          <div class="step-badge"><span class="step-num">2</span> Explication Intuitive & Contexte Informatique</div>
          <div class="step-card">
            <div class="intuition-grid">
              <div class="intuition-item">
                <h4><i class="fas fa-lightbulb"></i> Ce que ça signifie réellement</h4>
                <p>${n.intuition.meaning}</p>
              </div>
              <div class="intuition-item">
                <h4><i class="fas fa-laptop-code"></i> À quoi ça sert en informatique</h4>
                <p>${n.intuition.useCase}</p>
              </div>
              <div class="intuition-item">
                <h4><i class="fas fa-search"></i> Comment la reconnaître dans un exercice</h4>
                <p>${n.intuition.howToRecognize}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- OUTIL INTERACTIF DÉDIÉ (SI APPLICABLE) -->
        ${(n.id === 'notion-1-c4' || n.id === 'notion-1-c3' || n.id === 'notion-1-c5') ? `
          <section class="pedagogical-step step-widget" id="step-widget-sagittal">
            <div class="step-badge"><span class="step-num"><i class="fas fa-magic"></i></span> Laboratoire Visuel Interactif</div>
            <div id="sagittal-diagram-container"></div>
          </section>
        ` : ''}

        ${(n.id === 'notion-4-a1' || n.id === 'notion-4-b1') ? `
          <section class="pedagogical-step step-widget" id="step-widget-quadratic">
            <div class="step-badge"><span class="step-num"><i class="fas fa-magic"></i></span> Laboratoire Visuel Interactif</div>
            <div id="quadratic-explorer-container"></div>
          </section>
        ` : ''}

        ${(n.id === 'notion-5-b1') ? `
          <section class="pedagogical-step step-widget" id="step-widget-matrix">
            <div class="step-badge"><span class="step-num"><i class="fas fa-magic"></i></span> Laboratoire Visuel Interactif</div>
            <div id="matrix-calculator-container"></div>
          </section>
        ` : ''}

        <!-- 3. FORMULES ET PROPRIÉTÉS -->
        <section class="pedagogical-step step-formulas" id="step-3">
          <div class="step-badge"><span class="step-num">3</span> Formules & Propriétés Clés</div>
          <div class="step-card">
            <div class="formulas-list">
              ${n.formulas.map(f => `
                <div class="formula-card-item">
                  <div class="formula-latex-display">$$${f.latex}$$</div>
                  <div class="formula-details">
                    <p class="formula-expl"><strong>Signification :</strong> ${f.explanation}</p>
                    <p class="formula-cond"><strong>Conditions d'application :</strong> <span class="tag-cond">${f.conditions}</span></p>
                    <div class="formula-examples">
                      <strong>Exemples d'application :</strong>
                      <ul>
                        ${f.examples.map(ex => `<li>${ex}</li>`).join('')}
                      </ul>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- 4. EXEMPLES CORRIGÉS PROGRESSIFS -->
        <section class="pedagogical-step step-examples" id="step-4">
          <div class="step-badge"><span class="step-num">4</span> Exemples Corrigés Pas à Pas (3 Niveaux)</div>
          <div class="step-card">
            <div class="examples-container">
              ${n.examples.map((ex, exIdx) => `
                <div class="example-detailed-card level-${exIdx + 1}">
                  <div class="example-header">
                    <span class="badge ${exIdx === 0 ? 'badge-easy' : (exIdx === 1 ? 'badge-medium' : 'badge-hard')}">${ex.level}</span>
                    <h3 class="example-title">${ex.title}</h3>
                  </div>

                  <div class="example-enonce-box">
                    <strong>Énoncé :</strong> ${ex.enonce}
                  </div>

                  <div class="example-breakdown">
                    <div class="breakdown-item">
                      <span class="breakdown-label"><i class="fas fa-bullseye"></i> Ce que l'on cherche :</span>
                      <p>${ex.target}</p>
                    </div>

                    <div class="breakdown-item">
                      <span class="breakdown-label"><i class="fas fa-route"></i> Méthode à utiliser :</span>
                      <p>${ex.method}</p>
                    </div>

                    <div class="breakdown-item">
                      <span class="breakdown-label"><i class="fas fa-calculator"></i> Calculs étape par étape :</span>
                      <ol class="step-by-step-calc">
                        ${ex.calculations.map(calc => `<li>${calc}</li>`).join('')}
                      </ol>
                    </div>

                    <div class="breakdown-item">
                      <span class="breakdown-label"><i class="fas fa-brain"></i> Raisonnement derrière chaque étape :</span>
                      <p>${ex.reasoning}</p>
                    </div>

                    <div class="breakdown-item final-result-box">
                      <span class="breakdown-label"><i class="fas fa-check-circle"></i> Réponse finale :</span>
                      <div class="result-formula">$$${ex.result}$$</div>
                    </div>

                    <div class="breakdown-item validation-box">
                      <span class="breakdown-label"><i class="fas fa-check-double"></i> Pourquoi cette réponse est correcte :</span>
                      <p>${ex.validation}</p>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- 5. ERREURS FRÉQUENTES -->
        <section class="pedagogical-step step-errors" id="step-5">
          <div class="step-badge"><span class="step-num">5</span> Erreurs Fréquentes des Étudiants & Pièges à Éviter</div>
          <div class="step-card">
            <div class="errors-list">
              ${n.frequentErrors.map(err => `
                <div class="error-card-item">
                  <div class="error-row-header">
                    <i class="fas fa-times-circle error-icon"></i>
                    <div class="error-desc"><strong>L'erreur classique :</strong> ${err.error}</div>
                  </div>
                  <div class="error-row-body">
                    <div class="why-false">
                      <strong>Pourquoi c'est faux :</strong> ${err.whyFalse}
                    </div>
                    <div class="how-avoid">
                      <strong>Comment l'éviter absolument :</strong> ${err.howToAvoid}
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- 6. EXERCICES D'APPLICATION -->
        <section class="pedagogical-step step-exercises" id="step-6">
          <div class="step-badge"><span class="step-num">6</span> Exercices d'Application (2 Faciles, 2 Intermédiaires, 2 Difficiles)</div>
          <div class="step-card">
            <p class="exercises-intro">
              <i class="fas fa-pencil-alt"></i> Prends une feuille et résous ces exercices <strong>sans regarder la correction</strong>. Clique ensuite sur le bouton pour vérifier ta démarche.
            </p>

            <div class="exercises-grid">
              ${n.exercises.map((exo, i) => `
                <div class="exercise-interactive-card">
                  <div class="exo-card-header">
                    <span class="exo-number">Exercice ${i + 1}</span>
                    <span class="badge ${exo.level === 'Facile' ? 'badge-easy' : (exo.level === 'Intermédiaire' ? 'badge-medium' : 'badge-hard')}">${exo.level}</span>
                  </div>

                  <div class="exo-question">${exo.question}</div>

                  <div class="exo-reveal-zone">
                    <button class="btn btn-sm btn-outline btn-reveal-sol" data-target="sol-${exo.id}">
                      <i class="fas fa-eye"></i> Afficher la correction détaillée
                    </button>
                    <div class="exo-solution-content hidden" id="sol-${exo.id}">
                      <div class="sol-tag"><i class="fas fa-check"></i> Correction pas à pas :</div>
                      <div class="sol-text">${exo.solution}</div>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- 7. RÉSUMÉ DE LA NOTION -->
        <section class="pedagogical-step step-summary" id="step-7">
          <div class="step-badge"><span class="step-num">7</span> Fiche Mémo & Résumé Essentiel</div>
          <div class="step-card summary-card">
            <div class="summary-body">
              ${n.summary}
            </div>
          </div>
        </section>

        <!-- Navigation bas de page -->
        <div class="course-nav-footer">
          ${prevNotion ? `
            <button class="btn btn-outline" id="btn-prev-notion">
              <i class="fas fa-arrow-left"></i> Notion Précédente : ${prevNotion.title.split(' - ')[0]}
            </button>
          ` : `<div></div>`}

          ${nextNotion ? `
            <button class="btn btn-primary" id="btn-next-notion">
              Notion Suivante : ${nextNotion.title.split(' - ')[0]} <i class="fas fa-arrow-right"></i>
            </button>
          ` : `
            <button class="btn btn-success" id="btn-finish-chapter">
              <i class="fas fa-trophy"></i> Chapitre terminé ! Passer à l'évaluation
            </button>
          `}
        </div>
      </div>
    `;

    this.container.innerHTML = html;
    this.attachEvents(prevNotion, nextNotion);

    // Initialisation des widgets interactifs embarqués
    if (n.id === 'notion-1-c4' || n.id === 'notion-1-c3' || n.id === 'notion-1-c5') {
      const diag = new SagittalDiagram("sagittal-diagram-container");
      if (n.id === 'notion-1-c4') diag.setPreset("surjective");
      else if (n.id === 'notion-1-c3') diag.setPreset("injective");
      else if (n.id === 'notion-1-c5') diag.setPreset("bijective");
    } else if (n.id === 'notion-4-a1' || n.id === 'notion-4-b1') {
      new QuadraticExplorer("quadratic-explorer-container");
    } else if (n.id === 'notion-5-b1') {
      new MatrixCalculator("matrix-calculator-container");
    }

    if (window.renderMathInElement) {
      window.renderMathInElement(this.container, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  attachEvents(prevNotion, nextNotion) {
    const btnMastery = this.container.querySelector("#btn-toggle-mastery");
    if (btnMastery) {
      btnMastery.onclick = () => {
        const completed = this.progressTracker.toggleNotionCompleted(this.currentNotion.id);
        btnMastery.className = `btn btn-sm ${completed ? 'btn-success' : 'btn-outline'}`;
        btnMastery.innerHTML = `<i class="fas ${completed ? 'fa-check-circle' : 'fa-circle'}"></i> ${completed ? 'Notion Maîtrisée' : 'Marquer comme maîtrisée'}`;
      };
    }

    this.container.querySelectorAll(".btn-reveal-sol").forEach(btn => {
      btn.onclick = () => {
        const targetId = btn.dataset.target;
        const solDiv = this.container.querySelector(`#${targetId}`);
        if (solDiv) {
          const isHidden = solDiv.classList.contains("hidden");
          if (isHidden) {
            solDiv.classList.remove("hidden");
            btn.innerHTML = `<i class="fas fa-eye-slash"></i> Masquer la correction`;
          } else {
            solDiv.classList.add("hidden");
            btn.innerHTML = `<i class="fas fa-eye"></i> Afficher la correction détaillée`;
          }
        }
      };
    });

    const btnPrev = this.container.querySelector("#btn-prev-notion");
    const btnNext = this.container.querySelector("#btn-next-notion");

    if (btnPrev && prevNotion) {
      btnPrev.onclick = () => this.onNavigate(prevNotion.id);
    }
    if (btnNext && nextNotion) {
      btnNext.onclick = () => this.onNavigate(nextNotion.id);
    }
  }
}
