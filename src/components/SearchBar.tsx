// components/SearchBar.tsx

import { TextField } from "@mui/material";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar = ({ value, onChange }: SearchBarProps) => {
  return (
    <TextField
      fullWidth
      label="Search"
      value={value}
      onChange={e => onChange(e.target.value)}
    />
  );
}
export default SearchBar