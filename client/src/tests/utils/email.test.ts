import { isEmailValid, getEmailValidationMessage } from '../../utils/email';

describe('Utils: email.ts', () => {
  describe('isEmailValid', () => {
    it('deve retornar true para um email válido', () => {
      expect(isEmailValid('teste@teste.com')).toBe(true);
      expect(isEmailValid('usuario.nome@provedor.com.br')).toBe(true);
    });

    it('deve retornar false para e-mails inválidos', () => {
      expect(isEmailValid('teste.com')).toBe(false);
      expect(isEmailValid('teste@')).toBe(false);
      expect(isEmailValid('@teste.com')).toBe(false);
      expect(isEmailValid('')).toBe(false);
    });
  });

  describe('getEmailValidationMessage', () => {
    it('deve retornar mensagem obrigatória se o email for vazio', () => {
      expect(getEmailValidationMessage('')).toBe('Email é obrigatório');
    });

    it('deve retornar "Email inválido" para formatos incorretos', () => {
      expect(getEmailValidationMessage('invalido@')).toBe('Email inválido');
    });

    it('deve retornar uma string vazia se o email for válido', () => {
      expect(getEmailValidationMessage('valido@teste.com')).toBe('');
    });
  });
});