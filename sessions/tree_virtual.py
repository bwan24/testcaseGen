import sys
import graphviz


graph = graphviz.Digraph('ReverseTreeMore', filename='/home/jintao/project/GoT/tree_process/goal_1_15_0.20.gv')

with open('/home/jintao/project/GoT/test_case_generation/results/construct_path.txt', 'r') as f:
    edges = []
    nodes = []
    for line in f.readlines():
        line = eval(line.strip())
        edges.append(line)
        nodes.extend(line)
        
nodes = list(set(nodes))
for node in nodes:
    graph.node(str(node))

for edge in edges:
    graph.edge(str(edge[0]), str(edge[2]))
    graph.edge(str(edge[1]), str(edge[2]))

graph.view()
