import { describe, it, expect } from 'vitest';
import { sanitizeInput, formatMessage, isValidMessage } from '../src/utils.js';

describe('sanitizeInput', () => {
  it('recorta espacios al inicio y al final', () => {
    expect(sanitizeInput('  hola  ')).toBe('hola');
  });
  it('retorna string vacío si recibe null', () => {
    expect(sanitizeInput(null)).toBe('');
  });
  it('retorna string vacío si recibe undefined', () => {
    expect(sanitizeInput(undefined)).toBe('');
  });
  it('no modifica un string sin espacios extra', () => {
    expect(sanitizeInput('Zoro')).toBe('Zoro');
  });
});

describe('formatMessage', () => {
  it('crea un objeto con role y text para el usuario', () => {
    expect(formatMessage('user', 'Hola')).toEqual({ role: 'user', text: 'Hola' });
  });
  it('crea un objeto con role "zoro"', () => {
    expect(formatMessage('zoro', 'Baka.')).toEqual({ role: 'zoro', text: 'Baka.' });
  });
});

describe('isValidMessage', () => {
  it('acepta un mensaje de usuario válido', () => {
    expect(isValidMessage({ role: 'user', text: 'Hola Zoro' })).toBe(true);
  });
  it('acepta un mensaje de zoro válido', () => {
    expect(isValidMessage({ role: 'zoro', text: 'Nada me detendrá.' })).toBe(true);
  });
  it('rechaza un role desconocido', () => {
    expect(isValidMessage({ role: 'bot', text: 'Hola' })).toBe(false);
  });
  it('rechaza texto vacío', () => {
    expect(isValidMessage({ role: 'user', text: '' })).toBe(false);
  });
  it('rechaza texto que solo tiene espacios', () => {
    expect(isValidMessage({ role: 'user', text: '   ' })).toBe(false);
  });
  it('rechaza null', () => {
    expect(isValidMessage(null)).toBe(false);
  });
});
