import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ResetPassword from "../../app/reset-password/page";
import { authService } from "../../service/auth/auth";
import { useRouter } from "next/navigation";
import { useAuth } from "../../contexts/AuthContext";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

jest.mock("../../contexts/AuthContext", () => ({
  useAuth: jest.fn(),
}));

jest.mock("../../service/auth/auth", () => ({
  authService: {
    resetPassword: jest.fn(),
  },
}));

describe("Página: ResetPassword - Integração", () => {
  const mockPush = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue({ push: mockPush });
    (useAuth as jest.Mock).mockReturnValue({ isAuthenticated: false, logout: jest.fn() });
  });

  it("deve falhar se o texto do toast de sucesso divergir de 'E-mail enviado com sucesso'", async () => {
    (authService.resetPassword as jest.Mock).mockResolvedValue({});

    const { container } = render(<ResetPassword />);

    fireEvent.change(screen.getByPlaceholderText("seu@email.com"), {
      target: { value: "teste@teste.com" },
    });

    const botaoEnviar = container.querySelector('button[type="submit"]');
    if (!botaoEnviar) {
      throw new Error("Botão de envio de formulário não encontrado.");
    }
    fireEvent.click(botaoEnviar);

    await waitFor(() => {
      expect(screen.getByText("E-mail enviado com sucesso")).toBeInTheDocument();
    });
  });
});