/* ==========================================================================
   mathtex.js — Zero-dependency LaTeX-subset -> native HTML5 MathML compiler
   Works 100% offline on file:// and http:// in modern browsers.
   ========================================================================== */
(function (root) {
  'use strict';

  const SYMBOLS = {
    // Greek lowercase
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ϵ', varepsilon: 'ε',
    zeta: 'ζ', eta: 'η', theta: 'θ', vartheta: 'ϑ', iota: 'ι', kappa: 'κ',
    lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', varpi: 'ϖ',
    rho: 'ρ', varrho: 'ϱ', sigma: 'σ', varsigma: 'ς', tau: 'τ', upsilon: 'υ',
    phi: 'ϕ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω',
    // Greek uppercase
    Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π',
    Sigma: 'Σ', Upsilon: 'Υ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω',
    // Calculus & special
    partial: '∂', nabla: '∇', infty: '∞', ell: 'ℓ', hbar: 'ℏ',
    circ: '°', prime: '′', ddots: '⋱', cdots: '⋯', ldots: '…', dots: '…'
  };

  const OPERATORS = {
    times: '×', cdot: '·', div: '÷', pm: '±', mp: '∓', ast: '∗', star: '⋆',
    leq: '≤', le: '≤', geq: '≥', ge: '≥', lt: '<', gt: '>', neq: '≠', ne: '≠',
    approx: '≈', equiv: '≡', nequiv: '≢', sim: '∼', simeq: '≃', propto: '∝', ll: '≪', gg: '≫',
    to: '→', rightarrow: '→', leftarrow: '←', leftrightarrow: '↔',
    Rightarrow: '⇒', Longrightarrow: '⟹', implies: '⇒', Leftarrow: '⇐', Longleftarrow: '⟸',
    Leftrightarrow: '⇔', Longleftrightarrow: '⟺', iff: '⇔', longrightarrow: '⟶', longleftarrow: '⟵',
    mapsto: '↦', in: '∈', notin: '∉', subset: '⊂', subseteq: '⊆',
    perp: '⊥', parallel: '∥', angle: '∠', forall: '∀', exists: '∃',
    therefore: '∴', because: '∵', mid: '∣', bullet: '•', cap: '∩', cup: '∪'
  };

  const BIG_OPS = {
    int: { ch: '∫', underOver: false },
    iint: { ch: '∬', underOver: false },
    iiint: { ch: '∭', underOver: false },
    oint: { ch: '∮', underOver: false },
    sum: { ch: '∑', underOver: true },
    prod: { ch: '∏', underOver: true },
    lim: { ch: 'lim', underOver: true, isText: true }
  };

  const FUNCTIONS = {
    sin: 'sin', cos: 'cos', tan: 'tan', cot: 'cot', sec: 'sec', csc: 'csc',
    arcsin: 'arcsin', arccos: 'arccos', arctan: 'arctan',
    sinh: 'sinh', cosh: 'cosh', tanh: 'tanh',
    ln: 'ln', log: 'log', exp: 'exp', min: 'min', max: 'max',
    grad: 'grad', div: 'div', curl: 'curl', rot: 'rot', det: 'det', const: 'const'
  };

  const SPACES = {
    ',': '0.16em', ':': '0.22em', ';': '0.28em', '!': '-0.12em',
    quad: '1em', qquad: '2em', ' ': '0.25em', enspace: '0.5em'
  };

  const DELIM_MAP = {
    '(': '(', ')': ')', '[': '[', ']': ']', '{': '{', '}': '}',
    '\\{': '{', '\\}': '}', '|': '|', '\\|': '‖', '.': '',
    '\\lvert': '|', '\\rvert': '|', '\\langle': '⟨', '\\rangle': '⟩'
  };

  function esc(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function tokenize(src) {
    const tokens = [];
    let i = 0;
    const n = src.length;
    while (i < n) {
      const ch = src[i];
      if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
        i++;
        continue;
      }
      if (ch === '~') {
        tokens.push({ type: 'space', val: '0.25em' });
        i++;
        continue;
      }
      if (ch === '\\') {
        i++;
        if (i >= n) break;
        const c = src[i];
        if (/[a-zA-Z]/.test(c)) {
          let cmd = '';
          while (i < n && /[a-zA-Z]/.test(src[i])) cmd += src[i++];
          tokens.push({ type: 'cmd', val: cmd });
        } else {
          i++;
          if (c === '\\') {
            tokens.push({ type: 'newline' });
          } else if (SPACES[c] !== undefined) {
            tokens.push({ type: 'space', val: SPACES[c] });
          } else if (c === '{' || c === '}' || c === '|') {
            tokens.push({ type: 'delim', val: '\\' + c });
          } else {
            tokens.push({ type: 'op', val: c });
          }
        }
        continue;
      }
      if (ch === '{') { tokens.push({ type: 'lbrace' }); i++; continue; }
      if (ch === '}') { tokens.push({ type: 'rbrace' }); i++; continue; }
      if (ch === '^') { tokens.push({ type: 'sup' }); i++; continue; }
      if (ch === '_') { tokens.push({ type: 'sub' }); i++; continue; }
      if (ch === '&') { tokens.push({ type: 'amp' }); i++; continue; }
      if (ch === "'") {
        let p = '';
        while (i < n && src[i] === "'") { p += '′'; i++; }
        tokens.push({ type: 'prime', val: p });
        continue;
      }
      if (/[0-9]/.test(ch)) {
        let num = '';
        while (i < n && /[0-9]/.test(src[i])) num += src[i++];
        if (i + 1 < n && src[i] === '.' && /[0-9]/.test(src[i + 1])) {
          num += '.';
          i++;
          while (i < n && /[0-9]/.test(src[i])) num += src[i++];
        }
        tokens.push({ type: 'num', val: num });
        continue;
      }
      if (/[a-zA-Z]/.test(ch)) {
        tokens.push({ type: 'ident', val: ch });
        i++;
        continue;
      }
      tokens.push({ type: 'op', val: ch });
      i++;
    }
    return tokens;
  }

  function extractRawText(src, posRef) {
    // Helper when parsing \text{...}, \mathrm{...}, \operatorname{...}, \color{...}
    while (posRef.i < src.length && /\s/.test(src[posRef.i])) posRef.i++;
    if (src[posRef.i] !== '{') return '';
    posRef.i++;
    let depth = 1;
    let out = '';
    while (posRef.i < src.length && depth > 0) {
      const c = src[posRef.i++];
      if (c === '{') { depth++; out += c; }
      else if (c === '}') { depth--; if (depth > 0) out += c; }
      else if (c === '\\' && posRef.i < src.length) {
        const next = src[posRef.i++];
        if (next === ',' || next === ';') out += ' ';
        else if (next === ' ') out += ' ';
        else out += next;
      } else {
        out += c;
      }
    }
    return out;
  }

  function idxToLetters(n) {
    let s = '';
    let x = n + 1;
    while (x > 0) {
      x--;
      s = String.fromCharCode(65 + (x % 26)) + s;
      x = Math.floor(x / 26);
    }
    return s;
  }

  function lettersToIdx(s) {
    let n = 0;
    for (let i = 0; i < s.length; i++) {
      n = n * 26 + (s.charCodeAt(i) - 64);
    }
    return n - 1;
  }

  function preprocessSafe(src) {
    const texts = [];
    let out = '';
    const ref = { i: 0 };
    while (ref.i < src.length) {
      if (src[ref.i] === '\\') {
        const m = src.slice(ref.i).match(/^\\(text|mathrm|operatorname|color|begin|end)(?![a-zA-Z])/);
        if (m) {
          const kind = m[1];
          ref.i += m[0].length;
          const raw = extractRawText(src, ref);
          const idx = texts.length;
          texts.push({ kind: kind, text: raw });
          out += ' \\FMTOK' + idxToLetters(idx) + ' ';
          continue;
        }
      }
      out += src[ref.i++];
    }
    return { src: out, texts: texts };
  }

  function texToMathML(tex, display) {
    const prep = preprocessSafe(tex);
    const tokens = tokenize(prep.src);
    const texts = prep.texts;
    let p = 0;

    function peek() { return tokens[p]; }
    function next() { return tokens[p++]; }

    function parseSequence(stopFn) {
      const parts = [];
      while (p < tokens.length) {
        const t = peek();
        if (stopFn && stopFn(t)) break;
        if (t.type === 'rbrace') break;
        parts.push(parseScripted());
      }
      if (parts.length === 0) return '<mrow></mrow>';
      if (parts.length === 1) return parts[0];
      return '<mrow>' + parts.join('') + '</mrow>';
    }

    function readDelim() {
      const t = next();
      if (!t) return '';
      if (t.type === 'delim') return DELIM_MAP[t.val] !== undefined ? DELIM_MAP[t.val] : t.val;
      if (t.type === 'op') return DELIM_MAP[t.val] !== undefined ? DELIM_MAP[t.val] : t.val;
      if (t.type === 'cmd') {
        const k = '\\' + t.val;
        if (DELIM_MAP[k] !== undefined) return DELIM_MAP[k];
      }
      return '';
    }

    function parseArg() {
      if (p >= tokens.length) return '<mrow></mrow>';
      const t = peek();
      if (t.type === 'lbrace') {
        next();
        const inner = parseSequence(function (tk) { return tk.type === 'rbrace'; });
        if (peek() && peek().type === 'rbrace') next();
        return inner;
      }
      return parseAtom();
    }

    function parseMatrix(env) {
      const rows = [];
      let row = [];
      while (p < tokens.length) {
        const t = peek();
        if (t.type === 'cmd' && t.val.indexOf('FMTOK') === 0) {
          const info = texts[lettersToIdx(t.val.slice(5))];
          if (info && info.kind === 'end' && info.text === env) {
            next();
            break;
          }
        }
        const cell = parseSequence(function (tk) {
          if (tk.type === 'amp' || tk.type === 'newline') return true;
          if (tk.type === 'cmd' && tk.val.indexOf('FMTOK') === 0) {
            const info = texts[lettersToIdx(tk.val.slice(5))];
            return info && info.kind === 'end' && info.text === env;
          }
          return false;
        });
        row.push('<mtd>' + cell + '</mtd>');
        if (peek() && peek().type === 'amp') {
          next();
        } else if (peek() && peek().type === 'newline') {
          next();
          rows.push('<mtr>' + row.join('') + '</mtr>');
          row = [];
        } else {
          rows.push('<mtr>' + row.join('') + '</mtr>');
          row = [];
        }
      }
      if (row.length > 0) rows.push('<mtr>' + row.join('') + '</mtr>');
      const table = '<mtable columnspacing="0.9em" rowspacing="0.4em">' + rows.join('') + '</mtable>';
      if (env === 'pmatrix') return '<mrow><mo stretchy="true">(</mo>' + table + '<mo stretchy="true">)</mo></mrow>';
      if (env === 'bmatrix') return '<mrow><mo stretchy="true">[</mo>' + table + '<mo stretchy="true">]</mo></mrow>';
      if (env === 'vmatrix') return '<mrow><mo stretchy="true">|</mo>' + table + '<mo stretchy="true">|</mo></mrow>';
      if (env === 'cases') return '<mrow><mo stretchy="true">{</mo>' + table + '</mrow>';
      return table;
    }

    function parseAtom() {
      const t = next();
      if (!t) return '<mrow></mrow>';
      if (t.type === 'lbrace') {
        const inner = parseSequence(function (tk) { return tk.type === 'rbrace'; });
        if (peek() && peek().type === 'rbrace') next();
        if (inner === '<mo>,</mo>') return '<mo lspace="0" rspace="0">,</mo>';
        return inner;
      }
      if (t.type === 'num') return '<mn>' + esc(t.val) + '</mn>';
      if (t.type === 'ident') return '<mi>' + esc(t.val) + '</mi>';
      if (t.type === 'space') return '<mspace width="' + t.val + '"/>';
      if (t.type === 'prime') return '<mo>' + t.val + '</mo>';
      if (t.type === 'delim') {
        const d = DELIM_MAP[t.val] || t.val;
        return '<mo stretchy="false">' + esc(d) + '</mo>';
      }
      if (t.type === 'op') {
        if (t.val === '-') return '<mo>−</mo>';
        if ('()[]{}|'.indexOf(t.val) !== -1) return '<mo stretchy="false">' + esc(t.val) + '</mo>';
        return '<mo>' + esc(t.val) + '</mo>';
      }
      if (t.type === 'cmd') {
        const c = t.val;
        if (c.indexOf('FMTOK') === 0) {
          const info = texts[lettersToIdx(c.slice(5))];
          if (!info) return '';
          if (info.kind === 'text' || info.kind === 'mathrm') {
            const lead = /^\s/.test(info.text) ? '<mspace width="0.22em"/>' : '';
            const trail = /\s$/.test(info.text) ? '<mspace width="0.22em"/>' : '';
            const core = info.text.trim();
            return (lead || trail)
              ? '<mrow>' + lead + (core ? '<mtext>' + esc(core) + '</mtext>' : '') + trail + '</mrow>'
              : '<mtext>' + esc(info.text) + '</mtext>';
          }
          if (info.kind === 'operatorname') {
            return '<mo rspace="0.18em">' + esc(info.text) + '</mo>';
          }
          if (info.kind === 'color') {
            const body = parseArg();
            return '<mrow style="color:' + esc(info.text) + '">' + body + '</mrow>';
          }
          if (info.kind === 'begin') {
            return parseMatrix(info.text);
          }
          return '';
        }
        if (c === 'frac' || c === 'dfrac' || c === 'tfrac') {
          const num = parseArg();
          const den = parseArg();
          return '<mfrac>' + num + den + '</mfrac>';
        }
        if (c === 'sqrt') {
          if (peek() && peek().type === 'op' && peek().val === '[') {
            next();
            const idx = parseSequence(function (tk) { return tk.type === 'op' && tk.val === ']'; });
            if (peek() && peek().val === ']') next();
            const rad = parseArg();
            return '<mroot>' + rad + idx + '</mroot>';
          }
          return '<msqrt>' + parseArg() + '</msqrt>';
        }
        if (c === 'left') {
          const ld = readDelim();
          const inner = parseSequence(function (tk) { return tk.type === 'cmd' && tk.val === 'right'; });
          let rd = '';
          if (peek() && peek().type === 'cmd' && peek().val === 'right') {
            next();
            rd = readDelim();
          }
          return '<mrow>' +
            (ld ? '<mo stretchy="true" symmetric="true">' + esc(ld) + '</mo>' : '') +
            inner +
            (rd ? '<mo stretchy="true" symmetric="true">' + esc(rd) + '</mo>' : '') +
            '</mrow>';
        }
        if (c === 'right') return '';
        if (c === 'mathbf' || c === 'boldsymbol' || c === 'bm') {
          const inner = parseArg();
          return '<mrow mathvariant="bold" style="font-weight:700">' +
            inner.replace(/<mi>/g, '<mi mathvariant="bold">') + '</mrow>';
        }
        if (c === 'mathit' || c === 'mathcal') return '<mrow style="font-style:italic">' + parseArg() + '</mrow>';
        if (c === 'overline') {
          return '<mrow class="math-overline">' + parseArg() + '</mrow>';
        }
        if (c === 'bar') {
          return '<mover accent="true">' + parseArg() + '<mo>¯</mo></mover>';
        }
        if (c === 'vec') {
          return '<mover accent="true">' + parseArg() + '<mo>→</mo></mover>';
        }
        if (c === 'hat') {
          return '<mover accent="true">' + parseArg() + '<mo>^</mo></mover>';
        }
        if (c === 'dot') {
          return '<mover accent="true">' + parseArg() + '<mo>˙</mo></mover>';
        }
        if (c === 'cancel') {
          return '<mrow class="math-cancel">' + parseArg() + '</mrow>';
        }
        if (c === 'boxed') {
          return '<mrow class="math-boxed">' + parseArg() + '</mrow>';
        }
        if (c === 'overarrow') {
          const lbl = parseArg();
          return '<mover><mo stretchy="true">⟶</mo><mrow style="font-size:0.75em">' + lbl + '</mrow></mover>';
        }
        if (c === 'underbrace' || c === 'bbrace') {
          const base = parseArg();
          return '<munder accentunder="true">' + base + '<mo stretchy="true">⏟</mo></munder>';
        }
        if (c === 'overbrace') {
          const base = parseArg();
          return '<mover accent="true">' + base + '<mo stretchy="true">⏞</mo></mover>';
        }
        if (c === 'big' || c === 'Big' || c === 'bigg' || c === 'Bigg' || c === 'displaystyle' || c === 'textstyle') {
          return '';
        }
        if (SPACES[c] !== undefined) return '<mspace width="' + SPACES[c] + '"/>';
        if (BIG_OPS[c]) {
          const b = BIG_OPS[c];
          if (b.isText) return '<mo movablelimits="true">' + b.ch + '</mo>';
          return '<mo largeop="true" symmetric="true">' + b.ch + '</mo>';
        }
        if (FUNCTIONS[c]) return '<mi mathvariant="normal">' + FUNCTIONS[c] + '</mi>';
        if (SYMBOLS[c]) {
          if (c === 'partial' || c === 'nabla') return '<mo lspace="0" rspace="0.06em">' + SYMBOLS[c] + '</mo>';
          if (c === 'circ') return '<mo>°</mo>';
          return '<mi>' + SYMBOLS[c] + '</mi>';
        }
        if (OPERATORS[c]) return '<mo>' + esc(OPERATORS[c]) + '</mo>';
        return '<mi mathvariant="normal">' + esc(c) + '</mi>';
      }
      return '';
    }

    function parseScripted() {
      const startTok = peek();
      let isUnderOver = false;
      if (startTok && startTok.type === 'cmd') {
        if (startTok.val === 'underbrace' || startTok.val === 'bbrace' || startTok.val === 'overbrace') isUnderOver = true;
        if (display && BIG_OPS[startTok.val] && BIG_OPS[startTok.val].underOver) isUnderOver = true;
      }
      const base = parseAtom();
      let sub = null;
      let sup = null;
      let primes = '';
      while (p < tokens.length) {
        const t = peek();
        if (t.type === 'prime') {
          primes += next().val;
        } else if (t.type === 'sub' && sub === null) {
          next();
          sub = parseArg();
        } else if (t.type === 'sup' && sup === null) {
          next();
          sup = parseArg();
        } else {
          break;
        }
      }
      if (primes) {
        const pm = '<mo>' + primes + '</mo>';
        sup = sup ? '<mrow>' + pm + sup + '</mrow>' : pm;
      }
      if (sub && sup) {
        return isUnderOver
          ? '<munderover>' + base + sub + sup + '</munderover>'
          : '<msubsup>' + base + sub + sup + '</msubsup>';
      }
      if (sub) {
        return isUnderOver
          ? '<munder>' + base + sub + '</munder>'
          : '<msub>' + base + sub + '</msub>';
      }
      if (sup) {
        return isUnderOver
          ? '<mover>' + base + sup + '</mover>'
          : '<msup>' + base + sup + '</msup>';
      }
      return base;
    }

    const body = parseSequence(null);
    return '<math xmlns="http://www.w3.org/1998/Math/MathML" display="' +
      (display ? 'block' : 'inline') + '">' + body + '</math>';
  }

  function renderString(html) {
    // Replace $$...$$ first, then $...$ outside HTML tags
    const parts = String(html).split(/(<[^>]+>)/g);
    let inSkip = 0;
    for (let i = 0; i < parts.length; i++) {
      const seg = parts[i];
      if (!seg) continue;
      if (seg[0] === '<') {
        if (/^<(script|style|code|pre|textarea)\b/i.test(seg)) inSkip++;
        else if (/^<\/(script|style|code|pre|textarea)\b/i.test(seg)) inSkip = Math.max(0, inSkip - 1);
        continue;
      }
      if (inSkip > 0 || seg.indexOf('$') === -1) continue;
      // Display math $$...$$
      let out = seg.replace(/\$\$([\s\S]+?)\$\$/g, function (_, expr) {
        return '<span class="math-display">' + texToMathML(expr.trim(), true) + '</span>';
      });
      // Inline math $...$ (single line, no leading/trailing space next to $)
      out = out.replace(/\$([^\$\n]+?)\$/g, function (_, expr) {
        if (!expr.trim()) return '$' + expr + '$';
        return '<span class="math-inline">' + texToMathML(expr.trim(), false) + '</span>';
      });
      parts[i] = out;
    }
    return parts.join('');
  }

  function tex(expr, display) {
    return '<span class="' + (display ? 'math-display' : 'math-inline') + '">' +
      texToMathML(expr, !!display) + '</span>';
  }

  root.FM = root.FM || {};
  root.FM.texToMathML = texToMathML;
  root.FM.renderMath = renderString;
  root.FM.tex = tex;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { texToMathML: texToMathML, renderMath: renderString, tex: tex };
  }
})(typeof window !== 'undefined' ? window : global);
