"use client";

import { CSSProperties, useState } from "react";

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
const H = 56;
const CORNER = 18;

/** Horizontal, vertical, horizontal, with rounded corners. */
const routePath = (x0: number, y0: number, xm: number, x1: number, y1: number) => {
    if (y0 === y1) return `M${x0} ${y0}H${x1}`;
    const down = Math.sign(y1 - y0);
    return `M${x0} ${y0}H${xm - CORNER}Q${xm} ${y0} ${xm} ${y0 + CORNER * down}V${y1 - CORNER * down}Q${xm} ${y1} ${xm + CORNER} ${y1}H${x1}`;
};

/** Hovering a part of the system lights up its connections and sends messages along them. */
export const SystemDiagram = ({ nodes, edges }: { nodes: Node[]; edges: Edge[] }) => {
    const [active, setActive] = useState<string | null>(null);
    const columns = [...new Set(nodes.map(n => n.x))].sort((a, b) => a - b).map(x => nodes.filter(n => n.x === x));
    const routes = edges.flatMap(edge => {
        const source = nodes.find(n => n.id === edge.source);
        const target = nodes.find(n => n.id === edge.target);
        if (!source || !target) return [];
        const x0 = source.x + W / 2;
        const x1 = target.x - W / 2;
        return [{ key: `${edge.source}-${edge.target}`, ends: [edge.source, edge.target], x0, y0: source.y, xm: (x0 + x1) / 2, x1, y1: target.y }];
    });

    const isLit = (ends: string[]) => !active || ends.includes(active);
    const nodeIsLit = (id: string) => !active || routes.some(r => r.ends.includes(active) && r.ends.includes(id));

    return (
        <div>
            {/* Phones: stacked layers, because the SVG text would be too small to read */}
            <div className="md:hidden">
                {columns.map((column, i) => (
                    <div key={column[0].x}>
                        {i > 0 && <div className="mx-auto h-10 w-2.5 bg-route" aria-hidden="true" />}
                        <ul className={`grid gap-2.5 ${column.length > 1 ? "rounded-2xl border-[6px] border-route p-3" : ""}`}>
                            {column.map(node => (
                                <li key={node.id} className={`rounded-lg px-3 pt-4 pb-3 text-center leading-tight font-bold ${column.length > 1 ? "bg-fg text-ground" : "bg-route text-ink"}`}>{node.label}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            <svg className="diagram hidden h-auto w-full md:block" viewBox="10 25 780 350" role="img" aria-label={`System diagram: ${columns.map(c => c.map(n => n.label).join(", ")).join("; connected to ")}`}>
                <g fill="none" stroke="var(--route)" strokeWidth="7">
                    {routes.map(r => <path key={r.key} className="dimmable" opacity={isLit(r.ends) ? 1 : 0.2} d={routePath(r.x0, r.y0, r.xm, r.x1, r.y1)} />)}
                </g>
                {routes.map(r => (
                    <circle
                        key={r.key}
                        r="9"
                        className={active && isLit(r.ends) ? "message message-live" : "message"}
                        opacity={isLit(r.ends) ? 1 : 0}
                        fill="var(--fg)"
                        style={{ "--x0": `${r.x0}px`, "--y0": `${r.y0}px`, "--xm": `${r.xm}px`, "--x1": `${r.x1}px`, "--y1": `${r.y1}px` } as CSSProperties}
                    />
                ))}
                {nodes.map(node => {
                    const isHub = columns.find(c => c.includes(node))?.length === 1;
                    const height = isHub ? 110 : H;
                    return (
                        <g key={node.id} className="dimmable" opacity={nodeIsLit(node.id) ? 1 : 0.35} onPointerEnter={() => setActive(node.id)} onPointerLeave={() => setActive(null)} transform={`translate(${node.x}, ${node.y})`}>
                            <rect x={-W / 2} y={-height / 2} width={W} height={height} rx="9" fill={isHub ? "var(--route)" : "var(--fg)"} />
                            <text textAnchor="middle" y="6" fill={isHub ? "#0d1b19" : "var(--ground)"} fontSize="17" fontWeight="700">{node.label}</text>
                        </g>
                    );
                })}
            </svg>
        </div>
    );
};
