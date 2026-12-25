interface Node {
    id: string;
    label: string;
    x: number;
    y: number;
}

interface Edge {
    source: string;
    target: string;
}

const W = 190;
const H = 60;

export const SystemDiagram = ({ nodes, edges }: { nodes: Node[]; edges: Edge[] }) => {
    const columns = [...new Set(nodes.map(n => n.x))].sort((a, b) => a - b).map(x => nodes.filter(n => n.x === x));
    return (
        <div className="bg-surface-container-low border border-white/10 rounded-xl p-6">
            {/* Phones: stacked layers, because the SVG text would be too small to read */}
            <div className="md:hidden">
                {columns.map((column, i) => (
                    <div key={column[0].x}>
                        {i > 0 && <div className="text-center text-[#F7931A] py-2" aria-hidden="true">↕</div>}
                        <ul className="grid grid-cols-1 gap-2">
                            {column.map(node => (
                                <li key={node.id} className="border border-outline-variant bg-surface-container px-3 py-3 text-center font-mono text-sm text-white">{node.label}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            <svg className="hidden md:block w-full h-auto" viewBox="0 0 800 400" role="img" aria-label={`System diagram: ${columns.map(c => c.map(n => n.label).join(", ")).join("; connected to ")}`}>
                {edges.map(edge => {
                    const source = nodes.find(n => n.id === edge.source);
                    const target = nodes.find(n => n.id === edge.target);
                    if (!source || !target) return null;
                    return <line key={`${edge.source}-${edge.target}`} x1={source.x} y1={source.y} x2={target.x} y2={target.y} stroke="#F7931A" strokeOpacity="0.55" strokeWidth="1.5" />;
                })}
                {nodes.map(node => (
                    <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                        <rect x={-W / 2} y={-H / 2} width={W} height={H} rx="4" fill="#201f1f" stroke="#a38d7b" strokeOpacity="0.6" />
                        <text textAnchor="middle" dominantBaseline="central" fill="#e5e2e1" fontSize="15" className="font-mono">{node.label}</text>
                    </g>
                ))}
            </svg>
        </div>
    );
};
