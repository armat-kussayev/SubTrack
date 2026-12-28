import { useState } from 'react';
import Container from '../../components/common/Container.jsx';
import SectionHeader from '../../components/common/SectionHeader.jsx';
import Button from '../../components/common/Button.jsx';
import Checkbox from '../../components/common/Checkbox.jsx';
import { FormProvider } from '../../components/forms/formBuilder/FormProvider.jsx';
import FormBuilder from '../../components/forms/formBuilder/FormBuilder.jsx';
import FormPreview from '../../components/forms/formBuilder/FormPreview.jsx';
import InputDemos from '../../components/forms/InputDemos.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

const MAX_FIELDS = 6;

// State Reducer Pattern: родитель переопределяет одно действие (ADD_FIELD), остальные идут в стандартный reducer
function limitedReducer(state, action, defaultReducer) {
  if (action.type === 'ADD_FIELD' && state.present.fields.length >= MAX_FIELDS) return state;
  return defaultReducer(state, action);
}

// Конструктор анкет: например, анкета отзыва о сервисе. Edit — редактируем структуру, Preview — видим форму глазами пользователя.
export default function FormBuilderPage() {
  useDocumentTitle('Конструктор форм');
  const [mode, setMode] = useState('edit');
  const [isLimited, setIsLimited] = useState(false);

  return (
    <Container>
      <SectionHeader title="Конструктор форм" subtitle="Соберите анкету из полей, проверьте её в режиме Preview и отправьте" />

      <div className="toolbar">
        <Button variant={mode === 'edit' ? 'primary' : 'outline'} onClick={() => setMode('edit')}>Edit</Button>
        <Button variant={mode === 'preview' ? 'primary' : 'outline'} onClick={() => setMode('preview')}>Preview</Button>
        <Checkbox label={`Ограничить число полей (${MAX_FIELDS})`} checked={isLimited} onChange={setIsLimited} />
      </div>

      {/* key заставляет провайдер пересоздаться при смене reducer, чтобы новое правило применилось сразу */}
      <FormProvider key={isLimited ? 'limited' : 'default'} reducer={isLimited ? limitedReducer : undefined}>
        {mode === 'edit' ? (
          <div className="grid grid-2">
            <FormBuilder />
            <FormPreview variant="structure" />
          </div>
        ) : (
          <FormPreview variant="form" />
        )}
      </FormProvider>

      <SectionHeader title="Компоненты ввода" subtitle="Controlled / Uncontrolled, forwardRef и useImperativeHandle" />
      <InputDemos />
    </Container>
  );
}
