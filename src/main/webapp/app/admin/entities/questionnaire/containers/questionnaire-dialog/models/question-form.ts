import {FormControl} from "@angular/forms";

export interface QuestionForm {
  field_name: FormControl<string>;
  field_type: FormControl<string>;
  field_label: FormControl<Record<string, any>>;
  section_header: FormControl<Record<string, any>>;
  select_choices_or_calculations?: FormControl<Array<{
    code: string;
    label: Record<string, string>;
  }>>;
  field_annotation?: FormControl<{
    image: string | null;
    timer: { start: number | null; end: number | null };
    unit: string | null;
  } | null>;
  range?: FormControl<{
    min: number | null;
    max: number | null;
    step: number | null;
  }>;
  branching_logic_enabled?: FormControl<boolean>;
  branching_logic?: FormControl<string>;
}
