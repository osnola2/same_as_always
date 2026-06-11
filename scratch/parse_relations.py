import re
import json

def parse():
    filepath = r"c:\Users\User\Desktop\Python\Modal_Functions\p5_function_representations\sketch.js"
    with open(filepath, "r") as f:
        content = f.read()

    # Find all line drawings inside conditional blocks with x1 >= 600
    cond_pattern = re.compile(
        r"if\s*\(\s*int\(fun\)\s*==\s*(\d+)\s*\)\s*\{\s*\n\s*stroke\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)\s*\n\s*line\s*\(\s*(\d+)\s*,\s*([\d.]+)\s*,\s*(\d+)\s*,\s*([\d.]+)\s*\)\s*\n\s*\}"
    )
    
    relation_lines = []
    for match in cond_pattern.finditer(content):
        fun_idx, r, g, b, x1, y1, x2, y2 = match.groups()
        x1 = int(x1)
        if x1 >= 600:
            relation_lines.append({
                "fun": int(fun_idx),
                "r": int(r), "g": int(g), "b": int(b),
                "x1": x1, "y1": float(y1),
                "x2": int(x2), "y2": float(y2)
            })
            
    print(f"Found {len(relation_lines)} counter-polymorphism lines.")
    
    # Let's see the unique Y1 coordinates of these lines
    y_coords = sorted(list(set(l["y1"] for l in relation_lines)))
    print("Unique Y1 coordinates:")
    for y in y_coords:
        # Get one example line for this Y coordinate
        examples = [l for l in relation_lines if l["y1"] == y]
        print(f"  y = {y}: {len(examples)} examples (e.g. fun {examples[0]['fun']}, color ({examples[0]['r']},{examples[0]['g']},{examples[0]['b']}))")

if __name__ == "__main__":
    parse()
