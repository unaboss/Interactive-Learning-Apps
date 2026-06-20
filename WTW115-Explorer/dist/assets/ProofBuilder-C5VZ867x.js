import{r,j as e,a as N,K as z}from"./index-DJlPHdAL.js";const g="_container_1dpoz_1",q="_header_1dpoz_7",w="_identitySelect_1dpoz_19",D="_identityBtn_1dpoz_25",k="_identityBtnActive_1dpoz_38",T="_stepArea_1dpoz_44",I="_stepCard_1dpoz_50",P="_stepHeader_1dpoz_60",W="_stepNum_1dpoz_66",R="_stepLabel_1dpoz_76",L="_stepContent_1dpoz_82",$="_choiceRow_1dpoz_88",F="_choiceBtn_1dpoz_94",E="_choiceCorrect_1dpoz_109",H="_choiceWrong_1dpoz_114",K="_choiceSelected_1dpoz_119",X="_justification_1dpoz_123",M="_revealedChain_1dpoz_131",V="_btn_1dpoz_143",G="_btnReset_1dpoz_155",t={container:g,header:q,identitySelect:w,identityBtn:D,identityBtnActive:k,stepArea:T,stepCard:I,stepHeader:P,stepNum:W,stepLabel:R,stepContent:L,choiceRow:$,choiceBtn:F,choiceCorrect:E,choiceWrong:H,choiceSelected:K,justification:X,revealedChain:M,btn:V,btnReset:G},m=[{id:"demorgan",title:"De Morgan's Law",statement:"(A \\cup B)' = A' \\cap B'",steps:[{id:"ltr1",label:"⊆ : Take arbitrary x, assume x ∈ (A ∪ B)′",question:"What does x ∈ (A ∪ B)′ mean?",choices:[{text:"x ∉ (A ∪ B)",correct:!0,justification:"Definition of complement"},{text:"x ∈ (A ∪ B)",correct:!1},{text:"x ∉ A and x ∉ B",correct:!1}],result:"x ∉ (A ∪ B)"},{id:"ltr2",label:"⊆ : What follows from x ∉ (A ∪ B)?",question:"If x is not in the union, then:",choices:[{text:"x ∉ A and x ∉ B",correct:!0,justification:"Definition of union: x ∈ A∪B iff x∈A or x∈B"},{text:"x ∉ A or x ∉ B",correct:!1},{text:"x ∉ A ∩ B",correct:!1}],result:"x ∉ A and x ∉ B"},{id:"ltr3",label:"⊆ : What does x ∉ A and x ∉ B mean in terms of complements?",question:"",choices:[{text:"x ∈ A′ and x ∈ B′",correct:!0,justification:"Definition of complement: x ∉ A ⇔ x ∈ A′"},{text:"x ∈ A′ or x ∈ B′",correct:!1},{text:"x ∉ (A′ ∩ B′)",correct:!1}],result:"x ∈ A′ and x ∈ B′"},{id:"ltr4",label:"⊆ : Therefore:",question:"x ∈ A′ and x ∈ B′ means:",choices:[{text:"x ∈ A′ ∩ B′",correct:!0,justification:"Definition of intersection"},{text:"x ∈ A′ ∪ B′",correct:!1},{text:"x ∈ A ∩ B",correct:!1}],result:"x ∈ A′ ∩ B′, so (A∪B)′ ⊆ A′∩B′",done:!0}],fullProof:`Proof: (A ∪ B)′ = A′ ∩ B′

(⊆) Take any x ∈ (A ∪ B)′.
     ⇒ x ∉ (A ∪ B)                    [definition of complement]
     ⇒ x ∉ A and x ∉ B                [definition of union: not in union means not in either]
     ⇒ x ∈ A′ and x ∈ B′              [definition of complement]
     ⇒ x ∈ A′ ∩ B′                    [definition of intersection]
     ∴ (A ∪ B)′ ⊆ A′ ∩ B′

(⊇) Take any x ∈ A′ ∩ B′.
     ⇒ x ∈ A′ and x ∈ B′              [definition of intersection]
     ⇒ x ∉ A and x ∉ B                [definition of complement]
     ⇒ x ∉ (A ∪ B)                    [definition of union]
     ⇒ x ∈ (A ∪ B)′                   [definition of complement]
     ∴ A′ ∩ B′ ⊆ (A ∪ B)′

Since both subset relations hold, (A ∪ B)′ = A′ ∩ B′. □`},{id:"distributive",title:"Distributive Law",statement:"A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)",steps:[{id:"ltr1",label:"⊆ : Take arbitrary x ∈ A ∩ (B ∪ C)",question:"What does this mean?",choices:[{text:"x ∈ A and x ∈ (B ∪ C)",correct:!0,justification:"Definition of intersection"},{text:"x ∈ A or x ∈ (B ∪ C)",correct:!1},{text:"x ∈ A and x ∉ (B ∪ C)",correct:!1}],result:"x ∈ A and x ∈ (B ∪ C)"},{id:"ltr2",label:"⊆ : From x ∈ (B ∪ C):",question:"",choices:[{text:"x ∈ B or x ∈ C",correct:!0,justification:"Definition of union"},{text:"x ∈ B and x ∈ C",correct:!1}],result:"x ∈ B or x ∈ C"},{id:"ltr3",label:"⊆ : Combining: x ∈ A and (x ∈ B or x ∈ C)",question:"Which follows?",choices:[{text:"(x ∈ A and x ∈ B) or (x ∈ A and x ∈ C)",correct:!0,justification:"Distributive law of ∧ over ∨ (logic)"},{text:"(x ∈ A or x ∈ B) and (x ∈ A or x ∈ C)",correct:!1}],result:"(x ∈ A ∩ B) or (x ∈ A ∩ C)"},{id:"ltr4",label:"⊆ : Therefore:",question:"",choices:[{text:"x ∈ (A ∩ B) ∪ (A ∩ C)",correct:!0,justification:"Definition of union"},{text:"x ∈ (A ∪ B) ∩ (A ∪ C)",correct:!1}],result:"x ∈ (A∩B)∪(A∩C), so A∩(B∪C) ⊆ (A∩B)∪(A∩C)",done:!0}],fullProof:`Proof: A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)

(⊆) Let x ∈ A ∩ (B ∪ C).
     ⇒ x ∈ A and x ∈ (B ∪ C)             [def of ∩]
     ⇒ x ∈ A and (x ∈ B or x ∈ C)         [def of ∪]
     ⇒ (x ∈ A and x ∈ B) or (x ∈ A and x ∈ C)  [distributive law of logic]
     ⇒ x ∈ (A ∩ B) or x ∈ (A ∩ C)        [def of ∩]
     ⇒ x ∈ (A ∩ B) ∪ (A ∩ C)             [def of ∪]
     ∴ A ∩ (B ∪ C) ⊆ (A ∩ B) ∪ (A ∩ C)

(⊇) Similar reasoning for reverse inclusion. □`},{id:"difference",title:"Difference Expansion",statement:"A - (B \\cup C) = (A - B) \\cap (A - C)",steps:[{id:"ltr1",label:"⊆ : Take x ∈ A − (B ∪ C)",question:"What does x ∈ A − (B ∪ C) mean?",choices:[{text:"x ∈ A and x ∉ (B ∪ C)",correct:!0,justification:"Definition of set difference"},{text:"x ∈ A and x ∈ (B ∪ C)",correct:!1},{text:"x ∉ A or x ∈ (B ∪ C)",correct:!1}],result:"x ∈ A and x ∉ (B ∪ C)"},{id:"ltr2",label:"⊆ : From x ∉ (B ∪ C):",question:"",choices:[{text:"x ∉ B and x ∉ C",correct:!0,justification:"x is not in the union, so not in either"},{text:"x ∉ B or x ∉ C",correct:!1}],result:"x ∉ B and x ∉ C"},{id:"ltr3",label:"⊆ : Combining: x ∈ A, x ∉ B, x ∉ C",question:"This means:",choices:[{text:"x ∈ (A − B) and x ∈ (A − C)",correct:!0,justification:"Definition of set difference"},{text:"x ∈ (A − B) or x ∈ (A − C)",correct:!1}],result:"x ∈ (A−B) ∩ (A−C)",done:!0}],fullProof:`Proof: A − (B ∪ C) = (A − B) ∩ (A − C)

(⊆) Let x ∈ A − (B ∪ C).
     ⇒ x ∈ A and x ∉ (B ∪ C)          [def of −]
     ⇒ x ∈ A and (x ∉ B and x ∉ C)    [def of ∪]
     ⇒ (x ∈ A and x ∉ B) and (x ∈ A and x ∉ C)  [by logic]
     ⇒ x ∈ (A − B) and x ∈ (A − C)    [def of −]
     ⇒ x ∈ (A − B) ∩ (A − C)          [def of ∩]
     ∴ A − (B ∪ C) ⊆ (A − B) ∩ (A − C)

(⊇) Let x ∈ (A − B) ∩ (A − C).
     ⇒ x ∈ (A − B) and x ∈ (A − C)    [def of ∩]
     ⇒ (x ∈ A and x ∉ B) and (x ∈ A and x ∉ C)  [def of −]
     ⇒ x ∈ A and (x ∉ B and x ∉ C)    [by logic]
     ⇒ x ∈ A and x ∉ (B ∪ C)          [def of ∪]
     ⇒ x ∈ A − (B ∪ C)                [def of −]
     ∴ (A − B) ∩ (A − C) ⊆ A − (B ∪ C)

Thus equality holds. □`}];function Q(){var p;const[d,_]=r.useState(0),[a,B]=r.useState(0),[i,f]=r.useState(null),[c,A]=r.useState(!1),[u,h]=r.useState(!1),[J,b]=r.useState(0),l=m[d],o=l.steps[a],j=n=>{c||f(n)},S=()=>{i!==null&&(A(!0),o.choices[i].correct&&b(n=>n+1))},v=()=>{a<l.steps.length-1&&B(a+1),f(null),A(!1)},C=n=>{_(n),B(0),f(null),A(!1),h(!1)},y=c&&i!==null&&((p=o.choices[i])==null?void 0:p.correct);return e.jsxs("div",{className:t.container,children:[e.jsxs("div",{className:t.header,children:[e.jsx("h2",{children:"Set Identity Proof Builder"}),e.jsx("p",{children:"Build element-method proofs for set identities. Select the correct next step at each stage."})]}),e.jsx("div",{className:t.identitySelect,children:m.map((n,s)=>e.jsxs("button",{className:`${t.identityBtn} ${s===d?t.identityBtnActive:""}`,onClick:()=>C(s),children:[n.title,": ",e.jsx(N,{math:n.statement})]},n.id))}),e.jsxs("div",{className:t.stepArea,children:[e.jsx("div",{style:{color:"var(--accent)",fontSize:"1rem",marginBottom:4},children:e.jsx(z,{math:l.statement})}),e.jsxs("div",{className:t.stepCard,children:[e.jsxs("div",{className:t.stepHeader,children:[e.jsxs("span",{className:t.stepNum,children:["Step ",a+1,"/",l.steps.length]}),e.jsx("span",{className:t.stepLabel,children:o.label})]}),o.question&&e.jsx("div",{className:t.stepContent,children:o.question}),e.jsx("div",{className:t.choiceRow,children:o.choices.map((n,s)=>{let x=t.choiceBtn;return c?n.correct?x+=` ${t.choiceCorrect}`:s===i&&(x+=` ${t.choiceWrong}`):s===i&&(x+=` ${t.choiceSelected}`),e.jsx("button",{className:x,onClick:()=>j(s),disabled:c,children:n.text},s)})}),!c&&i!==null&&e.jsx("button",{className:t.btn,onClick:S,children:"Check Answer"}),c&&o.choices[i]&&e.jsxs("div",{className:t.justification,children:[o.choices[i].correct?"✓ Correct! ":"✗ Incorrect. ",o.choices[i].correct&&o.choices[i].justification]}),y&&e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{color:"var(--success)",fontSize:"0.85rem",fontWeight:600},children:o.result}),o.done?e.jsx("button",{className:t.btn,onClick:()=>h(!0),children:"View Full Proof"}):e.jsx("button",{className:t.btn,onClick:v,children:"Next Step →"})]})]})]}),u&&e.jsx("pre",{className:t.revealedChain,children:l.fullProof}),(u||a>0)&&e.jsx("button",{className:`${t.btn} ${t.btnReset}`,onClick:()=>C(d),children:"Reset Proof"})]})}export{Q as default};
