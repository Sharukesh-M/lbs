"use client";

import * as React from "react";
import { buildPaperSurfaceWgsl } from "@/lib/shaders/paper-wgsl";
import { usePaperEffects } from "@/components/effects/PaperEffectProvider";
import { ShaderFallback } from "@/components/effects/ShaderFallback";
import { cn } from "@/lib/utils";

interface PaperShaderSurfaceProps {
  variant?: "hero" | "card" | "lavender";
  intensity?: number;
  className?: string;
}

interface MinimalGpuBuffer {
  destroy: () => void;
}

interface MinimalGpuDevice {
  createShaderModule: (desc: { code: string }) => unknown;
  createBuffer: (desc: { size: number; usage: number }) => MinimalGpuBuffer;
  createRenderPipeline: (desc: unknown) => {
    getBindGroupLayout: (index: number) => unknown;
  };
  createBindGroup: (desc: unknown) => unknown;
  queue: {
    writeBuffer: (buffer: MinimalGpuBuffer, offset: number, data: BufferSource) => void;
    submit: (cmds: unknown[]) => void;
  };
  createCommandEncoder: () => {
    beginRenderPass: (desc: unknown) => {
      setPipeline: (p: unknown) => void;
      setBindGroup: (idx: number, bg: unknown) => void;
      draw: (count: number) => void;
      end: () => void;
    };
    finish: () => unknown;
  };
  destroy: () => void;
}

interface MinimalGpuContext {
  configure: (desc: {
    device: MinimalGpuDevice;
    format: string;
    alphaMode: "premultiplied" | "opaque";
  }) => void;
  getCurrentTexture: () => { createView: () => unknown };
}

interface MinimalGpuApi {
  requestAdapter: () => Promise<{ requestDevice: () => Promise<MinimalGpuDevice> } | null>;
  getPreferredCanvasFormat: () => string;
}

/**
 * Independently written WebGPU canvas running Apache-2.0 Paper Shaders WGSL
 * with automatic CSS <ShaderFallback />, viewport-visibility pause, and full
 * GPU resource disposal on unmount.
 */
export function PaperShaderSurface({
  variant = "hero",
  intensity = 1,
  className,
}: PaperShaderSurfaceProps) {
  const { isShaderEnabled } = usePaperEffects();
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const pointerRef = React.useRef({ x: 0.5, y: 0.5, hover: 0, targetHover: 0 });
  const visibleRef = React.useRef(true);
  const [gpuReady, setGpuReady] = React.useState(false);

  React.useEffect(() => {
    if (!isShaderEnabled) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    let rafId = 0;
    let device: MinimalGpuDevice | null = null;
    let uniformBuffer: MinimalGpuBuffer | null = null;

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerRef.current.x = Math.min(
        1,
        Math.max(0, (event.clientX - rect.left) / rect.width)
      );
      pointerRef.current.y = Math.min(
        1,
        Math.max(0, (event.clientY - rect.top) / rect.height)
      );
      pointerRef.current.targetHover = 1;
    };

    const handlePointerLeave = () => {
      pointerRef.current.targetHover = 0;
    };

    const parent = canvas.parentElement;
    parent?.addEventListener("pointermove", handlePointerMove, { passive: true });
    parent?.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || !canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(entry.contentRect.width * dpr));
      const h = Math.max(1, Math.floor(entry.contentRect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    });
    resizeObserver.observe(canvas);

    async function initWebGpu() {
      try {
        const gpu = (navigator as Navigator & { gpu?: MinimalGpuApi }).gpu;
        if (!gpu || !canvas) return;

        const adapter = await gpu.requestAdapter();
        if (!adapter || cancelled) return;

        device = await adapter.requestDevice();
        if (cancelled) {
          device.destroy();
          return;
        }

        const context = canvas.getContext("webgpu") as MinimalGpuContext | null;
        if (!context) {
          device.destroy();
          return;
        }

        const format = gpu.getPreferredCanvasFormat();
        context.configure({
          device,
          format,
          alphaMode: "premultiplied",
        });

        const shaderModule = device.createShaderModule({
          code: buildPaperSurfaceWgsl(),
        });

        // 8 floats = 32 bytes (resolution.xy, pointer.xy, time, hover, intensity, pad)
        const UNIFORM_COPY_DST = 0x0040 | 0x0008;
        uniformBuffer = device.createBuffer({
          size: 32,
          usage: UNIFORM_COPY_DST,
        });

        const pipeline = device.createRenderPipeline({
          layout: "auto",
          vertex: { module: shaderModule, entryPoint: "vs" },
          fragment: {
            module: shaderModule,
            entryPoint: "fs",
            targets: [{ format }],
          },
          primitive: { topology: "triangle-list" },
        });

        const bindGroup = device.createBindGroup({
          layout: pipeline.getBindGroupLayout(0),
          entries: [{ binding: 0, resource: { buffer: uniformBuffer } }],
        });

        const uniformData = new Float32Array(8);
        const start = performance.now();
        setGpuReady(true);

        const renderFrame = (now: number) => {
          if (cancelled || !device || !uniformBuffer) return;

          if (visibleRef.current && canvas.width > 0 && canvas.height > 0) {
            const p = pointerRef.current;
            p.hover += (p.targetHover - p.hover) * 0.08;

            uniformData[0] = canvas.width;
            uniformData[1] = canvas.height;
            uniformData[2] = p.x;
            uniformData[3] = p.y;
            uniformData[4] = (now - start) * 0.001;
            uniformData[5] = p.hover;
            uniformData[6] = intensity;
            uniformData[7] = 0;

            device.queue.writeBuffer(uniformBuffer, 0, uniformData);

            const encoder = device.createCommandEncoder();
            const pass = encoder.beginRenderPass({
              colorAttachments: [
                {
                  view: context.getCurrentTexture().createView(),
                  loadOp: "clear",
                  clearValue: { r: 0.96, g: 0.92, b: 0.87, a: 0 },
                  storeOp: "store",
                },
              ],
            });
            pass.setPipeline(pipeline);
            pass.setBindGroup(0, bindGroup);
            pass.draw(3);
            pass.end();
            device.queue.submit([encoder.finish()]);
          }

          rafId = window.requestAnimationFrame(renderFrame);
        };

        rafId = window.requestAnimationFrame(renderFrame);
      } catch {
        if (!cancelled) setGpuReady(false);
      }
    }

    void initWebGpu();

    return () => {
      cancelled = true;
      setGpuReady(false);
      if (rafId) window.cancelAnimationFrame(rafId);
      parent?.removeEventListener("pointermove", handlePointerMove);
      parent?.removeEventListener("pointerleave", handlePointerLeave);
      observer.disconnect();
      resizeObserver.disconnect();
      uniformBuffer?.destroy();
      device?.destroy();
    };
  }, [isShaderEnabled, intensity]);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      {/* Immediate fallback surface; stays visible if WebGPU is unsupported */}
      <ShaderFallback variant={variant} />

      {isShaderEnabled ? (
        <canvas
          ref={canvasRef}
          className={cn(
            "absolute inset-0 h-full w-full transition-opacity duration-500",
            gpuReady ? "opacity-90" : "opacity-0"
          )}
        />
      ) : null}
    </div>
  );
}
