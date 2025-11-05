import {PHQ8_ARMT_EN} from "./phq8_armt_en";
import {PHQ8_ARMT_DE} from "./phq8_armt_de";
import {PHQ8_ARMT_DA} from "./phq8_armt_da";
import {PHQ8_ARMT_ES} from "./phq8_armt_es";
import {PHQ8_ARMT_IT} from "./phq8_armt_it";
import {PHQ8_ARMT_NL} from "./phq8_armt_nl";
import {RadarQuestionnaire} from "../../models/questionnaire";

export const PHQ8: RadarQuestionnaire = {
  name: 'phq8',
  translations: {
    en: PHQ8_ARMT_EN,
    de: PHQ8_ARMT_DE,
    da: PHQ8_ARMT_DA,
    es: PHQ8_ARMT_ES,
    it: PHQ8_ARMT_IT,
    nl: PHQ8_ARMT_NL,
  }
}
