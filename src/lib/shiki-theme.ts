import type {ShikiConfig} from 'astro';

/**
 * Muted ebony-slate Shiki theme tuned for #18171c code surfaces.
 * Keeps syntax legible without harsh saturation or neon contrast.
 */
export const ebonySlateTheme: NonNullable<ShikiConfig['theme']> = {
  name: 'ebony-slate',
  type: 'dark',
  colors: {
    'editor.background': '#18171c',
    'editor.foreground': '#d5d6db',
  },
  tokenColors: [
    {
      scope: ['comment', 'punctuation.definition.comment'],
      settings: {foreground: '#5a5c6b', fontStyle: 'italic'},
    },
    {
      scope: [
        'keyword',
        'storage.type',
        'storage.modifier',
        'keyword.control',
        'keyword.operator.new',
      ],
      settings: {foreground: '#9ea3b5'},
    },
    {
      scope: ['entity.name.type', 'entity.name.class', 'support.type', 'support.class'],
      settings: {foreground: '#c4c7d1'},
    },
    {
      scope: ['entity.name.function', 'support.function', 'meta.function-call'],
      settings: {foreground: '#d5d6db'},
    },
    {
      scope: ['string', 'string.quoted', 'string.template'],
      settings: {foreground: '#a2a7b8'},
    },
    {
      scope: ['constant.numeric', 'constant.language', 'constant.character'],
      settings: {foreground: '#b3b6c4'},
    },
    {
      scope: ['variable', 'variable.parameter', 'variable.other'],
      settings: {foreground: '#d5d6db'},
    },
    {
      scope: ['variable.other.property', 'meta.property-name', 'entity.other.attribute-name'],
      settings: {foreground: '#b0b3c0'},
    },
    {
      scope: ['punctuation', 'keyword.operator', 'meta.brace'],
      settings: {foreground: '#707587'},
    },
    {
      scope: ['entity.name.tag', 'markup.heading'],
      settings: {foreground: '#c4c7d1'},
    },
  ],
};
