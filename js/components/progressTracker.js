// Gestionnaire de Progression et Sauvegarde Locale (localStorage)

const STORAGE_KEY = "maths_l1_learning_progress_v1";

export class ProgressTracker {
  constructor() {
    this.data = this.load();
  }

  load() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn("Erreur chargement localStorage:", e);
    }

    // État initial pour un nouvel utilisateur : progression 100% vierge et personnelle
    return {
      theme: "light",
      currentResumePoint: "notion-1-a1", // Premier cours par défaut
      completedNotions: [], // Progression vierge pour chaque nouvel étudiant
      completedExercises: {},
      quizScores: {}
    };
  }

  // Permet à un étudiant de se caler sur le rythme de la classe (reprise à la Surjection)
  loadClassCheckpoint() {
    this.data.currentResumePoint = "notion-1-c4";
    this.data.completedNotions = [
      "notion-1-a1",
      "notion-1-a2",
      "notion-1-b1",
      "notion-1-c1",
      "notion-1-c2",
      "notion-1-c3"
    ];
    this.save();
  }

  // Remise à zéro de la progression locale
  resetProgress() {
    this.data.completedNotions = [];
    this.data.completedExercises = {};
    this.data.quizScores = {};
    this.data.currentResumePoint = "notion-1-a1";
    this.save();
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (e) {
      console.warn("Erreur sauvegarde localStorage:", e);
    }
  }

  isNotionCompleted(notionId) {
    return this.data.completedNotions.includes(notionId);
  }

  toggleNotionCompleted(notionId) {
    const idx = this.data.completedNotions.indexOf(notionId);
    if (idx >= 0) {
      this.data.completedNotions.splice(idx, 1);
    } else {
      this.data.completedNotions.push(notionId);
    }
    this.save();
    return this.isNotionCompleted(notionId);
  }

  setResumePoint(notionId) {
    this.data.currentResumePoint = notionId;
    this.save();
  }

  getResumePoint() {
    return this.data.currentResumePoint || "notion-1-a1";
  }

  setTheme(theme) {
    this.data.theme = theme;
    this.save();
  }

  getTheme() {
    return this.data.theme || "light";
  }

  saveQuizScore(quizId, score, total) {
    this.data.quizScores[quizId] = { score, total, date: new Date().toISOString() };
    this.save();
  }

  getQuizScore(quizId) {
    return this.data.quizScores[quizId] || null;
  }

  // Calcul du taux de complétion d'un chapitre
  getChapterStats(chapter) {
    let total = 0;
    let completed = 0;

    chapter.parts.forEach(part => {
      part.notions.forEach(notion => {
        total++;
        if (this.isNotionCompleted(notion.id)) {
          completed++;
        }
      });
    });

    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, percent };
  }

  // Calcul du taux de progression global de la Licence 1
  getGlobalStats(allChapters) {
    let total = 0;
    let completed = 0;

    allChapters.forEach(ch => {
      const stats = this.getChapterStats(ch);
      total += stats.total;
      completed += stats.completed;
    });

    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, percent };
  }
}
