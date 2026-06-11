import re
import json

def parse():
    filepath = r"c:\Users\User\Desktop\Python\Modal_Functions\p5_function_representations\sketch.js"
    with open(filepath, "r") as f:
        content = f.read()

    # Let's extract all static points:
    # Look for point drawings that are outside the "if" statements
    # We can match stroke (R, G, B), strokeWeight( W ), point (X, Y)
    points = []
    point_pattern = re.compile(
        r"stroke\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)\s*\n\s*strokeWeight\(\s*(\d+)\s*\)\s*\n\s*point\s*\(\s*(\d+)\s*,\s*([\d.]+)\s*\)"
    )
    for match in point_pattern.finditer(content):
        r, g, b, w, x, y = match.groups()
        points.append({
            "r": int(r), "g": int(g), "b": int(b),
            "w": int(w), "x": int(x), "y": float(y)
        })
        
    print(f"Parsed {len(points)} static points.")
    
    # Let's find all conditional lines and points:
    # if (int(fun) == fun_idx ){
    #   stroke (R, G, B)
    #   line/point (X1, Y1, X2, Y2) / (X, Y)
    # }
    lines_by_fun = {}
    
    # Pattern for lines inside "if (int(fun) == ...)"
    line_pattern = re.compile(
        r"if\s*\(\s*int\(fun\)\s*==\s*(\d+)\s*\)\s*\{\s*\n\s*stroke\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)\s*\n\s*(line|point)\s*\(\s*(\d+)\s*,\s*([\d.]+)\s*(?:,\s*(\d+)\s*,\s*([\d.]+)\s*)?\)\s*\n\s*\}"
    )
    
    for match in line_pattern.finditer(content):
        fun_idx, r, g, b, shape, x1, y1, x2, y2 = match.groups()
        fun_idx = int(fun_idx)
        if fun_idx not in lines_by_fun:
            lines_by_fun[fun_idx] = []
        
        entry = {
            "r": int(r), "g": int(g), "b": int(b),
            "shape": shape,
            "x1": int(x1), "y1": float(y1)
        }
        if x2 is not None:
            entry["x2"] = int(x2)
            entry["y2"] = float(y2)
            
        lines_by_fun[fun_idx].append(entry)
        
    print(f"Parsed conditional drawings for {len(lines_by_fun)} functions.")
    
    # Group by types of drawing to see what each function has
    if 0 in lines_by_fun:
        print(f"Function 0 has {len(lines_by_fun[0])} conditional drawings.")
        subgraphs = {}
        for l in lines_by_fun[0]:
            if "x2" in l:
                key = (l["x1"], l["x2"])
            else:
                key = (l["x1"], None)
            subgraphs[key] = subgraphs.get(key, 0) + 1
        print("Drawings in Function 0:")
        for k, v in subgraphs.items():
            print(f"  x1={k[0]}, x2={k[1]}: {v} elements")
            
    with open(r"c:\Users\User\Desktop\Python\Modal_Functions\scratch\parsed_sketch_data.json", "w") as out:
        json.dump({
            "points": points,
            "lines_by_fun": {str(k): v for k, v in lines_by_fun.items()}
        }, out, indent=2)
    print("Saved parsed data to parsed_sketch_data.json")

if __name__ == "__main__":
    parse()
