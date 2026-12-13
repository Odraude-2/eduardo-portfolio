declare module '*/lib/engine/system.js' {
  export function initSystem(): void;
}

declare module '*/lib/engine/motion.js' {}

declare module '*/lib/engine/diagram.js' {
  const dg: { auto(root?: Document | Element): void };
  export default dg;
}

declare module '*/lib/engine/fx.js' {
  const fx: {
    get(el: Element): { setPalette?(palette: Record<string, string>): void } | null | undefined;
  };
  export default fx;
}

declare module '*/lib/engine/ui.js' {
  const ui: {
    grounds(root: Document | Element, fx: unknown, opts?: { skip?: (el: Element) => boolean }): Promise<void>;
  };
  export default ui;
}
