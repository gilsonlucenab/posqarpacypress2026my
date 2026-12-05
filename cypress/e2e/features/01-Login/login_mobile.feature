#language: pt

@mobile-web
Funcionalidade: Experiencia Mobile Web no Saucedemo
    Como um usuário acessando pelo celular
    Eu quero fazer login e navegar no SauceDemo
    Para garantir que o layout responsivo funcione corretamente

    Cenário: Login bem-sucedido e layour em coluna unica no Iphone
        Dado que acesso o SauceDemo em um dispositivo "[412, 732]"
        Quando realizo login movile com o usuario "stanrd_user" e senha "secret_sauce"
        Então devo ser redirecionado para a vitrine de produtos mobile
        E os produtos devem ser exibidos em uma única coluna vertical

        Exemplos:
            | dispositivo |
            | iphone-xr |
            | samsung-s10 |
            | [412, 732]  |