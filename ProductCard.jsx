import { useRef, useState } from 'react';
import Input from '../common/Input.jsx';
import SearchInput from '../common/SearchInput.jsx';
import Button from '../common/Button.jsx';
import CustomInput from './CustomInput.jsx';

// Демонстрация компонентов ввода: Controlled / Uncontrolled, forwardRef, useImperativeHandle
export default function InputDemos() {
  const [name, setName] = useState('Armat');
  const searchRef = useRef(null);
  const customRef = useRef(null);
  const [currentValue, setCurrentValue] = useState('');

  return (
    <div className="grid grid-3">
      <div className="card">
        <h3>Controlled / Uncontrolled</h3>
        <Input label="Controlled (value + onChange)" value={name} onChange={setName} />
        <p className="muted">Состояние в родителе: «{name}»</p>
        <Input label="Uncontrolled (defaultValue)" defaultValue="John" />
      </div>

      <div className="card">
        <h3>forwardRef</h3>
        <SearchInput ref={searchRef} defaultValue="" />
        <Button variant="outline" onClick={() => searchRef.current.focus()}>Focus search</Button>
      </div>

      <div className="card">
        <h3>useImperativeHandle</h3>
        <CustomInput ref={customRef} placeholder="Введите текст" />
        <div className="card-actions">
          <Button variant="outline" onClick={() => customRef.current.focus()}>Focus</Button>
          <Button variant="outline" onClick={() => customRef.current.clear()}>Clear</Button>
          <Button variant="outline" onClick={() => setCurrentValue(customRef.current.getValue())}>Get value</Button>
        </div>
        <p className="muted">Значение: «{currentValue}»</p>
      </div>
    </div>
  );
}
