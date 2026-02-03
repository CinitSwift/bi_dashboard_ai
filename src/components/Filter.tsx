import React from 'react';

interface FilterProps {
  label: string;
  value: string[] | string | null;
  options: string[];
  onChange: (value: string[] | string | null) => void;
  disabled?: boolean;
  multiple?: boolean;
  labelMap?: Record<string, string>;
  id?: string;
  defaultOptionLabel?: string;
}

const Filter: React.FC<FilterProps> = ({
  label,
  value,
  options,
  onChange,
  disabled = false,
  multiple = false,
  labelMap,
  id,
  defaultOptionLabel
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (multiple) {
      const selectedValues = Array.from(e.target.selectedOptions, option => option.value);
      onChange(selectedValues);
    } else {
      const selectedValue = e.target.value || null;
      onChange(selectedValue);
    }
  };

  const selectValue = multiple 
    ? (Array.isArray(value) ? value : [])
    : (value === null ? '' : value as string);

  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label fw-bold">
        {label}
      </label>
      <select
        id={id}
        multiple={multiple}
        className="form-select"
        value={selectValue}
        disabled={disabled}
        onChange={handleChange}
      >
        {!multiple && defaultOptionLabel && (
          <option value="">{defaultOptionLabel}</option>
        )}
        {options.map(opt => (
          <option key={opt} value={opt}>
            {labelMap ? labelMap[opt] : opt}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Filter;
