package com.demoapp.demo.service;

import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.dao.DataIntegrityViolationException;
import com.demoapp.demo.repository.UserRepository;

@SpringBootTest
public class UserServiceIntegrationTest {

    @Autowired
    private UserService userService;

    @Autowired
    private UserRepository userRepository;

    @BeforeEach
    public void limpaBanco() {
        userRepository.deleteAll();
    }

    @Test
    public void dispararExcecaoAoCadastrarEmailDuplicado() {
        String emailDuplicado = "duplicado@teste.com";

        userService.createUser(emailDuplicado, "SenhaForte123@");

        assertThrows(DataIntegrityViolationException.class, () -> {
            userService.createUser(emailDuplicado, "OutraSenha123!");
        });
    }
}