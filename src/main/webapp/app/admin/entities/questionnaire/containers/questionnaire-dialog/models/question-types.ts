export enum QuestionTypes {
  RADIO = 'radio',
  CHECKBOX = 'checkbox',
  TEXT = 'text',
  RANGE = 'range',
  SLIDER = 'slider',
  INFO = 'info',
  AUDIO = 'audio',
  TIMED = 'timed',
  RANGE_INFO = 'range-info',
  RADIO_MATRIX = 'radio-matrix',
  DATEPICKER = 'datepicker',
}

export const QUESTION_TYPES = [
  {name: QuestionTypes.AUDIO, label: 'Audio'},
  {name: QuestionTypes.INFO, label: 'Info'},
  {name: QuestionTypes.RADIO_MATRIX, label: 'Radio-Matrix'},
  {name: QuestionTypes.RANGE, label: 'Range'},
  {name: QuestionTypes.RANGE_INFO, label: 'Range Info'},
  {name: QuestionTypes.SLIDER, label: 'Slider'},
  {name: QuestionTypes.TEXT, label: 'Text Input'},
  {name: QuestionTypes.TIMED, label: 'Timed'},
  {name: QuestionTypes.CHECKBOX, label: 'Checkbox'},
  {name: QuestionTypes.RADIO, label: 'Radio'},
  {name: QuestionTypes.DATEPICKER, label: 'Date Input'},
];
