package com.demoapp.demo.service;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import com.demoapp.demo.model.User;
import com.demoapp.demo.repository.UserRepository;

public class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private UserService userService;

    @BeforeEach
    public void setup() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void deveRetornarTrueParaEmailValido() {
        assertTrue(userService.isEmailValid("teste@provedor.com"));
    }

    @Test
    public void deveRetornarFalseParaEmailInvalido() {
        assertFalse(userService.isEmailValid("teste.com"));
        assertFalse(userService.isEmailValid(null));
    }

    @Test
    public void deveRetornarTrueParaSenhaForte() {
        assertTrue(userService.isPasswordValid("Senha123!"));
    }

    @Test
    public void deveRetornarFalseParaSenhaFraca() {
        assertFalse(userService.isPasswordValid("123")); // curta demais
        assertFalse(userService.isPasswordValid("senhasemnumero!")); // sem número
    }

    @Test
    public void deveCriarUsuarioComSucesso() {
        User usuarioSimulado = new User();
        usuarioSimulado.setId(1L);
        usuarioSimulado.setEmail("novo@teste.com");
        usuarioSimulado.setPassword("Senha123!");

        when(userRepository.save(any(User.class))).thenReturn(usuarioSimulado);

        User usuarioCriado = userService.createUser("novo@teste.com", "Senha123!");

        assertNotNull(usuarioCriado);
        assertEquals(1L, usuarioCriado.getId());
        assertEquals("novo@teste.com", usuarioCriado.getEmail());
    }
}