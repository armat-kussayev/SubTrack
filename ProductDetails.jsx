import { forwardRef, useImperativeHandle, useRef } from 'react';

// useImperativeHandle: вместо того чтобы отдавать родителю весь DOM-элемент, показываем ему только свой маленький API
const CustomInput = forwardRef(function CustomInput(props, ref) {
  const inputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current.focus(),
    clear: () => {
      inputRef.current.value = '';
    },
    getValue: () => inputRef.current.value,
  }), []);

  return <input ref={inputRef} className="search-input" type="text" {...props} />;
});
export default CustomInput;
