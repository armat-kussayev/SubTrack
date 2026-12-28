import { describe, it, expect } from 'vitest';
import { isNumeric, isValidEmail, validateDynamicForm, validateLogin, validateRegistration } from '../../utils/validators.js';
import { average, filterAndSortProducts, formatPrice, hashPassword } from '../../utils/helpers.js';
import { products } from '../testUtils.jsx';

describe('validators', () => {
  it('isValidEmail', () => {
    expect(isValidEmail('a@b.co')).toBe(true);
    expect(isValidEmail('a@b')).toBe(false);
    expect(isValidEmail('без собаки')).toBe(false);
  });

  it('isNumeric принимает числа (в том числе с запятой) и отклоняет текст', () => {
    expect(isNumeric('42')).toBe(true);
    expect(isNumeric('4,5')).toBe(true);
    expect(isNumeric('abc')).toBe(false);
    expect(isNumeric('')).toBe(false);
  });

  it('validateRegistration находит все ошибки в пустой форме', () => {
    const errors = validateRegistration({ name: '', email: '', password: '', confirmPassword: '', age: '', country: '', gender: '', skills: [] });
    expect(Object.keys(errors).sort()).toEqual(['age', 'country', 'email', 'gender', 'name', 'password', 'skills'].sort());
  });

  it('validateRegistration: корректные данные — ошибок нет', () => {
    const values = { name: 'A', email: 'a@b.co', password: 'secret1', confirmPassword: 'secret1', age: '20', country: 'Казахстан', gender: 'Мужской', skills: ['Видео'] };
    expect(validateRegistration(values)).toEqual({});
  });

  it('validateRegistration: возраст меньше 18 и разные пароли', () => {
    const values = { name: 'A', email: 'a@b.co', password: 'secret1', confirmPassword: 'other', age: '17', country: 'К', gender: 'М', skills: ['Видео'] };
    expect(validateRegistration(values)).toEqual({ age: 'Возраст должен быть не меньше 18', confirmPassword: 'Пароли не совпадают' });
  });

  it('validateLogin', () => {
    expect(validateLogin({ by: 'email', identifier: '', password: '' })).toEqual({ identifier: 'Введите email', password: 'Введите пароль' });
    expect(validateLogin({ by: 'username', identifier: 'armat', password: 'x' })).toEqual({});
  });

  it('validateDynamicForm: обязательность, email и число; необязательное пустое поле не проверяется', () => {
    const fields = [
      { id: 1, type: 'text', required: true },
      { id: 2, type: 'email', required: false },
      { id: 3, type: 'number', required: false },
    ];
    expect(validateDynamicForm(fields, {})).toEqual({ 1: 'Это поле обязательно' });
    expect(validateDynamicForm(fields, { 1: 'ok', 2: 'bad', 3: 'x' })).toEqual({ 2: 'Введите корректный email', 3: 'Введите число' });
    expect(validateDynamicForm(fields, { 1: 'ok', 2: 'a@b.co', 3: '5' })).toEqual({});
  });
});

describe('helpers', () => {
  it('filterAndSortProducts: поиск, категория и сортировка, исходный массив не меняется', () => {
    const copy = [...products];
    expect(filterAndSortProducts(products, { search: 'spo' }).map((p) => p.name)).toEqual(['Spotify']);
    expect(filterAndSortProducts(products, { category: 'Видео' }).map((p) => p.name)).toEqual(['Netflix']);
    expect(filterAndSortProducts(products, { sort: 'price-desc' }).map((p) => p.name)).toEqual(['Notion', 'Netflix', 'Spotify']);
    expect(filterAndSortProducts(products, { sort: 'rating' })[0].name).toBe('Spotify');
    expect(products).toEqual(copy);
  });

  it('average и formatPrice', () => {
    expect(average([2, 4])).toBe(3);
    expect(average([])).toBe(0);
    expect(formatPrice(600)).toBe('600 ₸');
  });

  it('hashPassword: одинаковый пароль — одинаковый хеш, разные — разные, пароль в хеше не виден', () => {
    expect(hashPassword('secret1')).toBe(hashPassword('secret1'));
    expect(hashPassword('secret1')).not.toBe(hashPassword('secret2'));
    expect(hashPassword('secret1')).not.toContain('secret1');
  });
});
