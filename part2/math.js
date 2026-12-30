// One KaTeX configuration for the views written for this atlas.
window.OP_MATH = el => window.renderMathInElement?.(el, { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false, strict: 'ignore' });
