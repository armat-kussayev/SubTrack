import { createContext, useCallback, useContext, useMemo, useReducer } from 'react';
import PropTypes from 'prop-types';
import { ACTIONS, formReducer, initialState as defaultInitialState } from './formReducer.js';
import { validateDynamicForm } from '../../../utils/validators.js';

// Provider Pattern: общее состояние формы хранится здесь, а FormBuilder / FieldEditor / DynamicField / FormPreview
// берут его из Context — без передачи через десятки props.
const FormContext = createContext(null);

// State Reducer Pattern: родитель может передать свой reducer и изменить поведение отдельных действий.
// Свой reducer получает (state, action, defaultReducer) и вызывает стандартный для всего остального.
export function FormProvider({ children, reducer: customReducer, initialState = defaultInitialState }) {
  const reducer = useMemo(
    () => (customReducer ? (state, action) => customReducer(state, action, formReducer) : formReducer),
    [customReducer]
  );
  const [state, dispatch] = useReducer(reducer, initialState);

  const addField = useCallback((payload) => dispatch({ type: ACTIONS.ADD_FIELD, payload }), []);
  const removeField = useCallback((id) => dispatch({ type: ACTIONS.REMOVE_FIELD, id }), []);
  const updateField = useCallback((id, changes) => dispatch({ type: ACTIONS.UPDATE_FIELD, id, changes }), []);
  const setValue = useCallback((id, value) => dispatch({ type: ACTIONS.UPDATE_VALUE, id, value }), []);
  const resetForm = useCallback(() => dispatch({ type: ACTIONS.RESET_FORM }), []);
  const setErrors = useCallback((errors) => dispatch({ type: ACTIONS.SET_ERRORS, errors }), []);
  const undo = useCallback(() => dispatch({ type: ACTIONS.UNDO }), []);
  const redo = useCallback(() => dispatch({ type: ACTIONS.REDO }), []);

  const fields = state.present.fields;
  const { values, errors } = state;

  // проверяет значения, кладёт ошибки в состояние и возвращает true, если форма корректна
  const validate = useCallback(() => {
    const found = validateDynamicForm(fields, values);
    dispatch({ type: ACTIONS.SET_ERRORS, errors: found });
    return Object.keys(found).length === 0;
  }, [fields, values]);

  const value = useMemo(
    () => ({
      fields, values, errors,
      addField, removeField, updateField, setValue, resetForm, setErrors, validate,
      undo, redo, canUndo: state.past.length > 0, canRedo: state.future.length > 0,
    }),
    [fields, values, errors, addField, removeField, updateField, setValue, resetForm, setErrors, validate, undo, redo, state.past.length, state.future.length]
  );

  return <FormContext.Provider value={value}>{children}</FormContext.Provider>;
}
FormProvider.propTypes = { children: PropTypes.node.isRequired, reducer: PropTypes.func, initialState: PropTypes.object };

export function useFormContext() {
  const context = useContext(FormContext);
  if (!context) throw new Error('useFormContext нужно вызывать внутри <FormProvider>');
  return context;
}
