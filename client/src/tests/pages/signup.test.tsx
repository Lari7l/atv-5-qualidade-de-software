import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import SignUp from "../../app/signup/page";
import { authService } from "../../service/auth/auth";
import { useRouter } from "next/navigation";
import { useAuth } from "../../contexts/AuthContext";
import { AxiosError, AxiosResponse } from "axios";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

jest.mock("../../contexts/AuthContext", () => ({
  useAuth: jest.fn(),
}));

jest.mock("../../service/auth/auth", () => ({
  authService: {
    signUp: jest.fn(),
  },
}));

describe("Página: Cadastro (SignUp) - Integração", () => {
  const mockPush = jest.fn();
  const mockLogin = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue({ push: mockPush });
    (useAuth as jest.Mock).mockReturnValue({ login: mockLogin });
  });

  it("deve falhar se a mensagem de erro de e-mail duplicado for diferente de 'E-mail já cadastrado'", async () => {
    const mockAxiosError = new AxiosError(
      "Erro de validação",
      "ERR_BAD_REQUEST",
      undefined,
      undefined,
      {
        data: { message: "E-mail já está em uso" },
        status: 400,
      } as AxiosResponse
    );

    (authService.signUp as jest.Mock).mockRejectedValue(mockAxiosError);

    const { container } = render(<SignUp />);

    fireEvent.change(screen.getByPlaceholderText("seu@email.com"), {
      target: { value: "teste@teste.com" },
    });
    fireEvent.change(screen.getAllByPlaceholderText("••••••••")[0], {
      target: { value: "SenhaForte123@" },
    });
    fireEvent.change(screen.getAllByPlaceholderText("••••••••")[1], {
      target: { value: "SenhaForte123@" },
    });

    const botaoCriarConta = container.querySelector('button[type="submit"]');
    
    if (!botaoCriarConta) {
      throw new Error("Botão de submissão do formulário não foi encontrado na tela.");
    }

    fireEvent.click(botaoCriarConta);

    await waitFor(() => {
      expect(screen.getByText("E-mail já cadastrado")).toBeInTheDocument();
    });
  });
});