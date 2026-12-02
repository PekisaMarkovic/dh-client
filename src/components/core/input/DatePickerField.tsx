"use client";

import { useCallback, useMemo, useState } from "react";
import { DayPicker } from "react-day-picker";
import { srLatn } from "react-day-picker/locale";
import "react-day-picker/style.css";
import { Controller, ControllerFieldState, ControllerRenderProps, FieldValues, useFormContext } from "react-hook-form";
import DateFieldButton from "@/components/core/input/DateFieldButton";
import ErrorMessage from "@/components/core/typography/ErrorMessage";

type Props = {
  // the value of the form is a day as "2026-11-27"
  name: string;
  label: string;
  isRequired?: boolean;
  // the first and the last day that can be picked ("2026-11-27")
  min: string;
  max: string;
};

// a day is kept without time; a Date at local midnight is only what the calendar works with
const toDate = (day: string) => {
  const [year, month, date] = day.split("-").map(Number);

  return new Date(year, month - 1, date);
};
const toDay = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
// "26.11.2026"
const toText = (date: Date) => `${date.getDate()}.${date.getMonth() + 1}.${date.getFullYear()}`;

type FieldProps = Omit<Props, "min" | "max"> & {
  first: Date;
  last: Date;
  field: ControllerRenderProps<FieldValues, string>;
  fieldState: ControllerFieldState;
};

// the button and the calendar under it, for the value that react-hook-form gives
const DatePickerControl = ({ name, label, isRequired, first, last, field, fieldState }: FieldProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const selected = field.value ? toDate(field.value) : undefined;
  const error = fieldState.error?.message ?? null;
  const { onChange } = field;

  const handleToggle = useCallback(() => setIsOpen((open) => !open), []);
  const handleSelect = useCallback(
    (date?: Date) => {
      if (!date) return;
      onChange(toDay(date));
      setIsOpen(false);
    },
    [onChange],
  );

  return (
    <div className="flex flex-col gap-1">
      <DateFieldButton
        id={name}
        label={label}
        isRequired={isRequired}
        text={selected ? toText(selected) : null}
        hasError={!!error}
        isOpen={isOpen}
        onClick={handleToggle}
      />

      {isOpen && (
        <div className="mt-1 flex justify-center rounded-xl border border-stone-700 bg-brand-dark p-2 [container-type:inline-size]">
          {/* a container: the days take its width (see .rdp-dh in globals.css), so the calendar fits a narrow phone */}
          <DayPicker
            className="rdp-dh"
            mode="single"
            locale={srLatn}
            weekStartsOn={1}
            selected={selected}
            defaultMonth={selected ?? first}
            startMonth={first}
            endMonth={last}
            disabled={[{ before: first }, { after: last }]}
            onSelect={handleSelect}
          />
        </div>
      )}

      <ErrorMessage name={error} />
    </div>
  );
};

/**
 * A field for a day with a calendar in the colors of the site (react-day-picker), instead of the date field
 * of the browser that every phone draws in its own way. A click opens the calendar under the field,
 * only the days from min to max can be picked. Has to be inside a react-hook-form <FormProvider>.
 */
const DatePickerField = ({ name, label, isRequired, min, max }: Props) => {
  const { control } = useFormContext();
  const first = useMemo(() => toDate(min), [min]);
  const last = useMemo(() => toDate(max), [max]);

  const renderField = useCallback(
    ({ field, fieldState }: { field: ControllerRenderProps<FieldValues, string>; fieldState: ControllerFieldState }) => (
      <DatePickerControl name={name} label={label} isRequired={isRequired} first={first} last={last} field={field} fieldState={fieldState} />
    ),
    [name, label, isRequired, first, last],
  );

  return <Controller name={name} control={control} render={renderField} />;
};

export default DatePickerField;
