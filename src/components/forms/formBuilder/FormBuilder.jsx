import Button from '../../common/Button.jsx';
import EmptyState from '../../common/EmptyState.jsx';
import FieldEditor from './FieldEditor.jsx';
import { useFormContext } from './FormProvider.jsx';

// Режим Edit: список редакторов полей + добавление + Undo/Redo
export default function FormBuilder() {
  const { fields, addField, undo, redo, canUndo, canRedo } = useFormContext();

  return (
    <section className="form-builder">
      <div className="toolbar">
        <Button onClick={() => addField()}>Добавить поле</Button>
        <Button variant="outline" onClick={undo} disabled={!canUndo}>Undo</Button>
        <Button variant="outline" onClick={redo} disabled={!canRedo}>Redo</Button>
      </div>

      {fields.length === 0 ? (
        <EmptyState message="В форме пока нет полей" description="Нажмите «Добавить поле» или Undo, чтобы вернуть удалённое." />
      ) : (
        fields.map((field) => <FieldEditor key={field.id} field={field} />)
      )}
    </section>
  );
}
