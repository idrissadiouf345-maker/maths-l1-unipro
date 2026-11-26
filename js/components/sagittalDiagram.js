// Composant Interactif : Diagramme Sagittal pour Injection, Surjection, Bijection

export class SagittalDiagram {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.state = {
      domain: ["x1", "x2", "x3"],
      codomain: ["y1", "y2", "y3", "y4"],
      // mapping: { xIndex: yIndex }
      mapping: { 0: 0, 1: 1, 2: 2 } // Initialement injectif
    };
    this.render();
  }

  setPreset(type) {
    if (type === "injective") {
      this.state.domain = ["x1", "x2", "x3"];
      this.state.codomain = ["y1", "y2", "y3", "y4"];
      this.state.mapping = { 0: 0, 1: 1, 2: 2 };
    } else if (type === "surjective") {
      this.state.domain = ["x1", "x2", "x3", "x4"];
      this.state.codomain = ["y1", "y2", "y3"];
      this.state.mapping = { 0: 0, 1: 1, 2: 2, 3: 1 };
    } else if (type === "bijective") {
      this.state.domain = ["x1", "x2", "x3"];
      this.state.codomain = ["y1", "y2", "y3"];
      this.state.mapping = { 0: 0, 1: 1, 2: 2 };
    } else if (type === "neither") {
      this.state.domain = ["x1", "x2", "x3"];
      this.state.codomain = ["y1", "y2", "y3", "y4"];
      this.state.mapping = { 0: 0, 1: 0, 2: 1 };
    }
    this.render();
  }

  setMapping(xIdx, yIdx) {
    this.state.mapping[xIdx] = parseInt(yIdx, 10);
    this.render();
  }

  analyze() {
    const { domain, codomain, mapping } = this.state;
    // Vérifier si c'est une application (chaque x a exactement 1 flèche)
    const isFunction = domain.every((_, i) => mapping[i] !== undefined);
    
    // Antécédents par y
    const antecedentsCount = {};
    codomain.forEach((_, j) => antecedentsCount[j] = 0);
    Object.values(mapping).forEach(yIdx => {
      if (antecedentsCount[yIdx] !== undefined) {
        antecedentsCount[yIdx]++;
      }
    });

    const isInjective = isFunction && Object.values(antecedentsCount).every(count => count <= 1);
    const isSurjective = isFunction && Object.values(antecedentsCount).every(count => count >= 1);
    const isBijective = isInjective && isSurjective;

    return {
      isFunction,
      isInjective,
      isSurjective,
      isBijective,
      antecedentsCount
    };
  }

  render() {
    if (!this.container) return;
    const { domain, codomain, mapping } = this.state;
    const analysis = this.analyze();

    let html = `
      <div class="sagittal-widget-card">
        <div class="widget-header">
          <div class="widget-title">
            <i class="fas fa-project-diagram"></i> Simulateur Interactif de Diagrammes Sagittaux
          </div>
          <p class="widget-desc">
            Explore visuellement les propriétés d'une application entre l'ensemble de départ $E$ et l'ensemble d'arrivée $F$. Teste les préréglages ou modifie les flèches manuellement.
          </p>
        </div>

        <div class="preset-buttons">
          <button class="btn btn-outline btn-sm ${analysis.isInjective && !analysis.isSurjective ? 'active' : ''}" id="btn-preset-inj">
            <i class="fas fa-arrow-right"></i> Exemple Injective (non surjective)
          </button>
          <button class="btn btn-outline btn-sm ${analysis.isSurjective && !analysis.isInjective ? 'active' : ''}" id="btn-preset-surj">
            <i class="fas fa-arrows-alt"></i> Exemple Surjective (non injective)
          </button>
          <button class="btn btn-outline btn-sm ${analysis.isBijective ? 'active' : ''}" id="btn-preset-bij">
            <i class="fas fa-check-double"></i> Exemple Bijective (1-à-1 parfait)
          </button>
          <button class="btn btn-outline btn-sm ${!analysis.isInjective && !analysis.isSurjective ? 'active' : ''}" id="btn-preset-neither">
            <i class="fas fa-times-circle"></i> Ni l'un ni l'autre
          </button>
        </div>

        <div class="diagram-canvas-area">
          <svg viewBox="0 0 540 280" class="sagittal-svg">
            <defs>
              <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#3b82f6" />
              </marker>
              <marker id="arrowhead-active" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#10b981" />
              </marker>
            </defs>

            <!-- Ovale Ensemble E (Départ) -->
            <ellipse cx="120" cy="140" rx="70" ry="110" class="set-ellipse set-ellipse-e" />
            <text x="120" y="24" class="set-label">Ensemble E (Départ)</text>

            <!-- Ovale Ensemble F (Arrivée) -->
            <ellipse cx="420" cy="140" rx="70" ry="110" class="set-ellipse set-ellipse-f" />
            <text x="420" y="24" class="set-label">Ensemble F (Arrivée)</text>

            <!-- Flèches -->
            ${domain.map((x, i) => {
              const yIdx = mapping[i];
              if (yIdx === undefined) return '';
              const xPos = 145;
              const yDomainPos = 60 + i * (160 / Math.max(1, domain.length - 1));
              const xTargetPos = 395;
              const yTargetPos = 60 + yIdx * (160 / Math.max(1, codomain.length - 1));
              return `
                <path d="M ${xPos} ${yDomainPos} C 260 ${yDomainPos}, 280 ${yTargetPos}, ${xTargetPos} ${yTargetPos}" 
                      class="diagram-arrow" marker-end="url(#arrowhead)" />
              `;
            }).join('')}

            <!-- Éléments E -->
            ${domain.map((x, i) => {
              const yPos = 60 + i * (160 / Math.max(1, domain.length - 1));
              return `
                <g class="diagram-node">
                  <circle cx="120" cy="${yPos}" r="14" class="node-circle node-circle-e" />
                  <text x="120" y="${yPos + 4}" class="node-text">${x}</text>
                </g>
              `;
            }).join('')}

            <!-- Éléments F -->
            ${codomain.map((y, j) => {
              const yPos = 60 + j * (160 / Math.max(1, codomain.length - 1));
              const antCount = analysis.antecedentsCount[j];
              return `
                <g class="diagram-node">
                  <circle cx="420" cy="${yPos}" r="14" class="node-circle node-circle-f ${antCount === 0 ? 'node-zero' : (antCount > 1 ? 'node-multi' : 'node-exact')}" />
                  <text x="420" y="${yPos + 4}" class="node-text">${y}</text>
                  <text x="460" y="${yPos + 4}" class="node-badge-text">(${antCount} antécédent${antCount > 1 ? 's' : ''})</text>
                </g>
              `;
            }).join('')}
          </svg>
        </div>

        <!-- Panneau de contrôle des flèches -->
        <div class="arrow-controller">
          <div class="controller-title"><i class="fas fa-sliders-h"></i> Configuration manuelle des images :</div>
          <div class="selectors-grid">
            ${domain.map((x, i) => `
              <div class="selector-item">
                <label>Image de <strong>${x}</strong> :</label>
                <select class="form-select arrow-select" data-x="${i}">
                  ${codomain.map((y, j) => `
                    <option value="${j}" ${mapping[i] === j ? 'selected' : ''}>$f(${x}) = ${y}$</option>
                  `).join('')}
                </select>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Diagnostic didactique temps réel -->
        <div class="analysis-results-box">
          <div class="status-badges">
            <span class="badge ${analysis.isInjective ? 'badge-success' : 'badge-danger'}">
              <i class="fas ${analysis.isInjective ? 'fa-check' : 'fa-times'}"></i> 
              Injectif : ${analysis.isInjective ? 'OUI' : 'NON'}
            </span>
            <span class="badge ${analysis.isSurjective ? 'badge-success' : 'badge-danger'}">
              <i class="fas ${analysis.isSurjective ? 'fa-check' : 'fa-times'}"></i> 
              Surjectif : ${analysis.isSurjective ? 'OUI' : 'NON'}
            </span>
            <span class="badge ${analysis.isBijective ? 'badge-success' : 'badge-warning'}">
              <i class="fas ${analysis.isBijective ? 'fa-check-double' : 'fa-info-circle'}"></i> 
              Bijectif : ${analysis.isBijective ? 'OUI (Bijection)' : 'NON'}
            </span>
          </div>

          <div class="analysis-commentary">
            ${this.getDiagnosticText(analysis)}
          </div>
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

  getDiagnosticText(analysis) {
    const { antecedentsCount } = analysis;
    let comments = [];

    // Diagnostic Injectif
    const multiAnts = Object.entries(antecedentsCount).filter(([_, count]) => count > 1);
    if (analysis.isInjective) {
      comments.push("✅ <strong>Injectivité vérifiée :</strong> Aucun élément d'arrivée ne reçoit plus d'une flèche (chaque $y$ a au plus 1 antécédent). Pas de collisions !");
    } else {
      const culprits = multiAnts.map(([idx]) => this.state.codomain[idx]).join(", ");
      comments.push(`❌ <strong>Non injective :</strong> L'élément <em>${culprits}</em> reçoit plusieurs flèches (plusieurs entrées atterrissent sur la même image).`);
    }

    // Diagnostic Surjectif
    const zeroAnts = Object.entries(antecedentsCount).filter(([_, count]) => count === 0);
    if (analysis.isSurjective) {
      comments.push("✅ <strong>Surjectivité vérifiée :</strong> Tout l'ensemble d'arrivée est couvert (aucun élément n'est orphelin, chaque $y$ a au moins 1 antécédent). $f(E) = F$.");
    } else {
      const orphelins = zeroAnts.map(([idx]) => this.state.codomain[idx]).join(", ");
      comments.push(`❌ <strong>Non surjective :</strong> L'élément <em>${orphelins}</em> n'a aucun antécédent (aucune flèche n'atterrit dessus). L'ensemble d'arrivée n'est pas entièrement couvert.`);
    }

    // Diagnostic Bijectif
    if (analysis.isBijective) {
      comments.push("🌟 <strong>BIJECTION PARFAITE :</strong> L'application est à la fois injective et surjective. Chaque élément de départ correspond exactement et uniquement à un élément d'arrivée. L'application admet une réciproque $f^{-1}$ !");
    }

    return comments.map(c => `<p class="comment-line">${c}</p>`).join("");
  }

  attachEvents() {
    const btnInj = this.container.querySelector("#btn-preset-inj");
    const btnSurj = this.container.querySelector("#btn-preset-surj");
    const btnBij = this.container.querySelector("#btn-preset-bij");
    const btnNeither = this.container.querySelector("#btn-preset-neither");

    if (btnInj) btnInj.onclick = () => this.setPreset("injective");
    if (btnSurj) btnSurj.onclick = () => this.setPreset("surjective");
    if (btnBij) btnBij.onclick = () => this.setPreset("bijective");
    if (btnNeither) btnNeither.onclick = () => this.setPreset("neither");

    this.container.querySelectorAll(".arrow-select").forEach(sel => {
      sel.onchange = (e) => {
        const xIdx = parseInt(e.target.dataset.x, 10);
        const yIdx = parseInt(e.target.value, 10);
        this.setMapping(xIdx, yIdx);
      };
    });
  }
}
