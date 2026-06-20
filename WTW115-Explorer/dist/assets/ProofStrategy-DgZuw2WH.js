import{r as a,j as e,a as k}from"./index-DJlPHdAL.js";const y="_container_ciq9q_1",C="_header_ciq9q_7",T="_statementCard_ciq9q_19",S="_statementText_ciq9q_29",j="_options_ciq9q_36",N="_optionBtn_ciq9q_42",w="_optionCorrect_ciq9q_56",B="_optionWrong_ciq9q_62",W="_optionDisabled_ciq9q_68",D="_feedback_ciq9q_73",P="_feedbackCorrect_ciq9q_80",A="_feedbackWrong_ciq9q_86",I="_explanation_ciq9q_92",F="_template_ciq9q_102",$="_nextBtn_ciq9q_114",E="_progress_ciq9q_127",L="_score_ciq9q_132",t={container:y,header:C,statementCard:T,statementText:S,options:j,optionBtn:N,optionCorrect:w,optionWrong:B,optionDisabled:W,feedback:D,feedbackCorrect:P,feedbackWrong:A,explanation:I,template:F,nextBtn:$,progress:E,score:L},l=[{id:1,text:"If n is even, then n² is even.",correct:"direct",explanation:"Direct proof is best because we can start with the assumption that n is even (n = 2k), and directly compute n² = 4k² = 2(2k²), which is even. The implication is straightforward to prove by algebraic manipulation.",template:`Direct Proof:
1. Assume n is even.
2. Then n = 2k for some integer k.
3. Compute n² = (2k)² = 4k² = 2(2k²).
4. Since 2k² is an integer, n² is even.
5. Therefore, if n is even then n² is even. □`},{id:2,text:"If n² is even, then n is even.",correct:"contrapositive",explanation:"Contrapositive is easier: prove 'if n is odd, then n² is odd' instead. Starting from n = 2k+1 gives n² = (2k+1)² = 4k²+4k+1 = 2(2k²+2k)+1, which is odd. The contrapositive is logically equivalent to the original.",template:`Proof by Contrapositive:
1. The contrapositive is: If n is not even (i.e., n is odd), then n² is not even (i.e., n² is odd).
2. Assume n is odd: n = 2k + 1.
3. Compute n² = (2k+1)² = 4k² + 4k + 1 = 2(2k²+2k) + 1.
4. This is odd. Therefore n² is odd.
5. By contrapositive, if n² is even then n is even. □`},{id:3,text:"√2 is irrational.",correct:"contradiction",explanation:"Proof by contradiction is the classic approach: assume √2 = p/q in lowest terms, then derive that both p and q must be even, contradicting the assumption that p/q is in lowest terms.",template:`Proof by Contradiction:
1. Assume, for contradiction, that √2 is rational.
2. Then √2 = p/q where p,q are integers with no common factors and q ≠ 0.
3. Square both sides: 2 = p²/q², so p² = 2q².
4. Thus p² is even, so p is even (p = 2k).
5. Then (2k)² = 2q² → 4k² = 2q² → 2k² = q².
6. So q² is even, so q is even.
7. Both p and q are even — contradiction (they share factor 2).
8. Therefore √2 must be irrational. □`},{id:4,text:"For any integer n, n² + n is even.",correct:"cases",explanation:"Cases is ideal: consider n even (n = 2k) and n odd (n = 2k+1). For even n: n²+n = 4k²+2k = 2(2k²+k) — even. For odd n: n²+n = 4k²+4k+1+2k+1 = 4k²+6k+2 = 2(2k²+3k+1) — even. Both cases yield an even number.",template:`Proof by Cases:
1. Case 1: n is even → n = 2k for some k.
   n² + n = (2k)² + 2k = 4k² + 2k = 2(2k² + k), which is even.
2. Case 2: n is odd → n = 2k + 1 for some k.
   n² + n = (2k+1)² + (2k+1) = 4k²+4k+1+2k+1 = 4k²+6k+2 = 2(2k²+3k+1), which is even.
3. In both cases, n²+n is even.
4. Therefore n²+n is even for all integers n. □`},{id:5,text:"All prime numbers are odd.",correct:"counterexample",explanation:"This statement is false. A single counterexample disproves it: 2 is prime and 2 is even (not odd). We don't need a formal proof — just find one instance where the statement fails.",template:`Disproof by Counterexample:
1. The statement claims: For all primes p, p is odd.
2. Check p = 2: 2 is prime (only divisors are 1 and 2).
3. But 2 is even, not odd.
4. This single counterexample disproves the universal statement.
5. Therefore, the statement is false. □`}],f=[{key:"direct",label:"Direct Proof"},{key:"contrapositive",label:"Contrapositive"},{key:"contradiction",label:"Contradiction"},{key:"cases",label:"Proof by Cases"},{key:"counterexample",label:"Counterexample"}];function R(){var m;const[c,v]=a.useState(0),[s,d]=a.useState(null),[i,p]=a.useState(!1),[x,u]=a.useState(0),[h,q]=a.useState(0),o=l[c],b=n=>{i||d(n)},_=()=>{s&&(p(!0),q(n=>n+1),s===o.correct&&u(n=>n+1))},g=()=>{v((c+1)%l.length),d(null),p(!1)};return e.jsxs("div",{className:t.container,children:[e.jsxs("div",{className:t.header,children:[e.jsx("h2",{children:"Proof Strategy Recommender"}),e.jsx("p",{children:"For each mathematical statement, select the most appropriate proof method. Learn when to use direct proof, contrapositive, contradiction, cases, or counterexample."})]}),e.jsxs("div",{className:t.progress,children:["Statement ",c+1," of ",l.length,h>0&&e.jsxs("span",{className:t.score,style:{marginLeft:12},children:["Score: ",x,"/",h]})]}),e.jsxs("div",{className:t.statementCard,children:[e.jsxs("div",{className:t.statementText,children:[e.jsx(k,{math:o.text.replace(/√/g,"\\sqrt{}")}),o.text==="√2 is irrational."&&e.jsx(k,{math:"\\sqrt{2}"})," ",e.jsx("span",{style:{color:"var(--text-secondary)",fontSize:"0.9rem"},children:o.text})]}),e.jsx("div",{className:t.options,children:f.map(n=>{let r=t.optionBtn;return i?(r+=` ${t.optionDisabled}`,n.key===o.correct&&(r+=` ${t.optionCorrect}`),n.key===s&&n.key!==o.correct&&(r+=` ${t.optionWrong}`)):n.key===s&&(r+=" "),e.jsx("button",{className:r,onClick:()=>b(n.key),style:!i&&n.key===s?{borderColor:"var(--accent)",background:"var(--accent-glow)"}:{},children:n.label},n.key)})}),!i&&s&&e.jsx("button",{className:t.nextBtn,onClick:_,children:"Submit Answer"})]}),i&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:`${t.feedback} ${s===o.correct?t.feedbackCorrect:t.feedbackWrong}`,children:s===o.correct?"✓ Correct! That is the best proof strategy.":`✗ Not the best choice. The recommended method is: ${(m=f.find(n=>n.key===o.correct))==null?void 0:m.label}.`}),e.jsxs("div",{className:t.explanation,children:[e.jsx("strong",{children:"Why?"})," ",o.explanation]}),e.jsx("div",{className:t.template,children:o.template}),e.jsx("button",{className:t.nextBtn,onClick:g,children:"Next Statement →"})]})]})}export{R as default};
