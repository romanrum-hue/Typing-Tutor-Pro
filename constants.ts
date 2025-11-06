
import { KeyLayout } from './types';

const fingerColors = {
  lp: 'bg-pink',
  lr: 'bg-yellow',
  lm: 'bg-green',
  li: 'bg-sky',
  t: 'bg-lavender',
  ri: 'bg-sky',
  rm: 'bg-green',
  rr: 'bg-yellow',
  rp: 'bg-pink',
};

export const enLayout: KeyLayout[][] = [
  [
    { key: '`', shiftKey: '~', finger: 'lp' }, { key: '1', shiftKey: '!', finger: 'lp' }, { key: '2', shiftKey: '@', finger: 'lr' }, { key: '3', shiftKey: '#', finger: 'lm' }, { key: '4', shiftKey: '$', finger: 'li' }, { key: '5', shiftKey: '%', finger: 'li' },
    { key: '6', shiftKey: '^', finger: 'ri' }, { key: '7', shiftKey: '&', finger: 'ri' }, { key: '8', shiftKey: '*', finger: 'rm' }, { key: '9', shiftKey: '(', finger: 'rr' }, { key: '0', shiftKey: ')', finger: 'rp' }, { key: '-', shiftKey: '_', finger: 'rp' }, { key: '=', shiftKey: '+', finger: 'rp' }, { key: 'Backspace', size: 'large', finger: 'rp' }
  ],
  [
    { key: 'Tab', size: 'large', finger: 'lp' }, { key: 'q', finger: 'lp' }, { key: 'w', finger: 'lr' }, { key: 'e', finger: 'lm' }, { key: 'r', finger: 'li' }, { key: 't', finger: 'li' },
    { key: 'y', finger: 'ri' }, { key: 'u', finger: 'ri' }, { key: 'i', finger: 'rm' }, { key: 'o', finger: 'rr' }, { key: 'p', finger: 'rp' }, { key: '[', shiftKey: '{', finger: 'rp' }, { key: ']', shiftKey: '}', finger: 'rp' }, { key: '\\', shiftKey: '|', size: 'medium', finger: 'rp' }
  ],
  [
    { key: 'CapsLock', size: 'xlarge', finger: 'lp' }, { key: 'a', finger: 'lp' }, { key: 's', finger: 'lr' }, { key: 'd', finger: 'lm' }, { key: 'f', finger: 'li' }, { key: 'g', finger: 'li' },
    { key: 'h', finger: 'ri' }, { key: 'j', finger: 'ri' }, { key: 'k', finger: 'rm' }, { key: 'l', finger: 'rr' }, { key: ';', shiftKey: ':', finger: 'rp' }, { key: "'", shiftKey: '"', finger: 'rp' }, { key: 'Enter', size: 'xlarge', finger: 'rp' }
  ],
  [
    { key: 'Shift', size: 'xxlarge', finger: 'lp' }, { key: 'z', finger: 'lp' }, { key: 'x', finger: 'lr' }, { key: 'c', finger: 'lm' }, { key: 'v', finger: 'li' }, { key: 'b', finger: 'li' },
    { key: 'n', finger: 'ri' }, { key: 'm', finger: 'ri' }, { key: ',', shiftKey: '<', finger: 'rm' }, { key: '.', shiftKey: '>', finger: 'rr' }, { key: '/', shiftKey: '?', finger: 'rp' }, { key: 'Shift', size: 'xxlarge', finger: 'rp' }
  ],
  [
    { key: ' ', size: 'xxlarge', finger: 't' }
  ]
];

export const ruLayout: KeyLayout[][] = [
  [
    { key: 'ё', finger: 'lp' }, { key: '1', shiftKey: '!', finger: 'lp' }, { key: '2', shiftKey: '"', finger: 'lr' }, { key: '3', shiftKey: '№', finger: 'lm' }, { key: '4', shiftKey: ';', finger: 'li' }, { key: '5', shiftKey: '%', finger: 'li' },
    { key: '6', shiftKey: ':', finger: 'ri' }, { key: '7', shiftKey: '?', finger: 'ri' }, { key: '8', shiftKey: '*', finger: 'rm' }, { key: '9', shiftKey: '(', finger: 'rr' }, { key: '0', shiftKey: ')', finger: 'rp' }, { key: '-', shiftKey: '_', finger: 'rp' }, { key: '=', shiftKey: '+', finger: 'rp' }, { key: 'Backspace', size: 'large', finger: 'rp' }
  ],
  [
    { key: 'Tab', size: 'large', finger: 'lp' }, { key: 'й', finger: 'lp' }, { key: 'ц', finger: 'lr' }, { key: 'у', finger: 'lm' }, { key: 'к', finger: 'li' }, { key: 'е', finger: 'li' },
    { key: 'н', finger: 'ri' }, { key: 'г', finger: 'ri' }, { key: 'ш', finger: 'rm' }, { key: 'щ', finger: 'rr' }, { key: 'з', finger: 'rp' }, { key: 'х', finger: 'rp' }, { key: 'ъ', finger: 'rp' }, { key: '\\', shiftKey: '/', size: 'medium', finger: 'rp' }
  ],
  [
    { key: 'CapsLock', size: 'xlarge', finger: 'lp' }, { key: 'ф', finger: 'lp' }, { key: 'ы', finger: 'lr' }, { key: 'в', finger: 'lm' }, { key: 'а', finger: 'li' }, { key: 'п', finger: 'li' },
    { key: 'р', finger: 'ri' }, { key: 'о', finger: 'ri' }, { key: 'л', finger: 'rm' }, { key: 'д', finger: 'rr' }, { key: 'ж', finger: 'rp' }, { key: 'э', finger: 'rp' }, { key: 'Enter', size: 'xlarge', finger: 'rp' }
  ],
  [
    { key: 'Shift', size: 'xxlarge', finger: 'lp' }, { key: 'я', finger: 'lp' }, { key: 'ч', finger: 'lr' }, { key: 'с', finger: 'lm' }, { key: 'м', finger: 'li' }, { key: 'и', finger: 'li' },
    { key: 'т', finger: 'ri' }, { key: 'ь', finger: 'ri' }, { key: 'б', finger: 'rm' }, { key: 'ю', finger: 'rr' }, { key: '.', shiftKey: ',', finger: 'rp' }, { key: 'Shift', size: 'xxlarge', finger: 'rp' }
  ],
  [
    { key: ' ', size: 'xxlarge', finger: 't' }
  ]
];

export const FINGER_COLORS: { [key: string]: string } = {
  lp: 'border-pink',
  lr: 'border-yellow',
  lm: 'border-green',
  li: 'border-sky',
  t: 'border-lavender',
  ri: 'border-sky',
  rm: 'border-green',
  rr: 'border-yellow',
  rp: 'border-pink',
};
