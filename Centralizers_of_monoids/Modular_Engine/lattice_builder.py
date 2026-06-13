import json

def compute_closure(comm_matrix, N):
    print("Computing lattice closure...")
    closure = set(comm_matrix)
    full_mask = (1 << N) - 1
    closure.add(full_mask)

    added = True
    while added:
        added = False
        new_elements = set()
        for x in closure:
            for y in comm_matrix:
                z = x & y
                if z not in closure and z not in new_elements:
                    new_elements.add(z)
                    added = True
        closure.update(new_elements)
    
    clones = sorted(list(closure))
    return clones

def analyze_and_export(clones, N, output_path="lattice.json"):
    print(f"Total clones: {len(clones)}")
    print("Analyzing lattice structure...")
    
    sizes = [bin(c).count('1') for c in clones]
    
    # Bottom and top elements
    bottom_size = min(sizes)
    top_size = max(sizes)
    print(f"Bottom element size: {bottom_size}")
    print(f"Top element size (total unique functions): {top_size}")
    
    # Export to JSON
    # A clone is represented by the list of base function indices it contains.
    print(f"Exporting lattice to {output_path}...")
    
    export_data = {
        "metadata": {
            "num_base_functions": N,
            "total_clones": len(clones),
            "bottom_size": bottom_size,
            "top_size": top_size
        },
        "clones": []
    }
    
    for i, clone_mask in enumerate(clones):
        members = []
        for bit in range(N):
            if (clone_mask & (1 << bit)):
                members.append(bit)
        export_data["clones"].append({
            "id": i,
            "size": len(members),
            "members": members
        })
        
    with open(output_path, 'w') as f:
        json.dump(export_data, f, indent=2)
    print("Export complete.")
    
    # Print distribution
    size_counts = {}
    for s in sizes:
        size_counts[s] = size_counts.get(s, 0) + 1
        
    print("Distribution of clone sizes:")
    for size in sorted(size_counts.keys()):
        print(f"  Size {size}: {size_counts[size]} clones")
