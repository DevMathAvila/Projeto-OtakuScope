"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Character, Relation } from "@/content/tipos";

const ForceGraph2D = dynamic(() => import("react-force-graph-2d"), {
  ssr: false
});

export function PersonagemGrafo({
  characters,
  relations
}: {
  characters: Character[];
  relations: Relation[];
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const graphRef = useRef<any>(null);
  const imageCacheRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const [graphWidth, setGraphWidth] = useState(900);
  const isCompact = graphWidth < 640;
  const graphHeight = isCompact ? 420 : graphWidth < 1024 ? 530 : 610;

  const graphData = useMemo(
    () => {
      const orbitRadius = Math.max(isCompact ? 260 : 340, characters.length * (isCompact ? 22 : 28));

      return {
        nodes: characters.map((character, index) => {
          const angle = (index / Math.max(characters.length, 1)) * Math.PI * 2;
          const x = Math.cos(angle) * orbitRadius;
          const y = Math.sin(angle) * orbitRadius;

          return {
            id: character.slug,
            name: character.name,
            imageSrc: character.imageSrc,
            x,
            y
          };
        }),
        links: relations.map((relation) => ({
          source: relation.from,
          target: relation.to,
          label: relation.type
        }))
      };
    },
    [characters, isCompact, relations]
  );

  useEffect(() => {
    const graph = graphRef.current;

    if (!graph) {
      return;
    }

    graph.d3Force("charge")?.strength(isCompact ? -380 : -520);
    graph.d3Force("link")?.distance(isCompact ? 185 : 245);
    graph.d3Force("center", null);
    graph.zoomToFit(isCompact ? 320 : 420, isCompact ? 48 : 80);
  }, [graphData, isCompact]);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    const updateWidth = () => {
      setGraphWidth(Math.max(container.clientWidth - 24, 320));
    };

    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="panel h-[460px] overflow-hidden p-2 sm:h-[560px] sm:p-3 lg:h-[640px]">
      <ForceGraph2D
        ref={graphRef}
        cooldownTicks={isCompact ? 80 : 120}
        graphData={graphData}
        enableNodeDrag={false}
        height={graphHeight}
        linkColor={() => "rgba(255,107,0,0.22)"}
        linkDirectionalParticleColor={() => "rgba(255,107,0,0.55)"}
        linkDirectionalParticleSpeed={isCompact ? 0.0035 : 0.0045}
        linkDirectionalParticleWidth={isCompact ? 2 : 2.4}
        linkDirectionalParticles={isCompact ? 1 : 2}
        linkWidth={isCompact ? 1 : 1.3}
        warmupTicks={isCompact ? 10 : 24}
        nodeCanvasObject={(node, ctx, globalScale) => {
          const radius = isCompact ? 13 : 17;
          const label = String(node.name);
          const imageSrc =
            typeof node.imageSrc === "string" ? node.imageSrc : undefined;
          const fontSize = (isCompact ? 10 : 13) / globalScale;
          ctx.font = `${fontSize}px sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "top";

          if (imageSrc) {
            let image = imageCacheRef.current.get(imageSrc);

            if (!image) {
              image = new Image();
              image.src = imageSrc;
              imageCacheRef.current.set(imageSrc, image);
            }

            if (image.complete) {
              ctx.save();
              ctx.beginPath();
              ctx.arc(node.x ?? 0, node.y ?? 0, radius, 0, 2 * Math.PI, false);
              ctx.closePath();
              ctx.clip();
              ctx.drawImage(
                image,
                (node.x ?? 0) - radius,
                (node.y ?? 0) - radius,
                radius * 2,
                radius * 2
              );
              ctx.restore();
            } else {
              ctx.fillStyle = "#ff6b00";
              ctx.beginPath();
              ctx.arc(node.x ?? 0, node.y ?? 0, radius, 0, 2 * Math.PI, false);
              ctx.fill();
            }
          } else {
            ctx.fillStyle = "#ff6b00";
            ctx.beginPath();
            ctx.arc(node.x ?? 0, node.y ?? 0, radius, 0, 2 * Math.PI, false);
            ctx.fill();
          }

          ctx.strokeStyle = "rgba(255, 244, 238, 0.92)";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(node.x ?? 0, node.y ?? 0, radius, 0, 2 * Math.PI, false);
          ctx.stroke();

          ctx.fillStyle = "#2b1000";
          ctx.fillText(label, node.x ?? 0, (node.y ?? 0) + radius + (isCompact ? 8 : 10));
        }}
        nodeLabel="name"
        width={graphWidth}
      />
    </div>
  );
}
