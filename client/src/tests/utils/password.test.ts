import { isPasswordValid, getPasswordValidationMessage } from '../../utils/password';

describe('Utils: password.ts', () => {
  describe('isPasswordValid', () => {
    it('deve retornar true para uma senha forte que cumpre todos os requisitos', () => {
      expect(isPasswordValid('SenhaForte123@')).toBe(true);
    });

    it('deve retornar false para senhas fracas que não cumpram com os requisitos', () => {
      expect(isPasswordValid('123')).toBe(false); // muito curta
      expect(isPasswordValid('senhasemcaixalta1!')).toBe(false); // sem maiúscula
      expect(isPasswordValid('SENHASEMCAIXABAIXA1!')).toBe(false); // sem minúscula
      expect(isPasswordValid('SenhaSemNumero!')).toBe(false); // sem número
      expect(isPasswordValid('SenhaSemEspecial123')).toBe(false); // sem caracter especial
    });
  });

  describe('getPasswordValidationMessage', () => {
    it('deve retornar "Senha é obrigatória" se for vazia', () => {
      expect(getPasswordValidationMessage('')).toBe('Senha é obrigatória');
    });

    it('deve listar os requisitos que estão faltando na senha fraca', () => {
      const mensagem = getPasswordValidationMessage('123');
      expect(mensagem).toContain('mínimo de 8 caracteres');
      expect(mensagem).toContain('uma letra maiúscula');
      expect(mensagem).toContain('um caractere especial');
    });

    it('deve retornar string vazia para uma senha correta', () => {
      expect(getPasswordValidationMessage('SenhaValida123@')).toBe('');
    });
  });
});