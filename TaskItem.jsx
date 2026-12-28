// Reducer конструктора форм. Все изменения состояния идут только через dispatch(action).
//
// state = {
//   past: [],              // история структуры формы (для Undo)
//   present: { fields },   // текущая структура формы
//   future: [],            // отменённые состояния (для Redo)
//   values: {},            // введённые значения: { [fieldId]: value }
//   errors: {},            // ошибки валидации: { [fieldId]: 'текст' }
//   nextId: 5,             // следующий id поля
// }
export const ACTIONS = {
  ADD_FIELD: 'ADD_FIELD',
  REMOVE_FIELD: 'REMOVE_FIELD',
  UPDATE_FIELD: 'UPDATE_FIELD',
  UPDATE_VALUE: 'UPDATE_VALUE',
  RESET_FORM: 'RESET_FORM',
  SET_ERRORS: 'SET_ERRORS',
  UNDO: 'UNDO',
  REDO: 'REDO',
};

export const FIELD_TYPES = [
  { value: 'text', label: 'Текст' },
  { value: 'email', label: 'Email' },
  { value: 'number', label: 'Число' },
  { value: 'select', label: 'Выбор из списка' },
];

// стартовый пример: анкета отзыва о сервисе
export const initialState = {
  past: [],
  present: {
    fields: [
      { id: 1, label: 'Название сервиса', type: 'text', required: true, options: '' },
      { id: 2, label: 'Ваш email', type: 'email', required: true, options: '' },
      { id: 3, label: 'Оценка от 1 до 5', type: 'number', required: false, options: '' },
      { id: 4, label: 'Категория', type: 'select', required: false, options: 'Видео, Музыка, Работа, Облако, Игры' },
    ],
  },
  future: [],
  values: {},
  errors: {},
  nextId: 5,
};

const HISTORY_LIMIT = 50;

function omitKey(object, key) {
  const copy = { ...object };
  delete copy[key];
  return copy;
}

// любое изменение СТРУКТУРЫ формы записывается в историю (past), а future очищается
function commitFields(state, fields) {
  return {
    ...state,
    past: [...state.past, state.present].slice(-HISTORY_LIMIT),
    present: { ...state.present, fields },
    future: [],
  };
}

export function formReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_FIELD: {
      const id = state.nextId;
      const field = { id, label: `Поле ${id}`, type: 'text', required: false, options: '', ...action.payload };
      return { ...commitFields(state, [...state.present.fields, field]), nextId: id + 1 };
    }
    case ACTIONS.REMOVE_FIELD: {
      const fields = state.present.fields.filter((field) => field.id !== action.id);
      return {
        ...commitFields(state, fields),
        values: omitKey(state.values, action.id),
        errors: omitKey(state.errors, action.id),
      };
    }
    case ACTIONS.UPDATE_FIELD: {
      if (!state.present.fields.some((field) => field.id === action.id)) return state;
      const fields = state.present.fields.map((field) => (field.id === action.id ? { ...field, ...action.changes } : field));
      return commitFields(state, fields);
    }
    case ACTIONS.UPDATE_VALUE:
      // значения полей в историю не попадают: Undo/Redo относится к структуре формы, а не к тому, что ввёл пользователь
      return { ...state, values: { ...state.values, [action.id]: action.value }, errors: omitKey(state.errors, action.id) };
    case ACTIONS.RESET_FORM:
      return { ...state, values: {}, errors: {} };
    case ACTIONS.SET_ERRORS:
      return { ...state, errors: action.errors };
    case ACTIONS.UNDO: {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      return { ...state, past: state.past.slice(0, -1), present: previous, future: [state.present, ...state.future] };
    }
    case ACTIONS.REDO: {
      if (state.future.length === 0) return state;
      const [next, ...rest] = state.future;
      return { ...state, past: [...state.past, state.present], present: next, future: rest };
    }
    default:
      return state;
  }
}
