interface HastElement {
  type: 'element';
  tagName: string;
  properties: Record<string, unknown>;
  children: HastNode[];
}

interface HastText {
  type: 'text';
  value: string;
}

interface HastRoot {
  type: 'root';
  children: HastNode[];
}

type HastNode = HastElement | HastText | {type: string; children?: HastNode[]};

function svgEl(paths: HastElement[], className: string): HastElement {
  return {
    type: 'element',
    tagName: 'svg',
    properties: {
      xmlns: 'http://www.w3.org/2000/svg',
      width: '12',
      height: '12',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: '2',
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      className,
      ariaHidden: 'true',
    },
    children: paths,
  };
}

function makeCopyButton(): HastElement {
  const copyIcon = svgEl(
    [
      {
        type: 'element',
        tagName: 'rect',
        properties: {width: '14', height: '14', x: '8', y: '8', rx: '2', ry: '2'},
        children: [],
      },
      {
        type: 'element',
        tagName: 'path',
        properties: {d: 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2'},
        children: [],
      },
    ],
    'w-3 h-3',
  );

  const checkIcon = svgEl(
    [
      {
        type: 'element',
        tagName: 'path',
        properties: {d: 'M20 6 9 17l-5-5'},
        children: [],
      },
    ],
    'w-3 h-3 text-slate-accent',
  );

  return {
    type: 'element',
    tagName: 'button',
    properties: {
      type: 'button',
      dataCopyTarget: 'code',
      ariaLabel: 'Copy code snippet',
      className:
        'inline-flex items-center gap-1.5 text-[11px] text-ink-secondary hover:text-ink-primary transition-colors cursor-pointer',
    },
    children: [
      {
        type: 'element',
        tagName: 'span',
        properties: {dataCopyIdle: '', className: 'inline-flex items-center gap-1.5'},
        children: [
          copyIcon,
          {type: 'element', tagName: 'span', properties: {}, children: [{type: 'text', value: 'Copy'}]},
        ],
      },
      {
        type: 'element',
        tagName: 'span',
        properties: {dataCopyDone: '', className: 'hidden items-center gap-1.5'},
        children: [
          checkIcon,
          {type: 'element', tagName: 'span', properties: {}, children: [{type: 'text', value: 'Copied'}]},
        ],
      },
    ],
  };
}

function transformChildren(parent: {children?: HastNode[]}) {
  if (!parent.children) return;

  for (let i = 0; i < parent.children.length; i += 1) {
    const child = parent.children[i];
    if (child.type !== 'element') continue;
    const el = child as HastElement;

    if (el.tagName === 'pre') {
      const lang =
        (typeof el.properties?.dataLanguage === 'string' && el.properties.dataLanguage) ||
        (typeof el.properties?.['data-language'] === 'string' &&
          (el.properties['data-language'] as string)) ||
        'text';

      const existingClass = Array.isArray(el.properties.className)
        ? el.properties.className.join(' ')
        : typeof el.properties.className === 'string'
          ? el.properties.className
          : '';

      el.properties.className =
        `${existingClass} p-4 sm:p-5 overflow-x-auto text-[13px] leading-[1.65] font-mono`.trim();

      parent.children[i] = {
        type: 'element',
        tagName: 'figure',
        properties: {
          className:
            'my-8 rounded-lg border border-ebony-line/60 bg-surface-deep overflow-hidden',
          dataCodeBlock: '',
        },
        children: [
          {
            type: 'element',
            tagName: 'div',
            properties: {
              className:
                'flex items-center justify-between px-4 py-2 border-b border-ebony-line/45 text-xs text-ink-secondary',
            },
            children: [
              {
                type: 'element',
                tagName: 'span',
                properties: {className: 'font-mono text-[11px] text-slate-accent'},
                children: [{type: 'text', value: lang}],
              },
              makeCopyButton(),
            ],
          },
          el,
        ],
      };
      continue;
    }

    transformChildren(el);
  }
}

export function rehypeCodeBlock() {
  return (tree: HastRoot) => {
    transformChildren(tree);
  };
}
