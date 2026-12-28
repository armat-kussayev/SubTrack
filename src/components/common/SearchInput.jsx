import { forwardRef } from 'react';
import Input from './Input.jsx';

// Поле поиска. forwardRef пробрасывает ref до настоящего DOM-элемента <input>,
// поэтому родитель может вызвать searchRef.current.focus()
const SearchInput = forwardRef(function SearchInput(props, ref) {
  return <Input ref={ref} type="search" placeholder="Поиск..." aria-label="Поиск" {...props} />;
});
export default SearchInput;
