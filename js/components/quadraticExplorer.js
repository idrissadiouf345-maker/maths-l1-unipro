// Composant Interactif : Explorateur du Second Degré et Générateur de Tableau de Signes

export class QuadraticExplorer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.state = {
      a: 1,
      b: -3,
      c: -4
    };
    this.render();
  }

  setCoefficients(a, b, c) {
    this.state.a = parseFloat(a) || 0;
    this.state.b = parseFloat(b) || 0;
    this.state.c = parseFloat(c) || 0;
    this.render();
  }

  calculate() {
    const { a, b, c } = this.state;
    if (a === 0) {
      return { isQuadratic: false };
    }

    const delta = b * b - 4 * a * c;
    const vertexX = -b / (2 * a);
    const vertexY = -delta / (4 * a);

    let roots = [];
    if (delta > 0) {
      const r1 = (-b - Math.sqrt(delta)) / (2 * a);
      const r2 = (-b + Math.sqrt(delta)) / (2 * a);
      roots = [Math.min(r1, r2), Math.max(r1, r2)];
    } else if (delta === 0) {
      roots = [vertexX];
    }

    return {
      isQuadratic: true,
      delta,
      roots,
      vertexX,
      vertexY
    };
  }

  render() {
    if (!this.container) return;
    const { a, b, c } = this.state;
    const calc = this.calculate();

    let html = `
      <div class="quadratic-widget-card">
        <div class="widget-header">
          <div class="widget-title">
            <i class="fas fa-chart-line"></i> Laboratoire Interactif du Second Degré & Tableau de Signes
          </div>
          <p class="widget-desc">
            Modifie les coefficients $a$, $b$, $c$ pour observer en direct le calcul pas à pas de $\\Delta$, la forme canonique, la factorisation et le <strong>tableau de signes</strong>.
          </p>
        </div>

        <!-- Contrôleurs des coefficients -->
        <div class="coeff-inputs-row">
          <div class="coeff-input-group">
            <label for="input-a">Coefficient $a$ ($\\ne 0$) :</label>
            <input type="number" id="input-a" class="form-control" value="${a}" step="0.5" />
          </div>
          <div class="coeff-input-group">
            <label for="input-b">Coefficient $b$ :</label>
            <input type="number" id="input-b" class="form-control" value="${b}" step="0.5" />
          </div>
          <div class="coeff-input-group">
            <label for="input-c">Coefficient $c$ :</label>
            <input type="number" id="input-c" class="form-control" value="${c}" step="0.5" />
          </div>
          <div class="coeff-actions">
            <button class="btn btn-sm btn-outline" id="btn-quad-preset-2roots">2 Racines</button>
            <button class="btn btn-sm btn-outline" id="btn-quad-preset-1root">Racine Double</button>
            <button class="btn btn-sm btn-outline" id="btn-quad-preset-0root">Sans Racine (Δ < 0)</button>
          </div>
        </div>

        ${!calc.isQuadratic ? `
          <div class="alert alert-warning">
            <i class="fas fa-exclamation-triangle"></i> Le coefficient $a$ vaut 0 ! Il s'agit d'une équation linéaire du premier degré : $${b}x + ${c} = 0$.
          </div>
        ` : `
          <!-- Résumé mathématique pas à pas -->
          <div class="quadratic-results-grid">
            <div class="result-tile">
              <span class="tile-label">Polynôme étudié :</span>
              <span class="tile-math">$P(x) = ${a === 1 ? '' : (a === -1 ? '-' : a)}x^2 ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}x ${c >= 0 ? '+ ' + c : '- ' + Math.abs(c)}$</span>
            </div>
            <div class="result-tile">
              <span class="tile-label">Discriminant $\\Delta$ :</span>
              <span class="tile-math">$\\Delta = (${b})^2 - 4(${a})(${c}) = ${calc.delta.toFixed(2)}$</span>
              <span class="badge ${calc.delta > 0 ? 'badge-success' : (calc.delta === 0 ? 'badge-warning' : 'badge-danger')}">
                ${calc.delta > 0 ? 'Δ > 0 (2 racines réelles)' : (calc.delta === 0 ? 'Δ = 0 (1 racine double)' : 'Δ < 0 (0 racine réelle)')}
              </span>
            </div>
            <div class="result-tile">
              <span class="tile-label">Forme canonique :</span>
              <span class="tile-math">
                $P(x) = ${a}\\left(x ${calc.vertexX >= 0 ? '- ' + calc.vertexX.toFixed(2) : '+ ' + Math.abs(calc.vertexX).toFixed(2)}\\right)^2 ${calc.vertexY >= 0 ? '+ ' + calc.vertexY.toFixed(2) : '- ' + Math.abs(calc.vertexY).toFixed(2)}$
              </span>
            </div>
            <div class="result-tile">
              <span class="tile-label">Sommet de la parabole :</span>
              <span class="tile-math">$S\\left(${calc.vertexX.toFixed(2)}, \\; ${calc.vertexY.toFixed(2)}\\right)$</span>
              <span class="badge badge-info">${a > 0 ? 'Parabole tournée vers le haut (Minimum)' : 'Parabole tournée vers le bas (Maximum)'}</span>
            </div>
          </div>

          <!-- Tableau de signes généré automatiquement -->
          <div class="sign-table-wrapper">
            <h4 class="table-title"><i class="fas fa-table"></i> Tableau de Signes de $P(x)$</h4>
            <div class="sign-table">
              <div class="sign-row sign-header-row">
                <div class="sign-cell sign-head-label">$x$</div>
                <div class="sign-cell sign-inf">$-\\infty$</div>
                ${calc.delta > 0 ? `
                  <div class="sign-cell sign-zone"></div>
                  <div class="sign-cell sign-root-val">$x_1 = ${calc.roots[0].toFixed(2)}$</div>
                  <div class="sign-cell sign-zone"></div>
                  <div class="sign-cell sign-root-val">$x_2 = ${calc.roots[1].toFixed(2)}$</div>
                  <div class="sign-cell sign-zone"></div>
                ` : (calc.delta === 0 ? `
                  <div class="sign-cell sign-zone"></div>
                  <div class="sign-cell sign-root-val">$x_0 = ${calc.roots[0].toFixed(2)}$</div>
                  <div class="sign-cell sign-zone"></div>
                ` : `
                  <div class="sign-cell sign-zone-full"></div>
                `)}
                <div class="sign-cell sign-inf">$+\\infty$</div>
              </div>

              <div class="sign-row sign-content-row">
                <div class="sign-cell sign-head-label">$P(x)$</div>
                <div class="sign-cell"></div>
                ${calc.delta > 0 ? `
                  <div class="sign-cell sign-symbol">${a > 0 ? '+' : '-'}</div>
                  <div class="sign-cell sign-zero">0</div>
                  <div class="sign-cell sign-symbol">${a > 0 ? '-' : '+'}</div>
                  <div class="sign-cell sign-zero">0</div>
                  <div class="sign-cell sign-symbol">${a > 0 ? '+' : '-'}</div>
                ` : (calc.delta === 0 ? `
                  <div class="sign-cell sign-symbol">${a > 0 ? '+' : '-'}</div>
                  <div class="sign-cell sign-zero">0</div>
                  <div class="sign-cell sign-symbol">${a > 0 ? '+' : '-'}</div>
                ` : `
                  <div class="sign-cell sign-symbol-full">${a > 0 ? '+' : '-'} (Signe constant de $a$)</div>
                `)}
                <div class="sign-cell"></div>
              </div>
            </div>
            <p class="sign-rule-memo">
              <i class="fas fa-lightbulb"></i> <strong>Règle d'or :</strong> Le trinôme est toujours du signe de $a = ${a}$ à l'extérieur des racines, et du signe opposé ($-a = ${-a}$) entre les racines.
            </p>
          </div>
        `}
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
    const inA = this.container.querySelector("#input-a");
    const inB = this.container.querySelector("#input-b");
    const inC = this.container.querySelector("#input-c");

    const update = () => {
      this.setCoefficients(inA.value, inB.value, inC.value);
    };

    if (inA) inA.oninput = update;
    if (inB) inB.oninput = update;
    if (inC) inC.oninput = update;

    const b2r = this.container.querySelector("#btn-quad-preset-2roots");
    const b1r = this.container.querySelector("#btn-quad-preset-1root");
    const b0r = this.container.querySelector("#btn-quad-preset-0root");

    if (b2r) b2r.onclick = () => this.setCoefficients(1, -3, -4);
    if (b1r) b1r.onclick = () => this.setCoefficients(2, -4, 2);
    if (b0r) b0r.onclick = () => this.setCoefficients(1, 2, 5);
  }
}
