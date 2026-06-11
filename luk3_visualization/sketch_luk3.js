// L3 Lukasiewicz Logic Interactive Solver & Visualizer
let mySelect;
let currentOutputs = [1, 2, 0, 1, 2, 0, 1, 2, 0]; // Default: projection 2 (q)
let hoveredEdge = null;
let hoveredClone = null;

// Color schemes
const COLORS = {
  bg: [15, 17, 26],
  accent0: [255, 77, 77],   // Neon Red for 0
  accent1: [255, 204, 0],   // Neon Yellow for 1
  accent2: [0, 240, 255],   // Neon Cyan for 2
  panelBg: [22, 28, 45, 180],
  borderColor: [255, 255, 255, 20],
  textMain: [243, 244, 246],
  textMuted: [156, 163, 175],
  primary: [129, 140, 248],
  success: [52, 211, 153],
  alert: [239, 68, 68]
};

// Preset definitions (16 standard connectives + 10 Sheffer connectives)
const PRESETS = [
  { name: "Projection 2 (q)", val: [0, 1, 2, 0, 1, 2, 0, 1, 2], desc: "Standard Projection: f(p,q) = q" },
  { name: "Projection 1 (p)", val: [0, 0, 0, 1, 1, 1, 2, 2, 2], desc: "Standard Projection: f(p,q) = p" },
  { name: "Constant Falsum (0)", val: [0, 0, 0, 0, 0, 0, 0, 0, 0], desc: "Always returns 0" },
  { name: "Constant Verum (2)", val: [2, 2, 2, 2, 2, 2, 2, 2, 2], desc: "Always returns 2 (True)" },
  { name: "Lukasiewicz Negation of p", val: [2, 2, 2, 1, 1, 1, 0, 0, 0], desc: "Negation: ¬p = 2 - p" },
  { name: "Lukasiewicz Implication (p → q)", val: [2, 2, 2, 1, 2, 2, 0, 1, 2], desc: "Implication: min(2, 2 - p + q)" },
  { name: "Strong Conjunction (p ⊗ q)", val: [0, 0, 0, 0, 0, 1, 0, 1, 2], desc: "Strong (bold) conjunction: max(0, p + q - 2)" },
  { name: "Strong Disjunction (p ⊕ q)", val: [0, 1, 2, 1, 2, 2, 2, 2, 2], desc: "Strong (bold) disjunction: min(2, p + q)" },
  { name: "Weak Conjunction (p ∧ q)", val: [0, 0, 0, 0, 1, 1, 0, 1, 2], desc: "Weak (lattice min): min(p, q)" },
  { name: "Weak Disjunction (p ∨ q)", val: [0, 1, 2, 1, 1, 2, 2, 2, 2], desc: "Weak (lattice max): max(p, q)" },
  { name: "Equivalence (p ↔ q)", val: [2, 1, 0, 1, 2, 1, 0, 1, 2], desc: "Equivalence: min(p → q, q → p)" },
  { name: "Peirce NOR Arrow (p ↓ q)", val: [2, 1, 0, 1, 1, 0, 0, 0, 0], desc: "Joint Negation: ¬(p ∨ q)" },
  { name: "Sheffer stroke (p ↑ q)", val: [2, 2, 2, 2, 1, 1, 2, 1, 0], desc: "Alternative Negation: ¬(p ∧ q)" },
  
  // Sheffer presets
  { name: "★ Sheffer 0 (Min Formula)", val: [1, 0, 0, 1, 2, 0, 0, 1, 0], desc: "((p ⊕ 1) → (p ∨ q)) → (¬q ∧ (p ∧ q))" },
  { name: "★ Sheffer 1 (Conjunctions)", val: [1, 0, 0, 1, 2, 0, 0, 1, 1], desc: "((p → q) ⊗ (p ⊕ 1)) ⊗ ((q → p) ⊗ (q → 1))" },
  { name: "★ Sheffer 2 (Additive-Implication)", val: [1, 0, 0, 1, 2, 0, 1, 1, 1], desc: "((p ⊕ q) → (p ∨ q)) → (1 ⊗ (q → p))" },
  { name: "★ Sheffer 3 (Disjunctive-Implication)", val: [1, 0, 0, 1, 2, 0, 1, 2, 0], desc: "((q → p) → (q ∨ 1)) → (¬q ∧ (p ∧ q))" },
  { name: "★ Sheffer 4 (Dual-Components)", val: [1, 0, 0, 1, 2, 0, 1, 2, 1], desc: "(1 ⊗ (q → p)) ⊕ (¬q ∧ (p ∧ q))" }
];

// Relation matrices defining the 17 maximal clones on E3
const RELATION_METADATA = [
  { id: 0, name: "M1", desc: "Singleton subset {0}", type: "Preservation of 0", arity: 1, rel: [[0]] },
  { id: 1, name: "M2", desc: "Singleton subset {1}", type: "Preservation of 1", arity: 1, rel: [[1]] },
  { id: 2, name: "M3", desc: "Singleton subset {2}", type: "Preservation of 2 (Verum)", arity: 1, rel: [[2]] },
  
  { id: 3, name: "M4", desc: "Doubleton subset {0,1}", type: "Preservation of subset {0,1}", arity: 1, rel: [[0], [1]] },
  { id: 4, name: "M5", desc: "Doubleton subset {0,2}", type: "Preservation of subset {0,2}", arity: 1, rel: [[0], [2]] },
  { id: 5, name: "M6", desc: "Doubleton subset {1,2}", type: "Preservation of subset {1,2}", arity: 1, rel: [[1], [2]] },
  
  { id: 6, name: "M7", desc: "Equivalence θ₀", type: "Partition {{0,1}, {2}}", arity: 2, rel: [[0,0], [1,1], [2,2], [0,1], [1,0]] },
  { id: 7, name: "M8", desc: "Equivalence θ₁", type: "Partition {{0,2}, {1}}", arity: 2, rel: [[0,0], [1,1], [2,2], [0,2], [2,0]] },
  { id: 8, name: "M9", desc: "Equivalence θ₂", type: "Partition {{1,2}, {0}}", arity: 2, rel: [[0,0], [1,1], [2,2], [1,2], [2,1]] },
  
  { id: 9, name: "M10", desc: "Central C₀", type: "Binary Central Center {0}", arity: 2, rel: [[0,0], [1,1], [2,2], [0,1], [1,0], [0,2], [2,0]] },
  { id: 10, name: "M11", desc: "Central C₁", type: "Binary Central Center {1}", arity: 2, rel: [[0,0], [1,1], [2,2], [0,1], [1,0], [1,2], [2,1]] },
  { id: 11, name: "M12", desc: "Central C₂", type: "Binary Central Center {2}", arity: 2, rel: [[0,0], [1,1], [2,2], [0,2], [2,0], [1,2], [2,1]] },
  
  { id: 12, name: "M13", desc: "Order O₁", type: "Linear chain 0 < 1 < 2", arity: 2, rel: [[0,0], [1,1], [2,2], [0,1], [0,2], [1,2]] },
  { id: 13, name: "M14", desc: "Order O₂", type: "Linear chain 1 < 0 < 2", arity: 2, rel: [[0,0], [1,1], [2,2], [1,0], [1,2], [0,2]] },
  { id: 14, name: "M15", desc: "Order O₃", type: "Linear chain 0 < 2 < 1", arity: 2, rel: [[0,0], [1,1], [2,2], [0,2], [0,1], [2,1]] },
  
  { id: 15, name: "M16", desc: "Permutation", type: "Prime cycle (0 1 2)", arity: 2, rel: [[0,1], [1,2], [2,0]] },
  { id: 16, name: "M17", desc: "Affine Relation", type: "Quaternary: x - y + z = w (mod 3)", arity: 4, rel: [] }
];

// Pre-generate Affine Relation elements (arity 4)
function initAffineRelation() {
  let rel = [];
  for (let x = 0; x < 3; x++) {
    for (let y = 0; y < 3; y++) {
      for (let z = 0; z < 3; z++) {
        rel.push([x, y, z, (x - y + z + 3) % 3]);
      }
    }
  }
  RELATION_METADATA[16].rel = rel;
}

// Map logical values to color arrays
function getValueColor(val) {
  if (val === 0) return COLORS.accent0;
  if (val === 1) return COLORS.accent1;
  if (val === 2) return COLORS.accent2;
  return [120, 120, 120];
}

// Map index to coordinates on the bipartite graph
const INPUT_PAIRS = [
  {p: 0, q: 0}, {p: 0, q: 1}, {p: 0, q: 2},
  {p: 1, q: 0}, {p: 1, q: 1}, {p: 1, q: 2},
  {p: 2, q: 0}, {p: 2, q: 1}, {p: 2, q: 2}
];

const LEFT_NODES_X = 150;
const RIGHT_NODES_X = 450;
const NODES_Y = [250, 450, 650];

function setup() {
  initAffineRelation();
  
  let canvas = createCanvas(1150, 920);
  canvas.parent("canvas-holder");
  
  // Dropdown Connective Selector
  mySelect = createSelect();
  mySelect.position(20, 78);
  mySelect.size(360);
  mySelect.style("background-color", "rgba(15, 17, 26, 0.9)");
  mySelect.style("color", "#f3f4f6");
  mySelect.style("border", "1px solid rgba(255,255,255,0.15)");
  mySelect.style("padding", "0.5rem");
  mySelect.style("border-radius", "8px");
  mySelect.style("font-family", "Plus Jakarta Sans, sans-serif");
  mySelect.style("font-size", "0.9rem");
  
  for (let i = 0; i < PRESETS.length; i++) {
    mySelect.option(PRESETS[i].name, i);
  }
  mySelect.selected(0);
  loadPreset(0);
  
  mySelect.changed(() => {
    loadPreset(parseInt(mySelect.value()));
  });
}

function loadPreset(idx) {
  currentOutputs = [...PRESETS[idx].val];
}

function evalFunc(outputs, p, q) {
  let index = p * 3 + q;
  return outputs[index];
}

// Bipartite edge geometry helpers
function getEdgeLine(i) {
  let pair = INPUT_PAIRS[i];
  let yLeft = NODES_Y[pair.p];
  let yRight = NODES_Y[pair.q];
  return { x1: LEFT_NODES_X, y1: yLeft, x2: RIGHT_NODES_X, y2: yRight };
}

// Distance from point to line segment
function getDistToSegment(px, py, x1, y1, x2, y2) {
  let dx = x2 - x1;
  let dy = y2 - y1;
  let lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return dist(px, py, x1, y1);
  let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  return dist(px, py, x1 + t * dx, y1 + t * dy);
}

function checkHover() {
  if (mouseX < 0 || mouseX > width || mouseY < 0 || mouseY > height) return;
  
  // 1. Check bipartite edges
  let closestDist = 999999;
  let closestEdgeIdx = null;
  
  for (let i = 0; i < 9; i++) {
    let edge = getEdgeLine(i);
    let d = getDistToSegment(mouseX, mouseY, edge.x1, edge.y1, edge.x2, edge.y2);
    if (d < 12 && d < closestDist) {
      closestDist = d;
      closestEdgeIdx = i;
    }
  }
  hoveredEdge = closestEdgeIdx;

  // 2. Check Clone Grids Hover
  let closestClone = null;
  for (let i = 0; i < 17; i++) {
    let pos = getCloneGridPosition(i);
    if (mouseX >= pos.x && mouseX <= pos.x + pos.w && mouseY >= pos.y && mouseY <= pos.y + pos.h) {
      closestClone = i;
      break;
    }
  }
  hoveredClone = closestClone;
}

function mousePressed() {
  if (hoveredEdge !== null) {
    // Cycle value: 0 -> 1 -> 2 -> 0
    currentOutputs[hoveredEdge] = (currentOutputs[hoveredEdge] + 1) % 3;
    // De-select custom select preset visual marker
    mySelect.selected(-1);
  }
}

// -----------------------------------------------------
// REAL-TIME POLYMORPHISM CHECK ENGINES
// -----------------------------------------------------

function inRelation1(val, rel) {
  for (let i = 0; i < rel.length; i++) {
    if (rel[i][0] === val) return true;
  }
  return false;
}

function inRelation2(v1, v2, rel) {
  for (let i = 0; i < rel.length; i++) {
    if (rel[i][0] === v1 && rel[i][1] === v2) return true;
  }
  return false;
}

function inRelation4(v1, v2, v3, v4, rel) {
  for (let i = 0; i < rel.length; i++) {
    if (rel[i][0] === v1 && rel[i][1] === v2 && rel[i][2] === v3 && rel[i][3] === v4) return true;
  }
  return false;
}

function checkPol(outputs, relationMeta) {
  let relation = relationMeta.rel;
  let arity = relationMeta.arity;
  
  if (arity === 1) {
    // Unary relation subset preservation check
    for (let i = 0; i < relation.length; i++) {
      let v1 = relation[i][0];
      for (let j = 0; j < relation.length; j++) {
        let v2 = relation[j][0];
        let out = evalFunc(outputs, v1, v2);
        if (!inRelation1(out, relation)) {
          return false;
        }
      }
    }
    return true;
  } else if (arity === 2) {
    // Binary relation row-wise check
    for (let i = 0; i < relation.length; i++) {
      let pair1 = relation[i];
      for (let j = 0; j < relation.length; j++) {
        let pair2 = relation[j];
        let outLeft = evalFunc(outputs, pair1[0], pair2[0]);
        let outRight = evalFunc(outputs, pair1[1], pair2[1]);
        if (!inRelation2(outLeft, outRight, relation)) {
          return false;
        }
      }
    }
    return true;
  } else if (arity === 4) {
    // Quaternary relation check
    for (let i = 0; i < relation.length; i++) {
      let q1 = relation[i];
      for (let j = 0; j < relation.length; j++) {
        let q2 = relation[j];
        let w1 = evalFunc(outputs, q1[0], q2[0]);
        let w2 = evalFunc(outputs, q1[1], q2[1]);
        let w3 = evalFunc(outputs, q1[2], q2[2]);
        let w4 = evalFunc(outputs, q1[3], q2[3]);
        if (!inRelation4(w1, w2, w3, w4, relation)) {
          return false;
        }
      }
    }
    return true;
  }
  return true;
}

// -----------------------------------------------------
// LAYOUT & POSITIONING OF CLONE BLOCKS
// -----------------------------------------------------

function getCloneGridPosition(idx) {
  // Grid properties: 3 columns, 6 rows (M17 is in a wide cell at bottom or bottom right)
  let col = idx % 3;
  let row = Math.floor(idx / 3);
  
  let startX = 580;
  let startY = 160;
  let cellW = 180;
  let cellH = 120;
  let gapX = 15;
  let gapY = 15;
  
  if (idx === 16) {
    // Affine gets double width at the bottom
    return {
      x: startX + col * (cellW + gapX),
      y: startY + row * (cellH + gapY),
      w: cellW * 2 + gapX,
      h: cellH
    };
  }

  return {
    x: startX + col * (cellW + gapX),
    y: startY + row * (cellH + gapY),
    w: cellW,
    h: cellH
  };
}

// -----------------------------------------------------
// RENDER LOOP
// -----------------------------------------------------

function draw() {
  background(COLORS.bg[0], COLORS.bg[1], COLORS.bg[2]);
  
  checkHover();
  
  // 1. Draw Left Frame Glassmorphic container
  fill(COLORS.panelBg[0], COLORS.panelBg[1], COLORS.panelBg[2], COLORS.panelBg[3]);
  stroke(COLORS.borderColor[0], COLORS.borderColor[1], COLORS.borderColor[2], COLORS.borderColor[3]);
  strokeWeight(1);
  rect(15, 140, 520, 680, 16);
  
  // Preset title text
  let activePresetIdx = parseInt(mySelect.value());
  fill(COLORS.textMain[0], COLORS.textMain[1], COLORS.textMain[2]);
  noStroke();
  textSize(14);
  textStyle(BOLD);
  textAlign(LEFT, TOP);
  let presetName = activePresetIdx >= 0 ? PRESETS[activePresetIdx].name : "Custom Connective (Interactive)";
  let presetDesc = activePresetIdx >= 0 ? PRESETS[activePresetIdx].desc : "Directly designed by clicking bipartite graph edges";
  text(presetName, 20, 18);
  
  textSize(11);
  textStyle(NORMAL);
  fill(COLORS.textMuted[0], COLORS.textMuted[1], COLORS.textMuted[2]);
  text(presetDesc, 20, 38);

  // 2. Render Bipartite Graph
  // Draw Connection Lines
  for (let i = 0; i < 9; i++) {
    let edge = getEdgeLine(i);
    let val = currentOutputs[i];
    let rgb = getValueColor(val);
    
    let isHovered = hoveredEdge === i;
    
    if (isHovered) {
      // Glow underlying halo
      stroke(255, 255, 255, 150);
      strokeWeight(9);
      line(edge.x1, edge.y1, edge.x2, edge.y2);
    }
    
    stroke(rgb[0], rgb[1], rgb[2]);
    strokeWeight(isHovered ? 5 : 3.5);
    line(edge.x1, edge.y1, edge.x2, edge.y2);
    
    // Draw tiny evaluation output text tag at the midpoint
    let midX = (edge.x1 + edge.x2) / 2;
    let midY = (edge.y1 + edge.y2) / 2;
    
    // Offset each line label slightly so they don't overlap as much
    let verticalOffset = (i % 3 - 1) * 16;
    let horizontalOffset = (Math.floor(i / 3) - 1) * 8;
    
    fill(COLORS.bg[0], COLORS.bg[1], COLORS.bg[2]);
    stroke(rgb[0], rgb[1], rgb[2]);
    strokeWeight(1.5);
    ellipse(midX + horizontalOffset, midY + verticalOffset, 18, 18);
    
    noStroke();
    fill(rgb[0], rgb[1], rgb[2]);
    textSize(10);
    textStyle(BOLD);
    textAlign(CENTER, CENTER);
    text(val, midX + horizontalOffset, midY + verticalOffset);
  }
  
  // Render Bipartite Nodes (Circles)
  textSize(12);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  
  // Left nodes (p input)
  for (let p = 0; p < 3; p++) {
    let y = NODES_Y[p];
    let rgb = getValueColor(p);
    
    // Outer Glow using matching truth-value color
    fill(rgb[0], rgb[1], rgb[2], 25);
    noStroke();
    ellipse(LEFT_NODES_X, y, 46, 46);
    
    fill(18, 23, 37);
    stroke(rgb[0], rgb[1], rgb[2]);
    strokeWeight(2.5);
    ellipse(LEFT_NODES_X, y, 36, 36);
    
    fill(rgb[0], rgb[1], rgb[2]);
    noStroke();
    text("p=" + p, LEFT_NODES_X, y);
  }
  
  // Right nodes (q input)
  for (let q = 0; q < 3; q++) {
    let y = NODES_Y[q];
    let rgb = getValueColor(q);
    
    // Outer Glow using matching truth-value color
    fill(rgb[0], rgb[1], rgb[2], 25);
    noStroke();
    ellipse(RIGHT_NODES_X, y, 46, 46);
    
    fill(18, 23, 37);
    stroke(rgb[0], rgb[1], rgb[2]);
    strokeWeight(2.5);
    ellipse(RIGHT_NODES_X, y, 36, 36);
    
    fill(rgb[0], rgb[1], rgb[2]);
    noStroke();
    text("q=" + q, RIGHT_NODES_X, y);
  }
  
  // Column titles next to graph
  textSize(12);
  textStyle(BOLD);
  fill(COLORS.textMuted[0], COLORS.textMuted[1], COLORS.textMuted[2]);
  textAlign(CENTER);
  text("INPUT VARIABLE P", LEFT_NODES_X, 180);
  text("INPUT VARIABLE Q", RIGHT_NODES_X, 180);

  // 3. Render 17 Clones & Polymorphism Locks on Right
  let violatedCount = 0;
  
  for (let i = 0; i < 17; i++) {
    let meta = RELATION_METADATA[i];
    let pos = getCloneGridPosition(i);
    let preserves = checkPol(currentOutputs, meta);
    
    if (!preserves) {
      violatedCount++;
    }
    
    // Draw Lock block container
    let isHovered = hoveredClone === i;
    
    if (preserves) {
      fill(18, 23, 37, 180);
      stroke(COLORS.borderColor[0], COLORS.borderColor[1], COLORS.borderColor[2], COLORS.borderColor[3]);
    } else {
      // Glow violated lock (counter-polymorphism achieved!)
      let glowR = COLORS.alert[0];
      let glowG = COLORS.alert[1];
      let glowB = COLORS.alert[2];
      fill(glowR, glowG, glowB, 30);
      stroke(glowR, glowG, glowB, isHovered ? 255 : 120);
    }
    
    strokeWeight(isHovered ? 2 : 1);
    rect(pos.x, pos.y, pos.w, pos.h, 10);
    
    // Text labels in the lock box
    noStroke();
    fill(COLORS.textMain[0], COLORS.textMain[1], COLORS.textMain[2]);
    textSize(11);
    textStyle(BOLD);
    textAlign(LEFT, TOP);
    text(meta.name + ": " + meta.desc, pos.x + 10, pos.y + 10);
    
    // Status text label (Preserved or Violated!)
    textSize(9);
    textStyle(BOLD);
    if (preserves) {
      fill(COLORS.textMuted[0], COLORS.textMuted[1], COLORS.textMuted[2]);
      text("🔒 PRESERVED", pos.x + 10, pos.y + pos.h - 18);
    } else {
      fill(COLORS.alert[0], COLORS.alert[1], COLORS.alert[2]);
      text("🔓 VIOLATED", pos.x + 10, pos.y + pos.h - 18);
    }
    
    // Draw Relation Visualizer Inside each lock box
    renderRelationVisual(pos.x + pos.w - 55, pos.y + pos.h - 60, meta);
  }

  // Draw clones main header
  fill(COLORS.textMain[0], COLORS.textMain[1], COLORS.textMain[2]);
  textSize(14);
  textStyle(BOLD);
  textAlign(LEFT, TOP);
  text("ROSENBERG'S 17 MAXIMAL CLONE LOCKS (E₃)", 580, 115);

  // 4. Render Master Banner (FUNCTIONAL COMPLETENESS RESULT)
  drawMasterBanner(violatedCount);
}

// -----------------------------------------------------
// MASTER BANNER BANNER RENDERING
// -----------------------------------------------------

function drawMasterBanner(violatedCount) {
  fill(COLORS.panelBg[0], COLORS.panelBg[1], COLORS.panelBg[2], COLORS.panelBg[3]);
  stroke(COLORS.borderColor[0], COLORS.borderColor[1], COLORS.borderColor[2], COLORS.borderColor[3]);
  strokeWeight(1);
  rect(580, 15, 550, 80, 12);
  
  noStroke();
  textAlign(LEFT, CENTER);
  
  let sheffer = violatedCount === 17;
  
  // Progress circles
  let radius = 24;
  let cx = 630;
  let cy = 55;
  
  if (sheffer) {
    // Glowing Success badge
    fill(COLORS.success[0], COLORS.success[1], COLORS.success[2], 25);
    ellipse(cx, cy, radius * 2.3, radius * 2.3);
    
    fill(18, 23, 37);
    stroke(COLORS.success[0], COLORS.success[1], COLORS.success[2]);
    strokeWeight(3);
    ellipse(cx, cy, radius * 2, radius * 2);
    
    noStroke();
    fill(COLORS.success[0], COLORS.success[1], COLORS.success[2]);
    textSize(20);
    textStyle(BOLD);
    textAlign(CENTER, CENTER);
    text("★", cx, cy + 2);
    
    textAlign(LEFT, CENTER);
    textSize(15);
    textStyle(BOLD);
    text("FUNCTIONALLY COMPLETE SHEFFER CONNECTIVE!", 675, 45);
    
    textSize(11);
    textStyle(NORMAL);
    fill(COLORS.textMuted[0], COLORS.textMuted[1], COLORS.textMuted[2]);
    text("Violates all 17 maximal clones. Master key verified.", 675, 65);
  } else {
    // Incomplete status
    fill(COLORS.primary[0], COLORS.primary[1], COLORS.primary[2], 15);
    ellipse(cx, cy, radius * 2.3, radius * 2.3);
    
    fill(18, 23, 37);
    stroke(COLORS.primary[0], COLORS.primary[1], COLORS.primary[2]);
    strokeWeight(2.5);
    ellipse(cx, cy, radius * 2, radius * 2);
    
    noStroke();
    fill(COLORS.primary[0], COLORS.primary[1], COLORS.primary[2]);
    textSize(11);
    textStyle(BOLD);
    textAlign(CENTER, CENTER);
    text(violatedCount + "/17", cx, cy);
    
    textAlign(LEFT, CENTER);
    textSize(14);
    textStyle(BOLD);
    fill(COLORS.textMain[0], COLORS.textMain[1], COLORS.textMain[2]);
    text("FUNCTIONALLY INCOMPLETE CONNECTIVE", 675, 45);
    
    textSize(11);
    textStyle(NORMAL);
    fill(COLORS.textMuted[0], COLORS.textMuted[1], COLORS.textMuted[2]);
    text("Must violate all 17 clones to be Sheffer. " + (17 - violatedCount) + " locks remain.", 675, 65);
  }
}

// -----------------------------------------------------
// CELL-BY-CELL ELEMENT VISUALIZER FOR CLONES
// -----------------------------------------------------

function renderRelationVisual(x, y, meta) {
  let size = 12;
  let rel = meta.rel;
  
  if (meta.arity === 1) {
    // Subset: 3x1 row
    for (let c = 0; c < 3; c++) {
      let contains = inRelation1(c, rel);
      if (contains) {
        let col = getValueColor(c);
        fill(col[0], col[1], col[2]);
        stroke(255, 60);
      } else {
        fill(40);
        stroke(255, 10);
      }
      rect(x + c * (size + 3), y + 15, size, size, 2);
    }
  } else if (meta.arity === 2) {
    // Binary Relation: 3x3 Grid
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        let contains = inRelation2(r, c, rel);
        if (contains) {
          fill(COLORS.primary[0], COLORS.primary[1], COLORS.primary[2], 180);
          stroke(255, 40);
        } else {
          fill(30);
          stroke(255, 10);
        }
        rect(x + c * (size + 2), y + r * (size + 2), size, size, 1);
      }
    }
  } else if (meta.arity === 4) {
    // Quaternary Relation: Abstract visual pattern
    stroke(COLORS.accent2[0], COLORS.accent2[1], COLORS.accent2[2], 120);
    strokeWeight(1);
    noFill();
    ellipse(x + 20, y + 20, 24, 24);
    fill(COLORS.accent2[0], COLORS.accent2[1], COLORS.accent2[2]);
    ellipse(x + 20, y + 20, 6, 6);
  }
}
