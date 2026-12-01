// Application Principale - Plateforme Mathématiques Licence 1 Génie Informatique

import { chapter1Data } from "./data/chapter1.js";
import { chapter2Data } from "./data/chapter2.js";
import { chapter3Data } from "./data/chapter3.js";
import { chapter4Data } from "./data/chapter4.js";
import { chapter5Data } from "./data/chapter5.js";
import { glossaryData } from "./data/glossary.js";
import { glossarySimple } from "./data/simple.js";
import { quizzesData } from "./data/quizzes.js";

import { ProgressTracker } from "./components/progressTracker.js";
import { CourseViewer } from "./components/courseViewer.js";
import { QuizEngine } from "./components/quizEngine.js";
import { SagittalDiagram } from "./components/sagittalDiagram.js";
import { QuadraticExplorer } from "./components/quadraticExplorer.js";
import { MatrixCalculator } from "./components/matrixCalculator.js";

class MathPlatformApp {
  constructor() {
    this.chapters = [
      chapter1Data,
      chapter2Data,
      chapter3Data,
      chapter4Data,
      chapter5Data
    ];

    // Extraction plate de toutes les notions
    this.allNotions = [];
    this.chapters.forEach(ch => {
      ch.parts.forEach(part => {
        part.notions.forEach(notion => {
          this.allNotions.push({
            ...notion,
            chapterId: ch.id,
            chapterTitle: ch.title,
            partId: part.id,
            partTitle: part.title
          });
        });
      });
    });

    this.progressTracker = new ProgressTracker();
    this.currentView = "dashboard"; // "dashboard", "course", "glossary", "tools", "quiz"
    this.currentChapterId = "chapitre-1";
    this.currentNotionId = this.progressTracker.getResumePoint(); // Point de reprise PERSONNEL de chaque élève

    this.courseViewer = new CourseViewer("course-content-area", this.progressTracker, (id) => this.navigateToNotion(id));
    this.quizEngine = new QuizEngine("quiz-content-area", this.progressTracker);

    this.init();
  }

  init() {
    this.applyTheme(this.progressTracker.getTheme());
    this.attachGlobalEvents();
    this.render();
  }

  applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const themeIcon = document.getElementById("theme-toggle-icon");
    if (themeIcon) {
      themeIcon.className = theme === "dark" ? "fas fa-sun" : "fas fa-moon";
    }
  }

  toggleTheme() {
    const current = this.progressTracker.getTheme();
    const next = current === "dark" ? "light" : "dark";
    this.progressTracker.setTheme(next);
    this.applyTheme(next);
  }

  navigateTo(view, payload = {}) {
    this.currentView = view;
    if (payload.chapterId) this.currentChapterId = payload.chapterId;
    if (payload.notionId) this.currentNotionId = payload.notionId;
    if (payload.quizId) this.currentQuizId = payload.quizId;

    this.render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navigateToNotion(notionId) {
    const notion = this.allNotions.find(n => n.id === notionId);
    if (!notion) return;
    this.currentChapterId = notion.chapterId;
    this.currentNotionId = notion.id;
    this.navigateTo("course");
  }

  render() {
    // Masquer toutes les vues
    document.querySelectorAll(".app-view").forEach(el => el.classList.remove("active"));

    // Mettre à jour la navigation active
    document.querySelectorAll(".nav-link").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === this.currentView);
    });

    // Mettre à jour l'indicateur global dans la barre supérieure
    const globalStats = this.progressTracker.getGlobalStats(this.chapters);
    const globalBar = document.getElementById("global-progress-bar-fill");
    const globalPercentText = document.getElementById("global-progress-text");
    if (globalBar) globalBar.style.width = `${globalStats.percent}%`;
    if (globalPercentText) globalPercentText.textContent = `${globalStats.percent}%`;

    if (this.currentView === "dashboard") {
      this.renderDashboard();
      document.getElementById("view-dashboard").classList.add("active");
    } else if (this.currentView === "course") {
      this.renderCourse();
      document.getElementById("view-course").classList.add("active");
    } else if (this.currentView === "glossary") {
      this.renderGlossary();
      document.getElementById("view-glossary").classList.add("active");
    } else if (this.currentView === "tools") {
      this.renderTools();
      document.getElementById("view-tools").classList.add("active");
    } else if (this.currentView === "quiz") {
      this.renderQuizHub();
      document.getElementById("view-quiz").classList.add("active");
    }

    if (window.renderMathInElement) {
      window.renderMathInElement(document.body, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }

  renderDashboard() {
    const container = document.getElementById("dashboard-content-area");
    if (!container) return;

    const resumeNotionId = this.progressTracker.getResumePoint();
    const resumeNotion = this.allNotions.find(n => n.id === resumeNotionId) || this.allNotions[0];
    const globalStats = this.progressTracker.getGlobalStats(this.chapters);

    let html = `
      <!-- Bannière d'accueil -->
      <div class="hero-welcome-card">
        <div class="hero-content">
          <span class="hero-badge"><i class="fas fa-graduation-cap"></i> UNIPRO — Licence 1 Génie Informatique</span>
          <h1 class="hero-title">Mon espace Mathématiques — Licence 1 Génie Informatique | UNIPRO</h1>
          <p class="hero-desc">
            Plateforme interactive conçue pour une compréhension intuitive, progressive et rigoureuse des 5 chapitres fondamentaux de Licence 1.
          </p>

          <div class="hero-actions">
            <button class="btn btn-primary btn-lg pulse-btn" id="hero-resume-btn">
              <i class="fas fa-play"></i> Reprendre mon cours : <strong>${resumeNotion.title.split(' - ')[0]}</strong>
            </button>
            <button class="btn btn-outline btn-lg" id="hero-glossary-btn">
              <i class="fas fa-search"></i> Glossaire & Formules
            </button>
          </div>
        </div>

        <div class="hero-stats-panel">
          <div class="stat-bubble">
            <span class="stat-number">${globalStats.completed} / ${globalStats.total}</span>
            <span class="stat-label">Notions Maîtrisées</span>
          </div>
          <div class="stat-bubble">
            <span class="stat-number">${globalStats.percent}%</span>
            <span class="stat-label">Progression Personnelle</span>
          </div>
        </div>
      </div>

      <!-- Point d'avancement & Gestion de la progression individuelle -->
      <div class="student-status-alert">
        <div class="alert-icon"><i class="fas fa-user-graduate"></i></div>
        <div class="alert-content">
          <h4>Progression Individuelle & Point de Cours :</h4>
          <p>
            Chaque étudiant dispose de sa propre progression sauvegardée sur son appareil.
            ${globalStats.completed === 0 ? `
              Tu démarres avec une progression 100% neuve. Tu peux commencer dès le premier chapitre ou te synchroniser directement avec l'avancement actuel de la classe.
            ` : `
              Tu as validé <strong>${globalStats.completed} notion(s)</strong> sur ${globalStats.total}.
            `}
          </p>
          <div class="student-sync-actions" style="margin-top: 0.6rem; display: flex; gap: 0.5rem; flex-wrap: wrap;">
            <button class="btn btn-sm btn-primary" id="btn-jump-surjection">
              <i class="fas fa-flag-checkered"></i> Point de la classe : Surjection
            </button>
            <button class="btn btn-sm btn-outline" id="btn-load-class-checkpoint" title="Marquer les notions précédentes comme validées et reprendre à la surjection">
              <i class="fas fa-sync-alt"></i> Synchroniser avancement classe
            </button>
            <button class="btn btn-sm btn-outline text-muted" id="btn-reset-prog" title="Remettre à zéro la progression sur ce navigateur">
              <i class="fas fa-undo"></i> Réinitialiser
            </button>
          </div>
        </div>
      </div>

      <!-- Les 5 Chapitres en cartes -->
      <h2 class="section-title"><i class="fas fa-book-open"></i> Les Cinq Chapitres du Programme</h2>
      <div class="chapters-grid">
        ${this.chapters.map(ch => {
          const stats = this.progressTracker.getChapterStats(ch);
          return `
            <div class="chapter-card" data-ch="${ch.id}">
              <div class="ch-card-header">
                <div class="ch-icon-wrap"><i class="${ch.icon}"></i></div>
                <div class="ch-meta">
                  <span class="ch-badge">${stats.completed} / ${stats.total} notions</span>
                  <h3 class="ch-title">${ch.title}</h3>
                </div>
              </div>

              <p class="ch-desc">${ch.description}</p>

              <div class="ch-progress-box">
                <div class="ch-progress-bar">
                  <div class="ch-progress-fill" style="width: ${stats.percent}%"></div>
                </div>
                <div class="ch-progress-text">
                  <span>Avancement</span>
                  <strong>${stats.percent}%</strong>
                </div>
              </div>

              <div class="ch-card-footer">
                <button class="btn btn-outline btn-block ch-open-btn" data-ch="${ch.id}">
                  Accéder au Chapitre <i class="fas fa-arrow-right"></i>
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <!-- Outils interactifs rapides -->
      <h2 class="section-title"><i class="fas fa-tools"></i> Laboratoires & Outils Interactifs</h2>
      <div class="tools-quick-grid">
        <div class="tool-quick-card" id="tool-card-sagittal">
          <i class="fas fa-project-diagram tool-quick-icon"></i>
          <h4>Diagrammes Sagittaux</h4>
          <p>Visualise et teste interactivement Injection, Surjection et Bijection avec les flèches.</p>
        </div>
        <div class="tool-quick-card" id="tool-card-quadratic">
          <i class="fas fa-chart-line tool-quick-icon"></i>
          <h4>Second Degré & Tableau de Signes</h4>
          <p>Calcule $\\Delta$, les racines, la forme canonique et affiche le tableau de signes en temps réel.</p>
        </div>
        <div class="tool-quick-card" id="tool-card-matrix">
          <i class="fas fa-th tool-quick-icon"></i>
          <h4>Calculateur Matriciel 2x2</h4>
          <p>Multiplication ligne par colonne, déterminant et inverse avec étapes intermédiaires.</p>
        </div>
      </div>
    `;

    container.innerHTML = html;

    // Événements du Dashboard
    document.getElementById("hero-resume-btn").onclick = () => this.navigateToNotion(resumeNotion.id);
    document.getElementById("hero-glossary-btn").onclick = () => this.navigateTo("glossary");
    document.getElementById("btn-jump-surjection").onclick = () => this.navigateToNotion("notion-1-c4");

    const btnLoadClass = document.getElementById("btn-load-class-checkpoint");
    if (btnLoadClass) {
      btnLoadClass.onclick = () => {
        if (confirm("Voulez-vous synchroniser votre progression avec le point de cours actuel de la classe (reprise à la Surjection) ?")) {
          this.progressTracker.loadClassCheckpoint();
          this.render();
        }
      };
    }

    const btnReset = document.getElementById("btn-reset-prog");
    if (btnReset) {
      btnReset.onclick = () => {
        if (confirm("Voulez-vous réinitialiser votre progression sur ce navigateur ?")) {
          this.progressTracker.resetProgress();
          this.render();
        }
      };
    }

    container.querySelectorAll(".ch-open-btn").forEach(btn => {
      btn.onclick = () => {
        const chId = btn.dataset.ch;
        const targetCh = this.chapters.find(c => c.id === chId);
        const firstNotion = targetCh.parts[0].notions[0];
        // Chaque élève reprend là où IL s'est arrêté : son point de reprise s'il est dans ce chapitre,
        // sinon la première notion non terminée, sinon la première notion
        const notionsOfCh = targetCh.parts.flatMap(p => p.notions);
        const resumeId = this.progressTracker.getResumePoint();
        const target = notionsOfCh.find(n => n.id === resumeId)
          || notionsOfCh.find(n => !this.progressTracker.isNotionCompleted(n.id))
          || firstNotion;
        this.navigateToNotion(target.id);
      };
    });

    document.getElementById("tool-card-sagittal").onclick = () => this.navigateTo("tools", { tool: "sagittal" });
    document.getElementById("tool-card-quadratic").onclick = () => this.navigateTo("tools", { tool: "quadratic" });
    document.getElementById("tool-card-matrix").onclick = () => this.navigateTo("tools", { tool: "matrix" });
  }

  renderCourse() {
    const chapter = this.chapters.find(c => c.id === this.currentChapterId) || this.chapters[0];
    const notion = this.allNotions.find(n => n.id === this.currentNotionId) || chapter.parts[0].notions[0];

    // Rendu de la Sidebar du cours
    const sidebar = document.getElementById("course-sidebar");
    if (sidebar) {
      let sideHtml = `
        <div class="sidebar-header">
          <button class="btn btn-sm btn-ghost" id="sidebar-back-dash">
            <i class="fas fa-chevron-left"></i> Tableau de bord
          </button>
          <div class="sidebar-ch-select-wrap">
            <select class="form-select" id="sidebar-chapter-select">
              ${this.chapters.map(c => `
                <option value="${c.id}" ${c.id === chapter.id ? 'selected' : ''}>${c.title}</option>
              `).join('')}
            </select>
          </div>
        </div>

        <div class="sidebar-tree">
          ${chapter.parts.map(part => `
            <div class="part-tree-group">
              <div class="part-tree-header">
                <span class="part-tree-title">${part.title}</span>
                ${part.badge ? `<span class="part-badge">${part.badge}</span>` : ''}
              </div>

              <div class="part-tree-items">
                ${part.notions.map(not => {
                  const isCur = not.id === notion.id;
                  const isDone = this.progressTracker.isNotionCompleted(not.id);
                  return `
                    <button class="notion-tree-item ${isCur ? 'active' : ''} ${not.isCurrentFocus ? 'is-focus' : ''}" data-id="${not.id}">
                      <i class="fas ${isDone ? 'fa-check-circle text-success' : (isCur ? 'fa-arrow-circle-right text-primary' : 'fa-circle text-muted')}"></i>
                      <span class="tree-notion-title">${not.title.split(' - ')[1] || not.title}</span>
                      ${not.isCurrentFocus ? '<span class="focus-pill">Reprise</span>' : ''}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      `;
      sidebar.innerHTML = sideHtml;

      document.getElementById("sidebar-back-dash").onclick = () => this.navigateTo("dashboard");
      document.getElementById("sidebar-chapter-select").onchange = (e) => {
        const newCh = this.chapters.find(c => c.id === e.target.value);
        this.navigateToNotion(newCh.parts[0].notions[0].id);
      };

      sidebar.querySelectorAll(".notion-tree-item").forEach(item => {
        item.onclick = () => this.navigateToNotion(item.dataset.id);
      });
    }

    // Affichage de la notion dans le visualiseur
    this.courseViewer.setContext(chapter, notion, this.allNotions);
  }

  renderGlossary() {
    const container = document.getElementById("glossary-content-area");
    if (!container) return;

    let html = `
      <div class="glossary-header">
        <h2><i class="fas fa-book"></i> Formulaire & Glossaire de Recherche Rapide</h2>
        <p>Retrouve instantanément n'importe quelle définition, formule ou théorème parmi les 5 chapitres.</p>

        <div class="glossary-search-box">
          <i class="fas fa-search search-icon"></i>
          <input type="text" id="glossary-search-input" class="form-control" placeholder="Rechercher une notion (ex: surjection, discriminant, déterminant, de morgan...)" />
        </div>
      </div>

      <div class="glossary-cards-grid" id="glossary-results-grid">
        <!-- Rendu dynamique -->
      </div>
    `;

    container.innerHTML = html;

    const renderItems = (query = "") => {
      const q = query.toLowerCase().trim();
      const filtered = glossaryData.filter(item => 
        item.term.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        ((glossarySimple[item.id] || {}).simple || '').toLowerCase().includes(q)
      );

      const grid = document.getElementById("glossary-results-grid");
      if (!grid) return;

      if (filtered.length === 0) {
        grid.innerHTML = `<div class="no-results"><i class="fas fa-search"></i> Aucun résultat trouvé pour "${query}".</div>`;
        return;
      }

      grid.innerHTML = filtered.map(item => `
        <div class="glossary-card">
          <div class="gl-cat"><i class="fas fa-tag"></i> ${item.category}</div>
          <h3 class="gl-term">${item.term}</h3>
          <p class="gl-def">${item.definition}</p>
          <div class="gl-formula">$$${item.formula}$$</div>
          ${(typeof glossarySimple !== 'undefined' && glossarySimple[item.id]) ? `
          <div class="gl-simple"><strong><i class="fas fa-seedling"></i> En mots simples :</strong> ${glossarySimple[item.id].simple}</div>
          <div class="gl-example"><strong><i class="fas fa-pen"></i> Exemple :</strong> ${glossarySimple[item.id].example}</div>` : ''}
        </div>
      `).join('');

      if (window.renderMathInElement) {
        window.renderMathInElement(grid, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false
        });
      }
    };

    renderItems();

    const searchInput = document.getElementById("glossary-search-input");
    if (searchInput) {
      searchInput.oninput = (e) => renderItems(e.target.value);
    }
  }

  renderTools() {
    const container = document.getElementById("tools-content-area");
    if (!container) return;

    let html = `
      <div class="tools-page-header">
        <h2><i class="fas fa-flask"></i> Laboratoires & Visualisations Interactives</h2>
        <p>Explore et manipule concrètement les objets mathématiques pour développer ton intuition.</p>

        <div class="tools-tabs">
          <button class="btn btn-sm btn-outline active" data-tab="tab-sagittal">
            <i class="fas fa-project-diagram"></i> Diagrammes Sagittaux (Injections / Surjections)
          </button>
          <button class="btn btn-sm btn-outline" data-tab="tab-quadratic">
            <i class="fas fa-chart-line"></i> Second Degré & Tableaux de Signes
          </button>
          <button class="btn btn-sm btn-outline" data-tab="tab-matrix">
            <i class="fas fa-th"></i> Calculateur Matriciel 2x2
          </button>
        </div>
      </div>

      <div class="tool-tab-content active" id="tab-sagittal">
        <div id="full-sagittal-container"></div>
      </div>

      <div class="tool-tab-content" id="tab-quadratic">
        <div id="full-quadratic-container"></div>
      </div>

      <div class="tool-tab-content" id="tab-matrix">
        <div id="full-matrix-container"></div>
      </div>
    `;

    container.innerHTML = html;

    new SagittalDiagram("full-sagittal-container");
    new QuadraticExplorer("full-quadratic-container");
    new MatrixCalculator("full-matrix-container");

    container.querySelectorAll(".tools-tabs button").forEach(btn => {
      btn.onclick = () => {
        container.querySelectorAll(".tools-tabs button").forEach(b => b.classList.remove("active"));
        container.querySelectorAll(".tool-tab-content").forEach(c => c.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(btn.dataset.tab).classList.add("active");
      };
    });
  }

  renderQuizHub() {
    const container = document.getElementById("quiz-hub-area");
    if (!container) return;

    const quizList = Object.values(quizzesData);

    let html = `
      <div class="quiz-hub-header">
        <h2><i class="fas fa-graduation-cap"></i> Espace Contrôles & Auto-Évaluations</h2>
        <p>Valide tes acquis avec des mini-tests après chaque notion et des contrôles complets par chapitre.</p>
      </div>

      <div class="quiz-selector-row">
        ${quizList.map(qz => {
          const pastScore = this.progressTracker.getQuizScore(qz.id);
          return `
            <div class="quiz-selection-card" data-qid="${qz.id}">
              <div class="q-card-top">
                <span class="q-chap-badge">${qz.chapterId}</span>
                ${pastScore ? `
                  <span class="score-badge">Dernier score : ${pastScore.score}/${pastScore.total}</span>
                ` : `<span class="score-badge not-done">Non tenté</span>`}
              </div>
              <h3 class="q-title">${qz.title}</h3>
              <p class="q-count">${qz.questions.length} questions interactives avec corrections détaillées</p>
              <button class="btn btn-sm btn-primary btn-start-quiz" data-qid="${qz.id}">
                ${pastScore ? 'Recommencer' : 'Commencer le test'} <i class="fas fa-play"></i>
              </button>
            </div>
          `;
        }).join('')}
      </div>

      <div id="quiz-active-zone" class="quiz-active-zone">
        <!-- QuizEngine inséré ici -->
      </div>
    `;

    container.innerHTML = html;

    // Charger par défaut le premier quiz (Applications - Surjection)
    this.quizEngine.loadQuiz(quizList[0]);

    container.querySelectorAll(".btn-start-quiz").forEach(btn => {
      btn.onclick = () => {
        const qid = btn.dataset.qid;
        const targetQz = quizList.find(q => q.id === qid);
        if (targetQz) {
          this.quizEngine.loadQuiz(targetQz);
          document.getElementById("quiz-active-zone").scrollIntoView({ behavior: "smooth" });
        }
      };
    });
  }

  attachGlobalEvents() {
    // Navigation principale
    document.querySelectorAll(".nav-link").forEach(btn => {
      btn.onclick = () => {
        const view = btn.dataset.view;
        this.navigateTo(view);
      };
    });

    // Bascule thème sombre / clair
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.onclick = () => this.toggleTheme();
    }
  }
}

// Initialisation au chargement du DOM
document.addEventListener("DOMContentLoaded", () => {
  window.app = new MathPlatformApp();
});
