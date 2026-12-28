import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { ACTIONS, formReducer, initialState } from '../../components/forms/formBuilder/formReducer.js';
import FormBuilderPage from '../../pages/FormBuilder/FormBuilderPage.jsx';
import { MemoryRouter } from 'react-router-dom';

const fieldCount = (state) => state.present.fields.length;

describe('formReducer (State Reducer Pattern)', () => {
  it('ADD_FIELD добавляет поле с новым id', () => {
    const next = formReducer(initialState, { type: ACTIONS.ADD_FIELD });
    expect(fieldCount(next)).toBe(fieldCount(initialState) + 1);
    expect(next.present.fields.at(-1).id).toBe(initialState.nextId);
  });

  it('REMOVE_FIELD удаляет поле вместе с его значением и ошибкой', () => {
    let state = formReducer(initialState, { type: ACTIONS.UPDATE_VALUE, id: 1, value: 'abc' });
    state = formReducer(state, { type: ACTIONS.SET_ERRORS, errors: { 1: 'ошибка' } });
    state = formReducer(state, { type: ACTIONS.REMOVE_FIELD, id: 1 });

    expect(state.present.fields.some((f) => f.id === 1)).toBe(false);
    expect(state.values[1]).toBeUndefined();
    expect(state.errors[1]).toBeUndefined();
  });

  it('UPDATE_FIELD меняет название, тип и обязательность', () => {
    const state = formReducer(initialState, { type: ACTIONS.UPDATE_FIELD, id: 1, changes: { label: 'Новое', type: 'number', required: false } });
    expect(state.present.fields.find((f) => f.id === 1)).toMatchObject({ label: 'Новое', type: 'number', required: false });
  });

  it('UPDATE_VALUE сохраняет значение, RESET_FORM очищает значения и ошибки', () => {
    let state = formReducer(initialState, { type: ACTIONS.UPDATE_VALUE, id: 2, value: 'a@b.co' });
    expect(state.values[2]).toBe('a@b.co');
    state = formReducer(state, { type: ACTIONS.SET_ERRORS, errors: { 2: 'x' } });
    state = formReducer(state, { type: ACTIONS.RESET_FORM });
    expect(state.values).toEqual({});
    expect(state.errors).toEqual({});
  });

  it('Undo / Redo: add → change → delete → undo → undo → redo', () => {
    let state = formReducer(initialState, { type: ACTIONS.ADD_FIELD });                                   // 5 полей
    state = formReducer(state, { type: ACTIONS.UPDATE_FIELD, id: 5, changes: { label: 'Изменённое' } });   // изменили
    state = formReducer(state, { type: ACTIONS.REMOVE_FIELD, id: 5 });                                    // удалили -> 4 поля
    expect(fieldCount(state)).toBe(4);

    state = formReducer(state, { type: ACTIONS.UNDO });                                                   // вернули удалённое
    expect(state.present.fields.find((f) => f.id === 5).label).toBe('Изменённое');
    state = formReducer(state, { type: ACTIONS.UNDO });                                                   // вернули старое название
    expect(state.present.fields.find((f) => f.id === 5).label).toBe('Поле 5');

    state = formReducer(state, { type: ACTIONS.REDO });                                                   // снова «Изменённое»
    expect(state.present.fields.find((f) => f.id === 5).label).toBe('Изменённое');
  });

  it('новое изменение после Undo очищает future', () => {
    let state = formReducer(initialState, { type: ACTIONS.ADD_FIELD });
    state = formReducer(state, { type: ACTIONS.UNDO });
    expect(state.future).toHaveLength(1);
    state = formReducer(state, { type: ACTIONS.ADD_FIELD });
    expect(state.future).toHaveLength(0);
  });

  it('Undo и Redo без истории ничего не меняют', () => {
    expect(formReducer(initialState, { type: ACTIONS.UNDO })).toBe(initialState);
    expect(formReducer(initialState, { type: ACTIONS.REDO })).toBe(initialState);
  });
});

describe('Конструктор форм (страница)', () => {
  const renderPage = () => render(<MemoryRouter><FormBuilderPage /></MemoryRouter>);

  it('кнопка «Добавить поле» добавляет редактор нового поля', async () => {
    const user = userEvent.setup();
    renderPage();
    const before = screen.getAllByLabelText('Название поля').length;

    await user.click(screen.getByRole('button', { name: 'Добавить поле' }));

    expect(screen.getAllByLabelText('Название поля')).toHaveLength(before + 1);
  });

  it('Undo возвращает удалённое поле, Redo удаляет снова', async () => {
    const user = userEvent.setup();
    renderPage();
    const before = screen.getAllByLabelText('Название поля').length;

    await user.click(screen.getAllByRole('button', { name: 'Удалить' })[0]);
    expect(screen.getAllByLabelText('Название поля')).toHaveLength(before - 1);

    await user.click(screen.getByRole('button', { name: 'Undo' }));
    expect(screen.getAllByLabelText('Название поля')).toHaveLength(before);

    await user.click(screen.getByRole('button', { name: 'Redo' }));
    expect(screen.getAllByLabelText('Название поля')).toHaveLength(before - 1);
  });

  it('изменение названия поля сразу видно в живой структуре формы', async () => {
    const user = userEvent.setup();
    renderPage();
    const firstLabel = screen.getAllByLabelText('Название поля')[0];

    await user.clear(firstLabel);
    await user.type(firstLabel, 'Мой сервис');

    expect(screen.getByText(/"label": "Мой сервис"/)).toBeInTheDocument();
  });

  it('Preview: обязательные поля нельзя оставить пустыми, email и число проверяются', async () => {
    const user = userEvent.setup();
    renderPage();
    await user.click(screen.getByRole('button', { name: 'Preview' }));

    await user.click(screen.getByRole('button', { name: 'Submit' }));
    expect(screen.getAllByText('Это поле обязательно')).toHaveLength(2);

    await user.type(screen.getByLabelText(/Ваш email/), 'не-email');
    await user.type(screen.getByLabelText(/Оценка/), 'abc');
    await user.click(screen.getByRole('button', { name: 'Submit' }));
    expect(screen.getByText('Введите корректный email')).toBeInTheDocument();
    expect(screen.getByText('Введите число')).toBeInTheDocument();
  });

  it('Preview: после успешной отправки показывается объект со всеми значениями', async () => {
    const user = userEvent.setup();
    renderPage();
    await user.click(screen.getByRole('button', { name: 'Preview' }));

    await user.type(screen.getByLabelText(/Название сервиса/), 'Netflix');
    await user.type(screen.getByLabelText(/Ваш email/), 'a@b.co');
    await user.type(screen.getByLabelText(/Оценка/), '5');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(await screen.findByRole('status')).toHaveTextContent('Форма отправлена');
    expect(screen.getByText(/"Название сервиса": "Netflix"/)).toBeInTheDocument();
  });

  it('внешний reducer переопределяет ADD_FIELD: при включённом ограничении поля не добавляются сверх лимита', async () => {
    const user = userEvent.setup();
    renderPage();
    await user.click(screen.getByLabelText(/Ограничить число полей/));

    for (let i = 0; i < 5; i += 1) await user.click(screen.getByRole('button', { name: 'Добавить поле' }));

    expect(screen.getAllByLabelText('Название поля')).toHaveLength(6);
  });
});
