import type { Problem } from './types.ts';

type Explanation = { title: string; effect: string };

// Plain-English versions of axe-core's rules. The key is the rule's id.
const explanations: Record<string, Explanation> = {
  'aria-allowed-attr': {
    title: 'Some elements carry hidden instructions that do not fit them',
    effect: 'A screen reader can announce the wrong thing, or nothing at all.',
  },
  'aria-command-name': {
    title: 'Some custom buttons or links have no name',
    effect: 'A screen reader user hears “button” or “link” with no clue what it does.',
  },
  'aria-hidden-focus': {
    title: 'Some controls are hidden from screen readers but still reachable by keyboard',
    effect: 'A screen reader user can land on something that is never announced.',
  },
  'aria-input-field-name': {
    title: 'Some custom form fields have no label',
    effect: 'A blind student cannot tell what to type or choose there.',
  },
  'aria-prohibited-attr': {
    title: 'Some elements have a label where screen readers are not expected to read one',
    effect: 'The information in that label may never reach a screen reader user.',
  },
  'aria-required-attr': {
    title: 'Some custom controls do not report their current state',
    effect: 'A screen reader user may not know if something is checked, open or selected.',
  },
  'aria-required-children': {
    title: 'Some menus or lists are built with missing pieces',
    effect: 'A screen reader can misreport what is inside them or how many items there are.',
  },
  'aria-required-parent': {
    title: 'Some menu or list items sit outside a menu or list',
    effect: 'A screen reader user loses track of where the item belongs.',
  },
  'aria-roles': {
    title: 'Some elements claim to be a kind of control that does not exist',
    effect: 'A screen reader cannot explain what the element is.',
  },
  'aria-toggle-field-name': {
    title: 'Some custom checkboxes or switches have no label',
    effect: 'A blind student cannot tell what they are turning on or off.',
  },
  'aria-valid-attr-value': {
    title: 'Some hidden instructions for screen readers contain mistakes',
    effect: 'A screen reader may ignore them, so the user misses that information.',
  },
  'button-name': {
    title: 'Some buttons have no name',
    effect: 'A screen reader user hears only “button” and has to guess what it does.',
  },
  bypass: {
    title: 'There is no quick way to skip the menu',
    effect: 'Keyboard users may have to step through every menu link to reach the content.',
  },
  'color-contrast': {
    title: 'Some text is too faint against its background',
    effect: 'People with low vision, or anyone in bright sunlight, may not be able to read it.',
  },
  'definition-list': {
    title: 'Some lists of terms are built incorrectly',
    effect: 'A screen reader can read the terms and their descriptions in a confusing way.',
  },
  'document-title': {
    title: 'The page has no title',
    effect: 'A screen reader user cannot tell which page or tab they are on.',
  },
  'frame-title': {
    title: 'Some embedded content, such as a video or chat, has no title',
    effect: 'A screen reader user cannot tell what it is before going inside.',
  },
  'html-has-lang': {
    title: 'The page does not say what language it is in',
    effect: 'A screen reader may read English with the pronunciation of another language.',
  },
  'image-alt': {
    title: 'Some images have no text description',
    effect: 'A blind student’s screen reader cannot say what the image shows.',
  },
  'input-button-name': {
    title: 'Some form buttons have no name',
    effect: 'A screen reader user cannot tell which button sends the form.',
  },
  'input-image-alt': {
    title: 'Some image buttons have no text description',
    effect: 'A screen reader user cannot tell what the button does.',
  },
  label: {
    title: 'Some form fields have no label',
    effect: 'A blind student’s screen reader cannot explain what to type there.',
  },
  'link-in-text-block': {
    title: 'Some links look the same as the text around them',
    effect: 'People who cannot see the color difference may not notice there is a link.',
  },
  'link-name': {
    title: 'Some links have no name',
    effect: 'A screen reader user hears only “link” and cannot tell where it goes.',
  },
  list: {
    title: 'Some lists are built incorrectly',
    effect: 'A screen reader may not say that it is a list or how many items it has.',
  },
  listitem: {
    title: 'Some list items sit outside a list',
    effect: 'A screen reader cannot say “item 2 of 5”, which helps people keep their place.',
  },
  'meta-viewport': {
    title: 'The page stops people from zooming in',
    effect: 'People with low vision may not be able to enlarge the text on a phone.',
  },
  'nested-interactive': {
    title: 'Some buttons or links have another control inside them',
    effect: 'Screen reader and keyboard users may never discover the inner one.',
  },
  'role-img-alt': {
    title: 'Some graphics have no text description',
    effect: 'A blind student’s screen reader cannot say what the graphic shows.',
  },
  'scrollable-region-focusable': {
    title: 'Some scrolling areas cannot be reached by keyboard',
    effect: 'People who do not use a mouse may be unable to see all the content inside.',
  },
  'select-name': {
    title: 'Some drop-down menus have no label',
    effect: 'A blind student cannot tell what they are choosing.',
  },
  'svg-img-alt': {
    title: 'Some icons or drawings have no text description',
    effect: 'A blind student’s screen reader cannot say what the icon means.',
  },
  'video-caption': {
    title: 'Some videos have no captions',
    effect: 'Deaf and hard-of-hearing students miss what is said.',
  },
};

export function hasExplanation(rule: string): boolean {
  return rule in explanations;
}

/** Falls back to axe-core's own wording for rules we have not explained yet. */
export function explain(problem: Pick<Problem, 'rule' | 'help'>): Explanation {
  return (
    explanations[problem.rule] ?? {
      title: problem.help,
      effect: 'The guide linked below explains who this affects.',
    }
  );
}
