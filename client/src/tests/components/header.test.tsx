import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Header from "../../components/Header";
import { useAuth } from "../../contexts/AuthContext";
import { useRouter } from "next/navigation";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

jest.mock("../../contexts/AuthContext", () => ({
  useAuth: jest.fn(),
}));

describe("Componente: Header.tsx", () => {
  const mockPush = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue({ push: mockPush });
  });

  it("deve exibir os botões 'Entrar' e 'Criar Conta' quando o usuário estiver deslogado", () => {
    (useAuth as jest.Mock).mockReturnValue({
      isAuthenticated: false,
      logout: jest.fn(),
    });

    render(<Header />);

    expect(screen.getByText("Entrar")).toBeInTheDocument();
    expect(screen.getByText("Criar Conta")).toBeInTheDocument();

    expect(screen.queryByText("Posts Curtidos")).not.toBeInTheDocument();
    expect(screen.queryByText("Sair")).not.toBeInTheDocument();
  });

  it("deve exibir os botões 'Posts Curtidos' e 'Sair' quando o usuário estiver logado", () => {
    (useAuth as jest.Mock).mockReturnValue({
      isAuthenticated: true,
      logout: jest.fn(),
    });

    render(<Header />);

    expect(screen.getByText("Posts Curtidos")).toBeInTheDocument();
    expect(screen.getByText("Sair")).toBeInTheDocument();

    expect(screen.queryByText("Entrar")).not.toBeInTheDocument();
    expect(screen.queryByText("Criar Conta")).not.toBeInTheDocument();
  });

  it("deve redirecionar para a página inicial ao clicar no título 'SQA Social Media'", () => {
    (useAuth as jest.Mock).mockReturnValue({
      isAuthenticated: false,
      logout: jest.fn(),
    });

    render(<Header />);

    const titulo = screen.getByText("SQA Social Media");
    
    fireEvent.click(titulo);

    expect(mockPush).toHaveBeenCalledWith("/");
  });
});