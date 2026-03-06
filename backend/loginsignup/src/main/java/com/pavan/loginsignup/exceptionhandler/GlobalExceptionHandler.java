package com.pavan.loginsignup.exceptionhandler;

import com.pavan.loginsignup.exception.InvalidEmailException;
import com.pavan.loginsignup.exception.InvalidPasswordException;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(InvalidEmailException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public String handleInvalidEmail(InvalidEmailException ex) {
        return ex.getMessage();
    }

    @ExceptionHandler(InvalidPasswordException.class)
    @ResponseStatus(HttpStatus.UNAUTHORIZED)
    public String handleInvalidPassword(InvalidPasswordException ex) {
        return ex.getMessage();
    }

}