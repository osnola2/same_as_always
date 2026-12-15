import re
import json
import os

def generate():
    original_path = r"c:\Users\User\Desktop\Python\Modal_Functions\p5_function_representations\sketch.js"
    
    if not os.path.exists(original_path):
        print(f"Error: Original sketch.js not found at {original_path}")
        return

    with open(original_path, "r", encoding="utf-8") as f:
        content = f.read()

    # 1. Parse the function list from the original sketch.js
    func_list_match = re.search(r"function_list\s*=\s*\[(.*?)\]", content, re.DOTALL)
    if func_list_match:
        func_list_str = func_list_match.group(1)
        function_list = [f.strip().strip("'").strip('"') for f in func_list_str.split('\n') if f.strip()]
        function_list = [f.rstrip(',').strip().strip("'").strip('"') for f in function_list]
    else:
        function_list = [
            ' falsum ,  falsum ,  falsum ,  falsum ,  falsum ,  falsum ,  falsum ',
            ' peir ,  peir ,  peir ,  peir ,  peir ,  peir ,  peir ',
            ' ncimp ,  ncimp ,  ncimp ,  ncimp ,  ncimp ,  ncimp ,  ncimp ',
            ' neg1 ,  neg1 ,  neg1 ,  neg1 ,  neg1 ,  neg1 ,  neg1 ',
            ' nimp ,  nimp ,  nimp ,  nimp ,  nimp ,  nimp ,  nimp ',
            ' neg2 ,  neg2 ,  neg2 ,  neg2 ,  neg2 ,  neg2 ,  neg2 ',
            ' xor ,  xor ,  xor ,  xor ,  xor ,  xor ,  xor ',
            ' shef ,  shef ,  shef ,  shef ,  shef ,  shef ,  shef ',
            ' conj ,  conj ,  conj ,  conj ,  conj ,  conj ,  conj ',
            ' eq ,  eq ,  eq ,  eq ,  eq ,  eq ,  eq ',
            ' pr2 ,  pr2 ,  pr2 ,  pr2 ,  pr2 ,  pr2 ,  pr2 ',
            ' imp ,  imp ,  imp ,  imp ,  imp ,  imp ,  imp ',
            ' pr1 ,  pr1 ,  pr1 ,  pr1 ,  pr1 ,  pr1 ,  pr1 ',
            ' cimp ,  cimp ,  cimp ,  cimp ,  cimp ,  cimp ,  cimp ',
            ' disj ,  disj ,  disj ,  disj ,  disj ,  disj ,  disj ',
            ' verum ,  verum ,  verum ,  verum ,  verum ,  verum ,  verum ',
            ' peir ,  falsum ,  falsum ,  peir ,  peir ,  peir ,  ncimp ',
            ' peir ,  falsum ,  falsum ,  peir ,  peir ,  peir ,  nimp ',
            ' peir ,  falsum ,  falsum ,  peir ,  peir ,  peir ,  xor ',
            ' peir ,  falsum ,  falsum ,  peir ,  peir ,  peir ,  shef ',
            ' peir ,  falsum ,  falsum ,  peir ,  peir ,  peir ,  eq ',
            ' peir ,  falsum ,  falsum ,  peir ,  peir ,  peir ,  imp ',
            ' eq ,  falsum ,  falsum ,  falsum ,  peir ,  peir ,  cimp ',
            ' eq ,  falsum ,  falsum ,  falsum ,  peir ,  ncimp ,  peir ',
            ' eq ,  falsum ,  falsum ,  falsum ,  peir ,  ncimp ,  ncimp ',
            ' eq ,  falsum ,  falsum ,  falsum ,  peir ,  ncimp ,  nimp ',
            ' eq ,  falsum ,  falsum ,  falsum ,  peir ,  ncimp ,  xor ',
            ' verum ,  xor ,  shef ,  shef ,  shef ,  shef ,  imp ',
            ' verum ,  conj ,  eq ,  shef ,  shef ,  imp ,  imp ',
            ' verum ,  conj ,  eq ,  shef ,  shef ,  disj ,  imp ',
            ' verum ,  conj ,  eq ,  shef ,  conj ,  peir ,  imp ',
            ' peir ,  nimp ,  eq ,  falsum ,  xor ,  xor ,  shef ',
            ' peir ,  nimp ,  eq ,  falsum ,  xor ,  xor ,  imp ',
            ' peir ,  nimp ,  eq ,  falsum ,  xor ,  shef ,  peir ',
            ' peir ,  nimp ,  eq ,  falsum ,  peir ,  xor ,  nimp '
        ]

    # 2. Extract all static points:
    static_points = []
    point_pattern = re.compile(
        r"stroke\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)\s*\n\s*strokeWeight\(\s*(\d+)\s*\)\s*\n\s*point\s*\(\s*(\d+)\s*,\s*([\d.]+)\s*\)"
    )
    for match in point_pattern.finditer(content):
        r, g, b, w, x, y = match.groups()
        static_points.append([int(r), int(g), int(b), int(w), int(x), float(y)])
        
    print(f"Parsed {len(static_points)} static points.")

    # 3. Extract all conditional drawings (lines and points inside `if (int(fun) == ...)`):
    conditional_drawings = {i: [] for i in range(len(function_list))}
    
    cond_pattern = re.compile(
        r"if\s*\(\s*int\(fun\)\s*==\s*(\d+)\s*\)\s*\{\s*\n\s*stroke\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)\s*\n\s*(line|point)\s*\(\s*(\d+)\s*,\s*([\d.]+)\s*(?:,\s*(\d+)\s*,\s*([\d.]+)\s*)?\)\s*\n\s*\}"
    )
    
    for match in cond_pattern.finditer(content):
        fun_idx, r, g, b, shape, x1, y1, x2, y2 = match.groups()
        fun_idx = int(fun_idx)
        if fun_idx in conditional_drawings:
            if shape == "point":
                conditional_drawings[fun_idx].append([int(r), int(g), int(b), int(x1), float(y1)])
            else:
                conditional_drawings[fun_idx].append([int(r), int(g), int(b), int(x1), float(y1), int(x2), float(y2)])

    print(f"Parsed conditional drawings for {len(conditional_drawings)} functions.")

    # 4. Generate the unrolled legacy format: `sketch_generated.js`
    legacy_lines = [
        "// Fixed unrolled P5.js Modal Functions visualization",
        "let fun = 0;",
        "let mySelect;",
        "",
        f"const function_list = {json.dumps(function_list, indent=2)};",
        "",
        "function setup() {",
        "  createCanvas(1500, 1900);",
        "  ",
        "  // Dropdown Connective Selector",
        "  mySelect = createSelect();",
        "  mySelect.position(1000, 110);",
        "  mySelect.size(450);",
        "  for (let i = 0; i < function_list.length; i++) {",
        "    mySelect.option(\"Connective \" + i + \": \" + function_list[i], i);",
        "  }",
        "  mySelect.selected(0);",
        "  mySelect.changed(() => {",
        "    fun = parseInt(mySelect.value());",
        "  });",
        "}",
        "",
        "function draw() {",
        "  background(120);",
        "  strokeWeight(3);",
        ""
    ]

    # Draw the conditional lines for legacy format
    for fun_idx in range(len(function_list)):
        drawings = conditional_drawings[fun_idx]
        for d in drawings:
            r, g, b = d[0], d[1], d[2]
            legacy_lines.append(f"  if (Math.floor(fun) === {fun_idx}) {{")
            legacy_lines.append(f"    stroke({r}, {g}, {b});")
            if len(d) == 5:
                legacy_lines.append(f"    strokeWeight(10);")
                legacy_lines.append(f"    point({d[3]}, {d[4]});")
                legacy_lines.append(f"    strokeWeight(3);")
            else:
                legacy_lines.append(f"    line({d[3]}, {d[4]}, {d[5]}, {d[6]});")
            legacy_lines.append("  }")

    # Draw static points
    legacy_lines.append("")
    legacy_lines.append("  // Draw static node points")
    for p in static_points:
        r, g, b, w, x, y = p
        legacy_lines.append(f"  stroke({r}, {g}, {b});")
        legacy_lines.append(f"  strokeWeight({w});")
        legacy_lines.append(f"  point({x}, {y});")

    # Draw text labels
    legacy_lines.append("")
    legacy_lines.append("  // Draw text labels")
    legacy_lines.append("  fill(255);")
    legacy_lines.append("  stroke(0);")
    legacy_lines.append("  strokeWeight(1);")
    legacy_lines.append("  textSize(12);")
    legacy_lines.append("  text(function_list[Math.floor(fun)], 1000, 40);")
    legacy_lines.append("  text(Math.floor(fun), 1280, 90);")
    legacy_lines.append("  text(function_list[Math.floor(fun)], 1000, 800);")
    legacy_lines.append("  text(Math.floor(fun), 1280, 850);")
    legacy_lines.append("}")
    
    # Keypressed
    legacy_lines.append("")
    legacy_lines.append("function keyPressed() {")
    legacy_lines.append("  if (key === 'a' || keyCode === 65) {")
    legacy_lines.append(f"    if (fun < {len(function_list) - 1}) {{")
    legacy_lines.append("      fun++;")
    legacy_lines.append("      mySelect.selected(fun);")
    legacy_lines.append("    }")
    legacy_lines.append("  } else if (key === 'z' || keyCode === 90) {")
    legacy_lines.append("    if (fun > 0) {")
    legacy_lines.append("      fun--;")
    legacy_lines.append("      mySelect.selected(fun);")
    legacy_lines.append("    }")
    legacy_lines.append("  }")
    legacy_lines.append("}")

    with open(r"c:\Users\User\Desktop\Python\Modal_Functions\sketch_generated.js", "w", encoding="utf-8") as f:
        f.write("\n".join(legacy_lines) + "\n")
    print("Successfully generated fixed sketch_generated.js")

    # 5. Generate the refactored format: `sketch_refactored.js`
    # Escape every bracket in JS code except Python variables by doubling them {{ and }}
    refactored_content = f"""// Cleanly refactored P5.js Modal Functions visualization
let fun = 0;
let mySelect;
let speedSlider;
let volumeSlider;
let volumeBtn;
let isMuted = false;
let preMuteVolume = 0.5;
let hoveredEdge = null;
let clickedEdge = null;
let hoveredNode = null;
let explanationScrollY = 0;

const function_list = {json.dumps(function_list, indent=2)};

const staticPoints = {json.dumps(static_points, indent=2)};

const conditionalDrawings = {json.dumps([conditional_drawings[i] for i in range(len(function_list))], indent=2)};

// Color & Coordinate Dictionaries for Reverse Lookup
const RESULT_TO_COLOR_A3 = {{
  0: [0, 0, 0],
  1: [0, 0, 255],
  2: [140, 0, 255],
  3: [255, 255, 0],
  4: [0, 255, 0],
  5: [255, 0, 0],
  6: [255, 102, 0],
  7: [255, 255, 255]
}};

const RESULT_TO_COLOR_A2 = {{
  0: [0, 0, 0],
  1: [0, 255, 0],
  2: [255, 255, 0],
  3: [255, 255, 255]
}};

const RESULT_TO_COLOR_A1 = {{
  0: [0, 0, 0],
  1: [255, 255, 255]
}};

const Y_TO_VAL_A3 = {{1525: 0, 1000: 7, 1375: 1, 1450: 2, 1150: 6, 1075: 5, 1300: 4, 1225: 3}};
const Y_TO_VAL_A2 = {{800: 0, 500: 3, 700: 1, 600: 2}};
const Y_TO_VAL_A1 = {{300: 0, 150: 1}};

const PROFILE_MAP = {{
  "0,0,0,1": 0, "1,1,1,0": 0,
  "0,0,1,0": 1, "1,1,0,1": 1,
  "0,1,0,0": 2, "1,0,1,1": 2,
  "1,0,0,0": 3, "0,1,1,1": 3,
  "0,0,1,1": 4, "1,1,0,0": 4,
  "0,1,0,1": 5, "1,0,1,0": 5,
  "1,0,0,1": 6, "0,1,1,0": 6
}};

const RELATION_METADATA = {{
  0: {{ name: "R0", desc: "Preservation of 0 (Falsum)", formula: "¬p", domain: 1 }},
  1: {{ name: "R1", desc: "Preservation of 1 (Verum)", formula: "p", domain: 1 }},
  2: {{ name: "R2", desc: "Self-duality / Complementarity", formula: "p ⇹ q", domain: 1 }},
  3: {{ name: "R3", desc: "Monotonicity (Less than or equal)", formula: "p → q", domain: 1 }},
  4: {{ name: "R4", desc: "Linearity / Even parity", formula: "E⁴(p, q, r, s)", domain: 1 }},
  
  5: {{ name: "R5", desc: "Contingently False preservation", formula: "▽⁻ p", domain: 2 }},
  6: {{ name: "R6", desc: "Not Contingently False preservation", formula: "¬▽⁻ p", domain: 2 }},
  7: {{ name: "R7", desc: "Contingency preservation", formula: "▽ p", domain: 2 }},
  8: {{ name: "R8", desc: "Strict Implication mapping (Rigid)", formula: "□(p ↔ □q)", domain: 2 }},
  9: {{ name: "R9", desc: "Possibility mapping (Rigid)", formula: "□(p ↔ ♢q)", domain: 2 }},
  10: {{ name: "R10", desc: "Necessity/Impossibility boundaries", formula: "(□p ∧ q) ∨ (¬♢p ∧ ¬q)", domain: 2 }},
  11: {{ name: "R11", desc: "Strict Implication / Possibility dual", formula: "□(p ↔ □q) ∨ □(p ↔ ♢q)", domain: 2 }},
  12: {{ name: "R12", desc: "Dual strict implication (XOR/Rigid)", formula: "□(p ↔ □q) ∨ □(¬p ↔ ♢q)", domain: 2 }},
  13: {{ name: "R13", desc: "Dual strict implication (XOR/Contingent)", formula: "□(¬p ↔ □q) ∨ □(p ↔ ♢q)", domain: 2 }},
  14: {{ name: "R14", desc: "Contingently True equivalence", formula: "□(▽⁺p ↔ ▽⁺q)", domain: 2 }},
  15: {{ name: "R15", desc: "Rigid-to-Rigid equivalence", formula: "△p ↔ △q", domain: 2 }},
  16: {{ name: "R16", desc: "Contingency equivalence", formula: "□(p ↔ q) ∨ (▽p ∧ ▽q)", domain: 2 }},
  17: {{ name: "R17", desc: "At least one Rigid element", formula: "△p ∨ △q", domain: 2 }},
  18: {{ name: "R18", desc: "Rigid-bounded intersection", formula: "△p ∧ △r ∧ ((p ↔ r) ∨ △q)", domain: 2 }},
  19: {{ name: "R19", desc: "Rigid-bounded contingency", formula: "△p ∧ △r ∧ ((p ↔ r) ∨ ▽q)", domain: 2 }},
  
  20: {{ name: "R20", desc: "Non-rigid elements set on A3", formula: "Non-rigid propositions", domain: 3 }},
  21: {{ name: "R21", desc: "Ratsa's classic 3-world relation", formula: "Bipartite implication boundary", domain: 3 }},
  22: {{ name: "R22", desc: "Self-complementary pairs on A3", formula: "Complementarity subset mapping", domain: 3 }},
  23: {{ name: "R23", desc: "Dual complementary pairs on A3", formula: "Dual subset mapping", domain: 3 }}
}};

const RELATION_Y_GROUPS = [
  {{ idx: 0, y: [50] }},
  {{ idx: 1, y: [88] }},
  {{ idx: 2, y: [126, 146] }},
  {{ idx: 3, y: [202, 222] }},
  {{ idx: 4, y: [278, 298, 318, 338] }},
  {{ idx: 5, y: [392] }},
  {{ idx: 6, y: [430] }},
  {{ idx: 7, y: [468] }},
  {{ idx: 8, y: [506, 526] }},
  {{ idx: 9, y: [582, 602] }},
  {{ idx: 10, y: [658, 678] }},
  {{ idx: 11, y: [734, 754] }},
  {{ idx: 12, y: [810, 830] }},
  {{ idx: 13, y: [886, 906] }},
  {{ idx: 14, y: [962, 982] }},
  {{ idx: 15, y: [1038, 1058] }},
  {{ idx: 16, y: [1114, 1134] }},
  {{ idx: 17, y: [1190, 1210] }},
  {{ idx: 18, y: [1266, 1286, 1306] }},
  {{ idx: 19, y: [1380, 1400, 1420] }},
  {{ idx: 20, y: [1494] }},
  {{ idx: 21, y: [1570, 1590] }},
  {{ idx: 22, y: [1646, 1666] }},
  {{ idx: 23, y: [1722, 1742] }}
];

class LogicSynth {{
  constructor() {{
    this.ctx = null;
  }}

  init() {{
    if (this.ctx) return;
    try {{
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }} catch (e) {{
      console.warn("Web Audio API not supported in this browser");
    }}
  }}

  playTone(freq, duration, type = 'sine', volume = 0.1) {{
    this.init();
    if (!this.ctx || this.ctx.state === 'suspended') return;

    let masterVol = volumeSlider ? volumeSlider.value() : 0.5;
    let finalVolume = volume * masterVol;

    let osc = this.ctx.createOscillator();
    let gainNode = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    gainNode.gain.setValueAtTime(finalVolume, this.ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

    osc.connect(gainNode);
    gainNode.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }}

  playPolymorphismSweep(v1, v2, vRes, domainType, isLock = false) {{
    this.init();
    if (!this.ctx || this.ctx.state === 'suspended') return;

    let freqs = [];
    if (domainType === 1) {{
      freqs = [220.00, 440.00];
    }} else if (domainType === 2) {{
      freqs = [220.00, 261.63, 329.63, 440.00];
    }} else if (domainType === 3) {{
      freqs = [220.00, 246.94, 277.18, 329.63, 370.00, 440.00, 493.88, 554.37];
    }}

    let now = this.ctx.currentTime;
    let delayMs = speedSlider ? speedSlider.value() : 500;
    let stepDelay = (delayMs * 0.5) / 1000.0;
    let vectorGap = stepDelay * 1.5;
    let imageGap = stepDelay * 2.2;

    let N = v1.length;
    let volFactor = isLock ? 1.4 : 1.0;

    // 1. Play Vector 1 (Member 1 of relation) - Pure, sweet sine waves
    for (let i = 0; i < N; i++) {{
      let f = freqs[v1[i]] || 220.00;
      this.playScheduledTone(f, stepDelay * 0.85, 'sine', 0.04 * volFactor, now + i * stepDelay);
    }}

    // 2. Play Vector 2 (Member 2 of relation) - Pure, sweet sine waves
    let startV2 = now + N * stepDelay + vectorGap;
    for (let i = 0; i < N; i++) {{
      let f = freqs[v2[i]] || 220.00;
      this.playScheduledTone(f, stepDelay * 0.85, 'sine', 0.04 * volFactor, startV2 + i * stepDelay);
    }}

    // 3. Play Result Vector (Image of function) - Pure, sweet sine waves with beautiful resolve volume
    let startRes = startV2 + N * stepDelay + imageGap;
    for (let i = 0; i < N; i++) {{
      let f = freqs[vRes[i]] || 220.00;
      this.playScheduledTone(f, stepDelay * 1.3, 'sine', 0.06 * volFactor, startRes + i * stepDelay);
    }}
  }}

  playHoverSound(val, domainType) {{
    this.init();
    if (!this.ctx || this.ctx.state === 'suspended') return;

    let freqs = [];
    if (domainType === 1) {{
      freqs = [220.00, 440.00];
    }} else if (domainType === 2) {{
      freqs = [220.00, 261.63, 329.63, 440.00];
    }} else if (domainType === 3) {{
      freqs = [220.00, 246.94, 277.18, 329.63, 370.00, 440.00, 493.88, 554.37];
    }}

    let f = freqs[val] || 220.00;
    this.playTone(f, 0.15, 'sine', 0.08);
  }}

  playScheduledTone(freq, duration, type, volume, time) {{
    let masterVol = volumeSlider ? volumeSlider.value() : 0.5;
    let finalVolume = volume * masterVol;

    let osc = this.ctx.createOscillator();
    let gainNode = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, time);

    gainNode.gain.setValueAtTime(finalVolume, time);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(gainNode);
    gainNode.connect(this.ctx.destination);

    osc.start(time);
    osc.stop(time + duration);
  }}

  playEvaluationSweep(pVal, qVal, resVal, domainType) {{
    this.init();
    if (!this.ctx || this.ctx.state === 'suspended') return;

    let freqs = [];
    if (domainType === 1) {{
      freqs = [220.00, 440.00];
    }} else if (domainType === 2) {{
      freqs = [220.00, 261.63, 329.63, 440.00];
    }} else if (domainType === 3) {{
      freqs = [220.00, 246.94, 277.18, 329.63, 370.00, 440.00, 493.88, 554.37];
    }}

    let f1 = freqs[pVal] || 220.00;
    let f2 = freqs[qVal] || 220.00;
    let f3 = freqs[resVal] || 220.00;

    let delayMs = speedSlider ? speedSlider.value() : 120;
    let delaySec = delayMs / 1000.0;
    let answerGap = delaySec * 0.3; // Cut in half: subtle, natural pause between arguments and values

    let now = this.ctx.currentTime;
    this.playScheduledTone(f1, delaySec * 0.8, 'sine', 0.05, now);
    this.playScheduledTone(f2, delaySec * 0.8, 'sine', 0.05, now + delaySec);
    this.playScheduledTone(f3, delaySec * 1.5, 'sine', 0.08, now + delaySec * 2 + answerGap);
  }}

  playConnectiveMelody(moodyStr) {{
    this.init();
    if (!this.ctx || this.ctx.state === 'suspended') return;

    let masterVol = volumeSlider ? volumeSlider.value() : 0.5;
    let activeConnectives = moodyStr.split(",");
    let now = this.ctx.currentTime;

    let delayMs = speedSlider ? speedSlider.value() : 120;
    let delaySec = (delayMs * 0.4) / 1000.0;

    for (let i = 0; i < activeConnectives.length; i++) {{
      let conn = activeConnectives[i].trim();
      let freq = 220.00;

      if (conn === "conj" || conn === "eq") freq = 440.00;
      else if (conn === "disj" || conn === "imp") freq = 329.63;
      else if (conn === "cimp" || conn === "pr1") freq = 293.66;
      else if (conn === "nimp" || conn === "ncimp") freq = 220.00;
      else if (conn === "xor" || conn === "shef" || conn === "peir") freq = 196.00;
      else if (conn === "neg1" || conn === "neg2") freq = 164.81;
      else if (conn === "falsum") freq = 110.00;
      else if (conn === "verum") freq = 523.25;

      let slotFreq = freq * (1 + (i % 3) * 0.25);

      let osc = this.ctx.createOscillator();
      let gainNode = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(slotFreq, now + i * delaySec);

      gainNode.gain.setValueAtTime(0.05 * masterVol, now + i * delaySec);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + i * delaySec + delaySec * 1.5);

      osc.connect(gainNode);
      gainNode.connect(this.ctx.destination);

      osc.start(now + i * delaySec);
      osc.stop(now + i * delaySec + delaySec * 1.5);
    }}
  }}
}}

const logicSynth = new LogicSynth();

function setup() {{
  createCanvas(1500, 1900);
  
  // Dropdown Connective Selector
  mySelect = createSelect();
  mySelect.position(1000, 110);
  mySelect.size(450);
  for (let i = 0; i < function_list.length; i++) {{
    mySelect.option("Connective " + i + ": " + function_list[i], i);
  }}
  mySelect.value(0);
  mySelect.changed(() => {{
    fun = parseInt(mySelect.value());
    clickedEdge = null;
    explanationScrollY = 0;
    logicSynth.playConnectiveMelody(function_list[Math.floor(fun)]);
  }});

  // Speed Slider for Arpeggios (Range: 300ms to 800ms, Default: 500ms)
  speedSlider = createSlider(300, 800, 500, 20);
  speedSlider.position(1170, 150);
  speedSlider.size(280);

  // Volume Button (Mute Toggle)
  volumeBtn = createButton('🔊');
  volumeBtn.position(1170, 80);
  volumeBtn.size(35, 20);
  volumeBtn.mousePressed(() => {{
    isMuted = !isMuted;
    if (isMuted) {{
      preMuteVolume = volumeSlider.value();
      volumeSlider.value(0);
      volumeBtn.html('🔇');
    }} else {{
      volumeSlider.value(preMuteVolume > 0 ? preMuteVolume : 0.5);
      volumeBtn.html('🔊');
    }}
  }});

  // Volume Slider (Range: 0.0 to 1.0, Default: 0.5, Step: 0.05)
  volumeSlider = createSlider(0, 1, 0.5, 0.05);
  volumeSlider.position(1215, 80);
  volumeSlider.size(235);
}}

function draw() {{
  background(120);
  
  // Update mouse hover detections
  checkHover();
  
  // 1. Render edges for the currently selected function
  const currentDrawings = conditionalDrawings[Math.floor(fun)];
  if (currentDrawings) {{
    for (let i = 0; i < currentDrawings.length; i++) {{
      const d = currentDrawings[i];
      stroke(d[0], d[1], d[2]);
      
      let isHighlighted = false;
      let isCPHighlight = false;
      
      if (hoveredEdge) {{
        if (hoveredEdge[3] >= 600) {{
          // It's a counter-polymorphism line. Highlight all lines in this relation group!
          if (d[3] === hoveredEdge[3] && d[5] === hoveredEdge[5]) {{
            let hGroup = findRelationGroup(hoveredEdge[4]);
            if (hGroup) {{
              for (let k = 0; k < hGroup.y.length; k++) {{
                if (Math.abs(d[4] - hGroup.y[k]) < 1.0) {{
                  isCPHighlight = true;
                  break;
                }}
              }}
            }}
          }}
        }} else if (d[3] === hoveredEdge[3] && d[4] === hoveredEdge[4] && d.length === hoveredEdge.length) {{
          if (d.length === 5 || (d[5] === hoveredEdge[5] && d[6] === hoveredEdge[6])) {{
            isHighlighted = true;
          }}
        }}
      }}
      
      if (clickedEdge) {{
        if (clickedEdge[3] >= 600) {{
          // Highlight locked counter-polymorphism lines
          if (d[3] === clickedEdge[3] && d[5] === clickedEdge[5]) {{
            let cGroup = findRelationGroup(clickedEdge[4]);
            if (cGroup) {{
              for (let k = 0; k < cGroup.y.length; k++) {{
                if (Math.abs(d[4] - cGroup.y[k]) < 1.0) {{
                  isCPHighlight = true;
                  break;
                }}
              }}
            }}
          }}
        }} else if (d[3] === clickedEdge[3] && d[4] === clickedEdge[4] && d.length === clickedEdge.length) {{
          if (d.length === 5 || (d[5] === clickedEdge[5] && d[6] === clickedEdge[6])) {{
            isHighlighted = true;
          }}
        }}
      }}
      
      if (d.length === 5) {{
        strokeWeight(isHighlighted ? 18 : 10);
        point(d[3], d[4]);
      }} else {{
        if (isCPHighlight) {{
          // Special orange-red glow outline indicating a polymorphism violation
          stroke(255, 69, 0, 180);
          strokeWeight(9);
          line(d[3], d[4], d[5], d[6]);
          
          stroke(d[0], d[1], d[2]);
          strokeWeight(5);
          line(d[3], d[4], d[5], d[6]);
        }} else if (isHighlighted) {{
          // Draw a white highlight glow underneath
          stroke(255, 255, 255, 180);
          strokeWeight(9);
          line(d[3], d[4], d[5], d[6]);
          
          // Draw original line on top
          stroke(d[0], d[1], d[2]);
          strokeWeight(5);
          line(d[3], d[4], d[5], d[6]);
        }} else {{
          strokeWeight(3);
          line(d[3], d[4], d[5], d[6]);
        }}
      }}
    }}
  }}
  
  // 2. Render static node points
  for (let i = 0; i < staticPoints.length; i++) {{
    const p = staticPoints[i];
    stroke(p[0], p[1], p[2]);
    strokeWeight(p[3]);
    point(p[4], p[5]);
  }}
  
  // 3. Render Canvas Labels & Headers for Visual Explanations
  fill(255);
  noStroke();
  
  // Left Column: Bipartite Graphs Headers & Labels
  textSize(16);
  textStyle(BOLD);
  text("S5 MODAL TRUTH FUNCTION REPRESENTATIONS M(p,q)", 80, 50);
  
  textSize(12);
  // Label for A1
  fill(235);
  text("Structure A₁: Classical Propositional Logic (1 World)", 80, 100);
  textSize(10.5);
  fill(175);
  text("Evaluates classical truth connectives over domain {{0, 1}}.", 80, 118);
  
  // Label for A2
  textSize(12);
  fill(235);
  text("Structure A₂: Unary Modal Space (2 Worlds)", 80, 450);
  textSize(10.5);
  fill(175);
  text("Evaluates contingent/rigid unary connectives over domain {{0, σ, ρ, 1}}.", 80, 468);
  
  // Label for A3
  textSize(12);
  fill(235);
  text("Structure A₃: Binary Modal Space (3 Worlds)", 80, 950);
  textSize(10.5);
  fill(175);
  text("Evaluates Ratsa's binary connectives over domain {{0, ε, μ, σ, ρ, ν, ω, 1}}.", 80, 968);
  
  // Right Column: S5 Clone Relations Matrices Headers
  textSize(16);
  textStyle(BOLD);
  fill(255);
  text("S5 MAXIMAL CLONE RELATION MATRICES (R₀ - R₂₃)", 600, 25);
  
  // Vertical Brackets Sideways Headers next to Relation matrices
  push();
  textSize(10);
  textStyle(BOLD);
  fill(180);
  
  // Bracket for A1 (Post Clones)
  translate(535, 190);
  rotate(-HALF_PI);
  textAlign(CENTER, CENTER);
  text("POST CLONES (A₁)", 0, 0);
  pop();
  
  push();
  textSize(10);
  textStyle(BOLD);
  fill(180);
  // Bracket for A2
  translate(535, 905);
  rotate(-HALF_PI);
  textAlign(CENTER, CENTER);
  text("RATSA CLONES (A₂)", 0, 0);
  pop();
  
  push();
  textSize(10);
  textStyle(BOLD);
  fill(180);
  // Bracket for A3
  translate(535, 1620);
  rotate(-HALF_PI);
  textAlign(CENTER, CENTER);
  text("RATSA CLONES (A₃)", 0, 0);
  pop();
  
  // Draw Relation Identifiers R0 - R23 next to each row group!
  textAlign(RIGHT, CENTER);
  textSize(11);
  textStyle(BOLD);
  fill(230);
  for (let i = 0; i < RELATION_Y_GROUPS.length; i++) {{
    let group = RELATION_Y_GROUPS[i];
    let sumY = 0;
    for (let j = 0; j < group.y.length; j++) {{
      sumY += group.y[j];
    }}
    let midY = sumY / group.y.length;
    text("R" + i, 580, midY);
  }}
  
  // Draw Modal Symbol Labels next to Bipartite Graph Nodes (Circles)
  textSize(12);
  textStyle(BOLD);
  for (let i = 0; i < staticPoints.length; i++) {{
    let p = staticPoints[i];
    let x = p[4];
    let y = p[5];
    
    if (x < 500) {{
      let domainType = (x === 225 || x === 375) ? 1 : ((x === 200 || x === 400) ? 2 : 3);
      let val = 0;
      if (domainType === 3) {{
        val = Y_TO_VAL_A3[y];
      }} else if (domainType === 2) {{
        val = Y_TO_VAL_A2[y];
      }} else if (domainType === 1) {{
        val = Y_TO_VAL_A1[y];
      }}
      
      let sym = getModalSymbol(val, domainType);
      fill(255);
      noStroke();
      
      if (x === 150 || x === 200 || x === 225) {{
        // Left column node -> label printed to the left of the circle
        textAlign(RIGHT, CENTER);
        text(sym, x - 18, y);
      }} else {{
        // Right column node -> label printed to the right of the circle
        textAlign(LEFT, CENTER);
        text(sym, x + 18, y);
      }}
    }}
  }}
  
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  
  // 4. Render base labels
  fill(255);
  stroke(0);
  strokeWeight(1);
  textSize(12);
  textStyle(NORMAL);
  text(function_list[Math.floor(fun)], 1000, 40);
  text(Math.floor(fun), 1280, 90);
  text(function_list[Math.floor(fun)], 1000, 800);
  text(Math.floor(fun), 1280, 850);
  
  // 5. Render Speed Slider & Volume text labels
  fill(255);
  noStroke();
  textSize(12);
  textStyle(BOLD);
  text("Sound Volume:", 1000, 80);
  text("Arpeggio Speed:", 1000, 150);
  textStyle(NORMAL);
  fill(220);
  text(Math.round(volumeSlider.value() * 100) + "%", 1100, 80);
  text(speedSlider.value() + " ms", 1115, 150);

  // Update volume button icon according to slider value
  if (volumeSlider.value() === 0) {{
    volumeBtn.html('🔇');
    isMuted = true;
  }} else {{
    volumeBtn.html('🔊');
    isMuted = false;
  }}
  
  // 4. Render Glassmorphic Interactive Explanation Card
  drawExplanationCard();
}}

// Distance from point (px, py) to line segment (x1, y1) - (x2, y2)
function getDistToSegment(px, py, x1, y1, x2, y2) {{
  let dx = x2 - x1;
  let dy = y2 - y1;
  let lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return dist(px, py, x1, y1);
  let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  return dist(px, py, x1 + t * dx, y1 + t * dy);
}}

function checkHover() {{
  if (mouseX < 0 || mouseX > width || mouseY < 0 || mouseY > height) return;
  
  // 1. Scan for Node Hovers (X < 500)
  let closestNode = null;
  let nodeDist = 999999;
  for (let i = 0; i < staticPoints.length; i++) {{
    const p = staticPoints[i];
    if (p[4] < 500) {{
      let dNode = dist(mouseX, mouseY, p[4], p[5]);
      if (dNode < 12 && dNode < nodeDist) {{
        nodeDist = dNode;
        closestNode = p;
      }}
    }}
  }}
  
  let oldNode = hoveredNode;
  hoveredNode = closestNode;
  
  if (hoveredNode !== oldNode && hoveredNode) {{
    let x = hoveredNode[4];
    let y = hoveredNode[5];
    let domainType = (x === 225 || x === 375) ? 1 : ((x === 200 || x === 400) ? 2 : 3);
    let val = 0;
    if (domainType === 3) val = Y_TO_VAL_A3[y];
    else if (domainType === 2) val = Y_TO_VAL_A2[y];
    else if (domainType === 1) val = Y_TO_VAL_A1[y];
    
    logicSynth.playHoverSound(val, domainType);
  }}

  // 2. Scan for Edge Hovers
  let closestDist = 999999;
  let closestEdge = null;
  
  const currentDrawings = conditionalDrawings[Math.floor(fun)];
  if (currentDrawings) {{
    for (let i = 0; i < currentDrawings.length; i++) {{
      const d = currentDrawings[i];
      if (d.length === 7) {{ // Only check lines
        let dVal = getDistToSegment(mouseX, mouseY, d[3], d[4], d[5], d[6]);
        if (dVal < 8 && dVal < closestDist) {{
          closestDist = dVal;
          closestEdge = d;
        }}
      }}
    }}
  }}
  
  let oldHovered = hoveredEdge;
  hoveredEdge = closestEdge;
  
  if (hoveredEdge !== oldHovered) {{
    explanationScrollY = 0;
    if (hoveredEdge) {{
      let x1 = hoveredEdge[3];
      let y1 = hoveredEdge[4];
      let x2 = hoveredEdge[5];
      let y2 = hoveredEdge[6];
      
      if (x1 >= 600) {{
        let group = findRelationGroup(y1);
        if (group) {{
          let rIdx = group.idx;
          let yCoords = group.y;
          let domainType = RELATION_METADATA[rIdx].domain;
          let v1 = getRelationVector(x1, yCoords, domainType);
          let v2 = getRelationVector(x2, yCoords, domainType);
          let vResult = getResultVector(x1, x2, yCoords, domainType);
          logicSynth.playPolymorphismSweep(v1, v2, vResult, domainType, false);
        }}
      }} else {{
        let domainType = 3;
        let p = Y_TO_VAL_A3[y1];
        let q = Y_TO_VAL_A3[y2];
        if (x1 === 200) {{
          domainType = 2;
          p = Y_TO_VAL_A2[y1];
          q = Y_TO_VAL_A2[y2];
        }} else if (x1 === 225) {{
          domainType = 1;
          p = Y_TO_VAL_A1[y1];
          q = Y_TO_VAL_A1[y2];
        }}
        
        let resColor = [hoveredEdge[0], hoveredEdge[1], hoveredEdge[2]];
        let outputVal = 0;
        if (domainType === 3) {{
          for (let val = 0; val <= 7; val++) {{
            let c = RESULT_TO_COLOR_A3[val];
            if (c && c[0] === resColor[0] && c[1] === resColor[1] && c[2] === resColor[2]) {{ outputVal = val; break; }}
          }}
        }} else if (domainType === 2) {{
          for (let val = 0; val <= 3; val++) {{
            let c = RESULT_TO_COLOR_A2[val];
            if (c && c[0] === resColor[0] && c[1] === resColor[1] && c[2] === resColor[2]) {{ outputVal = val; break; }}
          }}
        }} else if (domainType === 1) {{
          for (let val = 0; val <= 1; val++) {{
            let c = RESULT_TO_COLOR_A1[val];
            if (c && c[0] === resColor[0] && c[1] === resColor[1] && c[2] === resColor[2]) {{ outputVal = val; break; }}
          }}
        }}
        
        logicSynth.playEvaluationSweep(p, q, outputVal, domainType);
      }}
    }}
  }}
}}

function mousePressed() {{
  logicSynth.init();
  if (logicSynth.ctx && logicSynth.ctx.state === 'suspended') {{
    logicSynth.ctx.resume();
  }}
  
  if (hoveredEdge) {{
    clickedEdge = hoveredEdge;
    explanationScrollY = 0;
    let x1 = hoveredEdge[3];
    let y1 = hoveredEdge[4];
    let x2 = hoveredEdge[5];
    if (x1 >= 600) {{
      let group = findRelationGroup(y1);
      if (group) {{
        let rIdx = group.idx;
        let yCoords = group.y;
        let domainType = RELATION_METADATA[rIdx].domain;
        let v1 = getRelationVector(x1, yCoords, domainType);
        let v2 = getRelationVector(x2, yCoords, domainType);
        let vResult = getResultVector(x1, x2, yCoords, domainType);
        logicSynth.playPolymorphismSweep(v1, v2, vResult, domainType, true);
      }}
    }} else {{
      logicSynth.playTone(261.63, 0.25, 'sine', 0.05);
      logicSynth.playTone(329.63, 0.25, 'sine', 0.05);
      logicSynth.playTone(392.00, 0.25, 'sine', 0.05);
    }}
  }} else {{
    // Clear locked selection when clicking on the graph domain canvas
    if (mouseX < 500) {{
      clickedEdge = null;
      explanationScrollY = 0;
    }}
  }}
}}

// Computes S5 Modal Profile component-wise
function getModalProfile(p, q, domainType) {{
  let mask = domainType === 1 ? 1 : (domainType === 2 ? 3 : 7);
  let v1 = (p & q) > 0 ? 1 : 0;
  let v2 = (p & (mask ^ q)) > 0 ? 1 : 0;
  let v3 = ((mask ^ p) & q) > 0 ? 1 : 0;
  let v4 = ((mask ^ p) & (mask ^ q)) > 0 ? 1 : 0;
  return [v1, v2, v3, v4];
}}

function getProfileIndex(profile) {{
  let key = profile.join(",");
  return PROFILE_MAP[key] !== undefined ? PROFILE_MAP[key] : -1;
}}

// Formats binary value into S5 modal propositional symbols
function getModalSymbol(val, domainType) {{
  if (domainType === 1) {{
    return val === 0 ? "0" : "1";
  }} else if (domainType === 2) {{
    if (val === 0) return "0";
    if (val === 1) return "σ";
    if (val === 2) return "ρ";
    if (val === 3) return "1";
  }} else if (domainType === 3) {{
    if (val === 0) return "0";
    if (val === 1) return "ε";
    if (val === 2) return "μ";
    if (val === 3) return "σ";
    if (val === 4) return "ρ";
    if (val === 5) return "ν";
    if (val === 6) return "ω";
    if (val === 7) return "1";
  }}
  return val.toString();
}}

// Formats classical connective names to their mathematical symbols (Moody representation)
function getMoodySymbol(name) {{
  let cleanName = name.trim().toLowerCase();
  if (cleanName === "falsum") return "⊥";
  if (cleanName === "verum") return "⊤";
  if (cleanName === "conj") return "∧";
  if (cleanName === "disj") return "∨";
  if (cleanName === "imp") return "→";
  if (cleanName === "cimp") return "←";
  if (cleanName === "nimp") return "⇸";
  if (cleanName === "ncimp") return "⇷";
  if (cleanName === "eq") return "↔";
  if (cleanName === "xor") return "⊕";
  if (cleanName === "shef") return "↑";
  if (cleanName === "peir") return "↓";
  if (cleanName === "pr1") return "p";
  if (cleanName === "pr2") return "q";
  if (cleanName === "neg1") return "¬p";
  if (cleanName === "neg2") return "¬q";
  return cleanName;
}}

function getMoodyVectorSymbolic(funIdx) {{
  let listStr = function_list[Math.floor(funIdx)];
  return "⟨" + listStr.split(",").map(s => getMoodySymbol(s.trim())).join(", ") + "⟩";
}}

function getMoodyVectorRaw(funIdx) {{
  let listStr = function_list[Math.floor(funIdx)];
  return "⟨" + listStr.split(",").map(s => s.trim()).join(", ") + "⟩";
}}

function getMoodyVectorString(funIdx, activeIdx) {{
  let listStr = function_list[Math.floor(funIdx)];
  let items = listStr.split(",").map(s => s.trim());
  let formatted = [];
  for (let i = 0; i < items.length; i++) {{
    let sym = getMoodySymbol(items[i]);
    if (i === activeIdx) {{
      formatted.push("[" + sym + "]"); // Highlight the active slot
    }} else {{
      formatted.push(sym);
    }}
  }}
  return "⟨" + formatted.join(", ") + "⟩";
}}

// Formats binary value into set-theoretic subset string representation
function getSubsetString(val, domainType) {{
  if (val === 0) return "∅";
  let elements = [];
  if (domainType === 1) {{
    if (val & 1) elements.push("1");
  }} else if (domainType === 2) {{
    if (val & 2) elements.push("1");
    if (val & 1) elements.push("2");
  }} else if (domainType === 3) {{
    if (val & 4) elements.push("1");
    if (val & 2) elements.push("2");
    if (val & 1) elements.push("3");
  }}
  return "{{" + elements.join(", ") + "}}";
}}

// Detailed set-theoretic relation constraints definitions
const RELATION_DEFS = {{
  0: "Preservation of 0 (Falsum): Requires output M(0,0) = 0.",
  1: "Preservation of 1 (Verum): Requires output M(1,1) = 1.",
  2: "Self-duality / Complementarity: Requires M(¬p, ¬q) = ¬M(p, q).",
  3: "Monotonicity: Requires that if p1 ≤ p2 and q1 ≤ q2, then M(p1, q1) ≤ M(p2, q2).",
  4: "Linearity / Even parity: Requires output to be a linear combination.",
  5: "Preserves contingently false elements (value σ or ρ on A2).",
  6: "Preserves NOT contingently false elements (0, σ, or 1 on A2).",
  7: "Preserves contingency: if p, q ∈ {{σ, ρ}}, then M(p,q) ∈ {{σ, ρ}}.",
  8: "Rigid strict implication: Requires satisfaction of □(p ↔ □q).",
  9: "Rigid possibility mapping: Requires satisfaction of □(p ↔ ♢q).",
  10: "Necessity/Impossibility boundaries constraint.",
  11: "Strict implication / Possibility dual combination.",
  12: "Dual strict implication (XOR/Rigid relation).",
  13: "Dual strict implication (XOR/Contingent relation).",
  14: "Contingently True equivalence: □(▽⁺p ↔ ▽⁺q).",
  15: "Rigid-to-Rigid equivalence: △p ↔ △q.",
  16: "Contingency equivalence: □(p ↔ q) ∨ (▽p ∧ ▽q).",
  17: "At least one Rigid element: △p ∨ △q.",
  18: "Rigid-bounded intersection constraint.",
  19: "Rigid-bounded contingency constraint.",
  20: "Contains all non-rigid elements on A3: {{0, ρ, μ, ν, σ, 1}}.",
  21: "R21 requires satisfying pairs (columns) from: {{⟨0,0⟩, ⟨ρ,σ⟩, ⟨μ,σ⟩, ⟨ε,σ⟩, ⟨ω,ρ⟩, ⟨ν,ρ⟩, ⟨σ,ρ⟩, ⟨1,1⟩}}.",
  22: "R22 requires complementary pairs (columns) from: {{⟨0,0⟩, ⟨ρ,ρ⟩, ⟨μ,ν⟩, ⟨ε,ω⟩, ⟨ω,ε⟩, ⟨ν,μ⟩, ⟨σ,σ⟩, ⟨1,1⟩}}.",
  23: "R23 requires dual complementary pairs (columns) from: {{⟨0,0⟩, ⟨ρ,σ⟩, ⟨μ,ω⟩, ⟨ε,ν⟩, ⟨ω,μ⟩, ⟨ν,ε⟩, ⟨σ,ρ⟩, ⟨1,1⟩}}."
}};

function drawNodeIndicator(x, y, val, domainType) {{
  let rgb;
  if (domainType === 3) {{
    rgb = RESULT_TO_COLOR_A3[val];
  }} else if (domainType === 2) {{
    rgb = RESULT_TO_COLOR_A2[val];
  }} else if (domainType === 1) {{
    rgb = RESULT_TO_COLOR_A1[val];
  }}
  
  if (!rgb) rgb = [120, 120, 120];
  
  push();
  fill(rgb[0], rgb[1], rgb[2]);
  stroke(255, 120);
  strokeWeight(1);
  ellipse(x + 7, y + 7, 14, 14);
  pop();
}}

function drawVectorIndicators(x, y, vector, domainType) {{
  push();
  noStroke();
  for (let i = 0; i < vector.length; i++) {{
    let val = vector[i];
    let rgb;
    if (domainType === 3) rgb = RESULT_TO_COLOR_A3[val];
    else if (domainType === 2) rgb = RESULT_TO_COLOR_A2[val];
    else if (domainType === 1) rgb = RESULT_TO_COLOR_A1[val];
    
    if (!rgb) rgb = [120, 120, 120];
    fill(rgb[0], rgb[1], rgb[2]);
    stroke(255, 120);
    strokeWeight(1);
    ellipse(x + i * 18, y + 5, 10, 10);
  }}
  pop();
}}

function drawSmallIndicator(x, y, val, domainType) {{
  let rgb;
  if (domainType === 3) rgb = RESULT_TO_COLOR_A3[val];
  else if (domainType === 2) rgb = RESULT_TO_COLOR_A2[val];
  else if (domainType === 1) rgb = RESULT_TO_COLOR_A1[val];
  
  if (!rgb) rgb = [120, 120, 120];
  
  push();
  noStroke();
  fill(rgb[0], rgb[1], rgb[2]);
  ellipse(x, y, 9, 9);
  pop();
}}

function findRelationGroup(yVal) {{
  for (let i = 0; i < RELATION_Y_GROUPS.length; i++) {{
    let group = RELATION_Y_GROUPS[i];
    for (let j = 0; j < group.y.length; j++) {{
      if (Math.abs(group.y[j] - yVal) < 1.0) {{
        return group;
      }}
    }}
  }}
  return null;
}}

function getRelationVector(x, yCoords, domainType) {{
  let vec = [];
  for (let i = 0; i < yCoords.length; i++) {{
    let y = yCoords[i];
    let pVal = 0;
    for (let j = 0; j < staticPoints.length; j++) {{
      let p = staticPoints[j];
      if (p[4] === x && Math.abs(p[5] - y) < 1.0) {{
        let r = p[0], g = p[1], b = p[2];
        if (domainType === 3) {{
          for (let val = 0; val <= 7; val++) {{
            let c = RESULT_TO_COLOR_A3[val];
            if (c && c[0] === r && c[1] === g && c[2] === b) {{ pVal = val; break; }}
          }}
        }} else if (domainType === 2) {{
          for (let val = 0; val <= 3; val++) {{
            let c = RESULT_TO_COLOR_A2[val];
            if (c && c[0] === r && c[1] === g && c[2] === b) {{ pVal = val; break; }}
          }}
        }} else if (domainType === 1) {{
          for (let val = 0; val <= 1; val++) {{
            let c = RESULT_TO_COLOR_A1[val];
            if (c && c[0] === r && c[1] === g && c[2] === b) {{ pVal = val; break; }}
          }}
        }}
        break;
      }}
    }}
    vec.push(pVal);
  }}
  return vec;
}}

function getResultVector(x1, x2, yCoords, domainType) {{
  let vec = [];
  const currentDrawings = conditionalDrawings[Math.floor(fun)];
  for (let i = 0; i < yCoords.length; i++) {{
    let y = yCoords[i];
    let pVal = 0;
    if (currentDrawings) {{
      for (let j = 0; j < currentDrawings.length; j++) {{
        let d = currentDrawings[j];
        if (d.length === 7 && d[3] === x1 && Math.abs(d[4] - y) < 1.0 && d[5] === x2) {{
          let r = d[0], g = d[1], b = d[2];
          if (domainType === 3) {{
            for (let val = 0; val <= 7; val++) {{
              let c = RESULT_TO_COLOR_A3[val];
              if (c && c[0] === r && c[1] === g && c[2] === b) {{ pVal = val; break; }}
            }}
          }} else if (domainType === 2) {{
            for (let val = 0; val <= 3; val++) {{
              let c = RESULT_TO_COLOR_A2[val];
              if (c && c[0] === r && c[1] === g && c[2] === b) {{ pVal = val; break; }}
            }}
          }} else if (domainType === 1) {{
            for (let val = 0; val <= 1; val++) {{
              let c = RESULT_TO_COLOR_A1[val];
              if (c && c[0] === r && c[1] === g && c[2] === b) {{ pVal = val; break; }}
            }}
          }}
          break;
        }}
      }}
    }}
    vec.push(pVal);
  }}
  return vec;
}}

function drawExplanationCard() {{
  let edge = clickedEdge || hoveredEdge;
  if (!edge) {{
    fill(45, 45, 50, 200);
    stroke(80, 80, 85);
    strokeWeight(1.5);
    rect(1000, 180, 450, 600, 15);
    noStroke();
    fill(255);
    textSize(18);
    textStyle(BOLD);
    textAlign(CENTER, CENTER);
    text("Interactive Explorer", 1225, 230);
    textSize(14);
    textStyle(NORMAL);
    fill(200);
    let instructionText = "Hover over or click on any connective line\\nin the bipartite graphs or right columns to trigger\\nthe Kripke semantic polymorphism breakdown!\\n\\nPress 'A' for next, 'Z' for previous.";
    textLeading(20);
    text(instructionText, 1225, 340);
    fill(255, 215, 0);
    textStyle(BOLD);
    textSize(13.5);
    text("Selected Connective " + Math.floor(fun) + " Moody Representation:", 1225, 460);
    textStyle(NORMAL);
    textSize(12.5);
    fill(240);
    text("Symbolic Moody:  " + getMoodyVectorSymbolic(fun), 1225, 495);
    fill(185);
    text("Code connectives: " + getMoodyVectorRaw(fun), 1225, 525);
    textAlign(LEFT, TOP);
    return;
  }}
  
  let x1 = edge[3];
  let y1 = edge[4];
  let x2 = edge[5];
  let y2 = edge[6];
  
  let domainType = 3;
  let domainName = "Domain: A3 (Cube - 3 Worlds)";
  let p = 0, q = 0;
  
  if (x1 < 600) {{
    p = Y_TO_VAL_A3[y1];
    q = Y_TO_VAL_A3[y2];
    
    if (x1 === 200) {{
      domainType = 2;
      domainName = "Domain: A2 (Square - 2 Worlds)";
      p = Y_TO_VAL_A2[y1];
      q = Y_TO_VAL_A2[y2];
    }} else if (x1 === 225) {{
      domainType = 1;
      domainName = "Domain: A1 (Line - 1 World)";
      p = Y_TO_VAL_A1[y1];
      q = Y_TO_VAL_A1[y2];
    }}
  }}
  
  let totalContentHeight = 600;
  let meta = null;
  let rIdx = 0;
  let yCoords = [];
  
  if (x1 >= 600) {{
    let group = findRelationGroup(y1);
    if (group) {{
      rIdx = group.idx;
      meta = RELATION_METADATA[rIdx];
      yCoords = group.y;
      domainType = meta.domain;
      totalContentHeight = 350 + (yCoords.length * 45) + 140; 
    }}
  }} else {{
    totalContentHeight = 500; 
  }}
  
  // 1. Draw Glassmorphic Card Frame (Fixed Height of 600px)
  fill(30, 30, 35, 235);
  if (x1 >= 600) fill(45, 25, 25, 235); 
  stroke(clickedEdge ? (x1 >= 600 ? "#ff4500" : "#00bfff") : (x1 >= 600 ? "#ff6347" : "#888888"));
  strokeWeight(clickedEdge ? 2.5 : 1.5);
  rect(1000, 180, 450, 600, 15);
  
  // 2. Draw Card Header (Fixed, non-scrollable)
  noStroke();
  fill(clickedEdge ? (x1 >= 600 ? "#ff4500" : "#00bfff") : (x1 >= 600 ? "#ff6347" : "#ffffff"));
  textSize(18);
  textStyle(BOLD);
  text(clickedEdge ? (x1 >= 600 ? "Locked Polymorphism Check" : "Locked Relation Analysis") : (x1 >= 600 ? "Active Polymorphism Check" : "Active Relation Analysis"), 1020, 215);
  
  textStyle(NORMAL);
  fill(x1 >= 600 ? color(230, 170, 170) : color(160, 160, 160));
  textSize(12);
  let headerSubtitle = x1 >= 600 ? ("Relation: " + meta.name + " — " + meta.desc) : domainName;
  text(headerSubtitle, 1020, 240);
  
  // Header Divider
  stroke(x1 >= 600 ? color(100, 45, 45) : color(65));
  strokeWeight(1);
  line(1020, 255, 1430, 255);
  noStroke();
  
  // 3. Draw Scrollable Body Content
  push();
  drawingContext.beginPath();
  drawingContext.rect(1000, 260, 450, 510);
  drawingContext.clip();
  translate(0, explanationScrollY);
  
  if (x1 >= 600) {{
    // POLYMORPHISM SCAN BODY
    let v1 = getRelationVector(x1, yCoords, domainType);
    let v2 = getRelationVector(x2, yCoords, domainType);
    let vResult = getResultVector(x1, x2, yCoords, domainType);
    let activeConnectives = function_list[Math.floor(fun)].split(",");
    
    fill(255);
    textSize(13);
    textStyle(BOLD);
    text("Relation Constraint / Definition:", 1020, 275);
    textStyle(NORMAL);
    fill(255, 180, 180);
    text(RELATION_DEFS[rIdx], 1020, 292, 410, 40);
    fill(255, 215, 0);
    textStyle(BOLD);
    text("Moody Vector M: " + getMoodyVectorSymbolic(fun), 1020, 345);
    textStyle(NORMAL);
    stroke(100, 45, 45);
    strokeWeight(1);
    line(1020, 360, 1430, 360);
    noStroke();
    let v1Syms = "⟨" + v1.map(val => getModalSymbol(val, domainType)).join(", ") + "⟩";
    let v2Syms = "⟨" + v2.map(val => getModalSymbol(val, domainType)).join(", ") + "⟩";
    let vResSyms = "⟨" + vResult.map(val => getModalSymbol(val, domainType)).join(", ") + "⟩";
    let v1Subsets = "⟨" + v1.map(val => getSubsetString(val, domainType)).join(", ") + "⟩";
    let v2Subsets = "⟨" + v2.map(val => getSubsetString(val, domainType)).join(", ") + "⟩";
    let vResSubsets = "⟨" + vResult.map(val => getSubsetString(val, domainType)).join(", ") + "⟩";
    fill(255);
    text("Vector v₁ ∈ " + meta.name + ":", 1020, 380);
    fill(200);
    text(v1Syms, 1020, 402);
    let v1Width = textWidth(v1Syms);
    drawVectorIndicators(1020 + v1Width + 10, 402 - 5, v1, domainType);
    fill(200);
    text("Subsets: " + v1Subsets, 1020 + v1Width + 18 + v1.length * 18, 402);
    fill(255);
    text("Vector v₂ ∈ " + meta.name + ":", 1020, 425);
    fill(200);
    text(v2Syms, 1020, 447);
    let v2Width = textWidth(v2Syms);
    drawVectorIndicators(1020 + v2Width + 10, 447 - 5, v2, domainType);
    fill(200);
    text("Subsets: " + v2Subsets, 1020 + v2Width + 18 + v2.length * 18, 447);
    fill(255);
    text("Result Vector M(v₁, v₂):", 1020, 470);
    fill(255, 69, 0);
    textStyle(BOLD);
    text(vResSyms, 1020, 492);
    let vResWidth = textWidth(vResSyms);
    drawVectorIndicators(1020 + vResWidth + 10, 492 - 5, vResult, domainType);
    fill(255, 69, 0);
    text("Subsets: " + vResSubsets, 1020 + vResWidth + 18 + vResult.length * 18, 492);
    textStyle(NORMAL);
    stroke(100, 45, 45);
    strokeWeight(1);
    line(1020, 505, 1430, 505);
    noStroke();
    fill(255);
    textStyle(BOLD);
    text("Component-Wise Row Evaluation:", 1020, 525);
    textStyle(NORMAL);
    fill(40, 25, 25, 220);
    stroke(100, 40, 40);
    strokeWeight(1);
    let boxHeight = yCoords.length * 45 + 10;
    rect(1015, 535, 420, boxHeight, 8);
    noStroke();
    let startY = 555;
    for (let k = 0; k < yCoords.length; k++) {{
      let pVal = v1[k];
      let qVal = v2[k];
      let resVal = vResult[k];
      let pSym = getModalSymbol(pVal, domainType);
      let qSym = getModalSymbol(qVal, domainType);
      let resSym = getModalSymbol(resVal, domainType);
      let pSub = getSubsetString(pVal, domainType);
      let qSub = getSubsetString(qVal, domainType);
      let resSub = getSubsetString(resVal, domainType);
      let prof = getModalProfile(pVal, qVal, domainType);
      let profIdx = getProfileIndex(prof);
      let conn = (profIdx >= 0 && profIdx < activeConnectives.length) ? activeConnectives[profIdx].trim() : "unknown";
      drawSmallIndicator(1030, startY + k * 45 + 6, pVal, domainType);
      drawSmallIndicator(1042, startY + k * 45 + 6, qVal, domainType);
      push();
      fill(180);
      textSize(10);
      text("➔", 1052, startY + k * 45);
      pop();
      drawSmallIndicator(1068, startY + k * 45 + 6, resVal, domainType);
      fill(255);
      textSize(11.5);
      text("Row " + (k + 1) + ": M(" + pSym + ", " + qSym + ") = " + resSym + "  (" + pSub + " M " + qSub + " = " + resSub + ")", 1082, startY + k * 45);
      fill(255, 165, 0);
      textSize(10.5);
      text("     World Profile: [" + prof.join(",") + "] ➔ Base f" + profIdx + " (" + conn.toUpperCase() + ")", 1082, startY + k * 45 + 16);
    }}
    let violationTitleY = 535 + boxHeight + 25;
    fill(255);
    textSize(13);
    textStyle(BOLD);
    text("Polymorphism Violation Proof:", 1020, violationTitleY);
    textStyle(NORMAL);
    fill(255, 205, 205);
    textSize(11.5);
    let violationText = "• Select two valid columns: v₁ = " + v1Syms + " and v₂ = " + v2Syms + " ∈ " + meta.name + ".\\n" +
      "• Apply connective M component-wise: M(v₁, v₂) = v_res = " + vResSyms + ".\\n" +
      "• Result check: v_res ∉ " + meta.name + " (not a column in the relation matrix).\\n\\n" +
      "Since M produces a vector outside the relation, it violates preservation: M ∉ Pol(" + meta.name + ").";
    if (rIdx === 21) violationText += "\\n\\nThis component-wise failure is the counterexample refuting Ratsa's functional completeness claim for f21!";
    textLeading(14);
    text(violationText, 1020, violationTitleY + 18, 410, 120);
  }} else {{
    let profile = getModalProfile(p, q, domainType);
    let pIdx = getProfileIndex(profile);
    let connName = "unknown";
    let activeConnectives = function_list[Math.floor(fun)].split(",");
    if (pIdx >= 0 && pIdx < activeConnectives.length) connName = activeConnectives[pIdx].trim();
    let resColor = [edge[0], edge[1], edge[2]];
    let outputVal = 0;
    if (domainType === 3) {{
      for (let val = 0; val <= 7; val++) {{
        let c = RESULT_TO_COLOR_A3[val];
        if (c && c[0] === resColor[0] && c[1] === resColor[1] && c[2] === resColor[2]) {{ outputVal = val; break; }}
      }}
    }} else if (domainType === 2) {{
      for (let val = 0; val <= 3; val++) {{
        let c = RESULT_TO_COLOR_A2[val];
        if (c && c[0] === resColor[0] && c[1] === resColor[1] && c[2] === resColor[2]) {{ outputVal = val; break; }}
      }}
    }} else if (domainType === 1) {{
      for (let val = 0; val <= 1; val++) {{
        let c = RESULT_TO_COLOR_A1[val];
        if (c && c[0] === resColor[0] && c[1] === resColor[1] && c[2] === resColor[2]) {{ outputVal = val; break; }}
      }}
    }}
    let pSym = getModalSymbol(p, domainType);
    let qSym = getModalSymbol(q, domainType);
    let outSym = getModalSymbol(outputVal, domainType);
    textSize(14);
    fill(255);
    text("Input Proposition p:", 1020, 285);
    drawNodeIndicator(1200, 285, p, domainType);
    fill(200);
    text(getSubsetString(p, domainType) + " (" + pSym + ")", 1250, 285);
    fill(255);
    text("Input Proposition q:", 1020, 325);
    drawNodeIndicator(1200, 325, q, domainType);
    fill(200);
    text(getSubsetString(q, domainType) + " (" + qSym + ")", 1250, 325);
    fill(255);
    text("Output Value M(p,q):", 1020, 365);
    drawNodeIndicator(1200, 365, outputVal, domainType);
    fill(255, 215, 0);
    textStyle(BOLD);
    text(getSubsetString(outputVal, domainType) + " (" + outSym + ")", 1250, 365);
    textStyle(NORMAL);
    stroke(65);
    strokeWeight(1);
    line(1020, 395, 1430, 395);
    noStroke();
    fill(255);
    textStyle(BOLD);
    text("S5 Modal Semantics Evaluation:", 1020, 420);
    textStyle(NORMAL);
    fill(200);
    textSize(13);
    text("1. S5 Modal Profile Vector:   [" + profile.join(", ") + "]", 1020, 450);
    textSize(11.5);
    fill(150);
    text("• p ∧ q holds: " + (profile[0] ? "Yes" : "No") + "  |  p ∧ ¬q holds: " + (profile[1] ? "Yes" : "No"), 1040, 480);
    text("• ¬p ∧ q holds: " + (profile[2] ? "Yes" : "No") + "  |  ¬p ∧ ¬q holds: " + (profile[3] ? "Yes" : "No"), 1040, 505);
    textSize(13);
    fill(200);
    text("2. Applied Base Connective:  f" + pIdx + "  ➔  " + connName.toUpperCase(), 1020, 545);
    fill(255, 215, 0);
    textStyle(BOLD);
    text("Moody Vector M: " + getMoodyVectorString(fun, pIdx), 1020, 570);
    textStyle(NORMAL);
    textSize(12);
    fill(180, 220, 255);
    let explanation = "Possible-Worlds Semantic Evaluation:\\n" +
        "• Propositions p and q form S5 modal profile [" + profile.join(", ") + "].\\n" +
        "• Maps to slot " + pIdx + " of the Moody vector: f" + pIdx + " (" + connName.toUpperCase() + ").\\n" +
        "• Component-wise evaluation yields output: " + outSym + " (" + getSubsetString(outputVal, domainType) + ").";
    textLeading(15);
    text(explanation, 1020, 595, 410, 80);
  }}
  pop(); 
  
  let scrollTrackHeight = 490;
  let maxScroll = Math.min(0, 510 - totalContentHeight);
  if (maxScroll < 0) {{
    let scrollFraction = explanationScrollY / maxScroll;
    let scrollThumbHeight = Math.max(30, (510 * 510) / totalContentHeight);
    let scrollThumbY = 270 + scrollFraction * (scrollTrackHeight - scrollThumbHeight);
    fill(255, 255, 255, 12);
    noStroke();
    rect(1435, 270, 6, scrollTrackHeight, 3);
    fill(clickedEdge ? (x1 >= 600 ? "#ff6347" : "#00bfff") : 255, 80);
    rect(1435, scrollThumbY, 6, scrollThumbHeight, 3);
  }}
  textAlign(LEFT, TOP);
}}

function keyPressed() {{
  if (key === 'a' || keyCode === 65) {{
    if (fun < function_list.length - 1) {{
      fun++;
      mySelect.value(fun);
      clickedEdge = null;
      explanationScrollY = 0;
      logicSynth.playConnectiveMelody(function_list[Math.floor(fun)]);
    }}
  }} else if (key === 'z' || keyCode === 90) {{
    if (fun > 0) {{
      fun--;
      mySelect.selected(fun);
      clickedEdge = null;
      explanationScrollY = 0;
      logicSynth.playConnectiveMelody(function_list[Math.floor(fun)]);
    }}
  }}
}}

function mouseWheel(event) {{
  if (mouseX >= 1000 && mouseX <= 1450 && mouseY >= 180 && mouseY <= 780) {{
    let edge = clickedEdge || hoveredEdge;
    if (edge) {{
      let x1 = edge[3];
      let y1 = edge[4];
      
      let totalContentHeight = 600;
      if (x1 >= 600) {{
        let group = findRelationGroup(y1);
        if (group) {{
          let boxHeight = group.y.length * 45 + 10;
          let violationTitleY = 535 + boxHeight + 25;
          totalContentHeight = violationTitleY + 140 - 180 + 30;
        }}
      }} else {{
        totalContentHeight = 680 - 180 + 20;
      }}
      
      explanationScrollY -= event.delta;
      let maxScroll = Math.min(0, 510 - totalContentHeight);
      explanationScrollY = Math.max(maxScroll, Math.min(0, explanationScrollY));
    }}
    return false;
  }}
}}
"""

    # Write to root sketch_refactored.js
    with open(r"c:\Users\User\Desktop\Python\Modal_Functions\sketch_refactored.js", "w", encoding="utf-8") as f:
        f.write(refactored_content)
    print("Successfully generated sketch_refactored.js")

    # Overwrite p5_function_representations/sketch.js so it runs in browser
    with open(r"c:\Users\User\Desktop\Python\Modal_Functions\p5_function_representations\sketch.js", "w", encoding="utf-8") as f:
        f.write(refactored_content)
    print("Successfully deployed refactored sketch to p5_function_representations/sketch.js")

if __name__ == "__main__":
    generate()
