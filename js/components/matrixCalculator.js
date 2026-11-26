// Composant Interactif : Calculateur Matriciel 2x2 avec Déroulement Pas à Pas

export class MatrixCalculator {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.state = {
      a11: 3, a12: 2,
      a21: 1, a22: 4,
      b11: 2, b12: 0,
      b21: 1, b22: 3,
      selectedOp: "mul" // "add", "sub", "mul", "invA"
    };
    this.render();
  }

  setMatrixValues(matrixKey, r, c, val) {
    const key = `${matrixKey}${r}${c}`;
    this.state[key] = parseFloat(val) || 0;
    this.render();
  }

  setOperation(op) {
    this.state.selectedOp = op;
    this.render();
  }

  calculate() {
    const { a11, a12, a21, a22, b11, b12, b21, b22, selectedOp } = this.state;
    const detA = a11 * a22 - a12 * a21;
    const detB = b11 * b22 - b12 * b21;

    let result = null;
    let steps = [];

    if (selectedOp === "add") {
      result = [
        [a11 + b11, a12 + b12],
        [a21 + b21, a22 + b22]
      ];
      steps = [
        `$c_{1,1} = a_{1,1} + b_{1,1} = ${a11} + ${b11} = ${result[0][0]}$`,
        `$c_{1,2} = a_{1,2} + b_{1,2} = ${a12} + ${b12} = ${result[0][1]}$`,
        `$c_{2,1} = a_{2,1} + b_{2,1} = ${a21} + ${b21} = ${result[1][0]}$`,
        `$c_{2,2} = a_{2,2} + b_{2,2} = ${a22} + ${b22} = ${result[1][1]}$`
      ];
    } else if (selectedOp === "sub") {
      result = [
        [a11 - b11, a12 - b12],
        [a21 - b21, a22 - b22]
      ];
      steps = [
        `$c_{1,1} = a_{1,1} - b_{1,1} = ${a11} - (${b11}) = ${result[0][0]}$`,
        `$c_{1,2} = a_{1,2} - b_{1,2} = ${a12} - (${b12}) = ${result[0][1]}$`,
        `$c_{2,1} = a_{2,1} - b_{2,1} = ${a21} - (${b21}) = ${result[1][0]}$`,
        `$c_{2,2} = a_{2,2} - b_{2,2} = ${a22} - (${b22}) = ${result[1][1]}$`
      ];
    } else if (selectedOp === "mul") {
      const c11 = a11 * b11 + a12 * b21;
      const c12 = a11 * b12 + a12 * b22;
      const c21 = a21 * b11 + a22 * b21;
      const c22 = a21 * b12 + a22 * b22;
      result = [[c11, c12], [c21, c22]];
      steps = [
        `• Ligne 1 $\\times$ Colonne 1 : $c_{1,1} = (${a11})(${b11}) + (${a12})(${b21}) = ${a11*b11} + ${a12*b21} = ${c11}$`,
        `• Ligne 1 $\\times$ Colonne 2 : $c_{1,2} = (${a11})(${b12}) + (${a12})(${b22}) = ${a11*b12} + ${a12*b22} = ${c12}$`,
        `• Ligne 2 $\\times$ Colonne 1 : $c_{2,1} = (${a21})(${b11}) + (${a22})(${b21}) = ${a21*b11} + ${a22*b21} = ${c21}$`,
        `• Ligne 2 $\\times$ Colonne 2 : $c_{2,2} = (${a21})(${b12}) + (${a22})(${b22}) = ${a21*b12} + ${a22*b22} = ${c22}$`
      ];
    } else if (selectedOp === "invA") {
      if (detA !== 0) {
        result = [
          [(a22 / detA).toFixed(3), (-a12 / detA).toFixed(3)],
          [(-a21 / detA).toFixed(3), (a11 / detA).toFixed(3)]
        ];
        steps = [
          `1. Calcul du déterminant : $\\det(A) = (${a11})(${a22}) - (${a12})(${a21}) = ${a11*a22} - ${a12*a21} = ${detA}$`,
          `2. Comme $\\det(A) \\ne 0$, $A$ est inversible.`,
          `3. Permutation diagonale : $a_{1,1} \\leftrightarrow a_{2,2}$ ($${a11} \\leftrightarrow ${a22}$)`,
          `4. Inversion de signe non-diagonale : $a_{1,2} \\to -(${a12})$ et $a_{2,1} \\to -(${a21})$`,
          `5. Multiplication par $\\frac{1}{${detA}}$`
        ];
      } else {
        steps = [
          `Calcul du déterminant : $\\det(A) = (${a11})(${a22}) - (${a12})(${a21}) = 0$.`,
          `Puisque le déterminant est rigoureusement NUL, la matrice $A$ n'est PAS inversible (matrice singulière).`
        ];
      }
    }

    return {
      detA,
      detB,
      result,
      steps
    };
  }

  render() {
    if (!this.container) return;
    const { a11, a12, a21, a22, b11, b12, b21, b22, selectedOp } = this.state;
    const calc = this.calculate();

    let html = `
      <div class="matrix-widget-card">
        <div class="widget-header">
          <div class="widget-title">
            <i class="fas fa-th"></i> Calculateur Matriciel $2 \\times 2$ Pas à Pas
          </div>
          <p class="widget-desc">
            Saisis les coefficients des matrices $A$ et $B$ et choisis l'opération pour afficher le résultat ainsi que chaque étape de calcul détaillée.
          </p>
        </div>

        <div class="matrix-inputs-container">
          <!-- Matrice A -->
          <div class="matrix-box">
            <div class="matrix-name">Matrice $A$ :</div>
            <div class="matrix-grid-2x2">
              <input type="number" class="mat-cell" id="ma-11" value="${a11}" />
              <input type="number" class="mat-cell" id="ma-12" value="${a12}" />
              <input type="number" class="mat-cell" id="ma-21" value="${a21}" />
              <input type="number" class="mat-cell" id="ma-22" value="${a22}" />
            </div>
            <div class="matrix-meta">$\\det(A) = ${calc.detA}$</div>
          </div>

          <!-- Sélecteur d'opération -->
          <div class="matrix-op-selector">
            <button class="btn btn-sm ${selectedOp === 'mul' ? 'btn-primary' : 'btn-outline'}" id="btn-op-mul">
              $A \\times B$ (Produit)
            </button>
            <button class="btn btn-sm ${selectedOp === 'add' ? 'btn-primary' : 'btn-outline'}" id="btn-op-add">
              $A + B$ (Somme)
            </button>
            <button class="btn btn-sm ${selectedOp === 'sub' ? 'btn-primary' : 'btn-outline'}" id="btn-op-sub">
              $A - B$ (Différence)
            </button>
            <button class="btn btn-sm ${selectedOp === 'invA' ? 'btn-primary' : 'btn-outline'}" id="btn-op-inva">
              $A^{-1}$ (Inverse de $A$)
            </button>
          </div>

          <!-- Matrice B -->
          <div class="matrix-box ${selectedOp === 'invA' ? 'disabled-matrix' : ''}">
            <div class="matrix-name">Matrice $B$ :</div>
            <div class="matrix-grid-2x2">
              <input type="number" class="mat-cell" id="mb-11" value="${b11}" ${selectedOp === 'invA' ? 'disabled' : ''} />
              <input type="number" class="mat-cell" id="mb-12" value="${b12}" ${selectedOp === 'invA' ? 'disabled' : ''} />
              <input type="number" class="mat-cell" id="mb-21" value="${b21}" ${selectedOp === 'invA' ? 'disabled' : ''} />
              <input type="number" class="mat-cell" id="mb-22" value="${b22}" ${selectedOp === 'invA' ? 'disabled' : ''} />
            </div>
            <div class="matrix-meta">$\\det(B) = ${calc.detB}$</div>
          </div>
        </div>

        <!-- Zone de résultat -->
        <div class="matrix-result-section">
          <div class="result-box-header">
            <h4><i class="fas fa-equals"></i> Résultat et Calculs Détaillés :</h4>
          </div>

          ${calc.result ? `
            <div class="result-matrix-display">
              <div class="matrix-bracket-wrap">
                <span class="matrix-bracket-left">[</span>
                <div class="matrix-grid-2x2 matrix-result-grid">
                  <div class="res-cell">${calc.result[0][0]}</div>
                  <div class="res-cell">${calc.result[0][1]}</div>
                  <div class="res-cell">${calc.result[1][0]}</div>
                  <div class="res-cell">${calc.result[1][1]}</div>
                </div>
                <span class="matrix-bracket-right">]</span>
              </div>
            </div>
          ` : `
            <div class="alert alert-danger">
              <i class="fas fa-times-circle"></i> Non inversible : $\\det(A) = 0$.
            </div>
          `}

          <div class="matrix-steps-list">
            ${calc.steps.map(s => `<div class="step-item">${s}</div>`).join('')}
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

  attachEvents() {
    const bindCell = (id, matKey, r, c) => {
      const el = this.container.querySelector(id);
      if (el) {
        el.oninput = () => this.setMatrixValues(matKey, r, c, el.value);
      }
    };

    bindCell("#ma-11", "a", 1, 1);
    bindCell("#ma-12", "a", 1, 2);
    bindCell("#ma-21", "a", 2, 1);
    bindCell("#ma-22", "a", 2, 2);

    bindCell("#mb-11", "b", 1, 1);
    bindCell("#mb-12", "b", 1, 2);
    bindCell("#mb-21", "b", 2, 1);
    bindCell("#mb-22", "b", 2, 2);

    const btnMul = this.container.querySelector("#btn-op-mul");
    const btnAdd = this.container.querySelector("#btn-op-add");
    const btnSub = this.container.querySelector("#btn-op-sub");
    const btnInvA = this.container.querySelector("#btn-op-inva");

    if (btnMul) btnMul.onclick = () => this.setOperation("mul");
    if (btnAdd) btnAdd.onclick = () => this.setOperation("add");
    if (btnSub) btnSub.onclick = () => this.setOperation("sub");
    if (btnInvA) btnInvA.onclick = () => this.setOperation("invA");
  }
}
