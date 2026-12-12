#language: pt

@menu-hamburguer-angelo
Funcionalidade: Menu hambúrguer do site angelofdiasg.tech
  Como visitante do site angelofdiasg.tech
  Quero abrir e fechar o menu em um dispositivo móvel
  Para navegar pelas seções do site

  Cenário: 1 — Menu recolhido no mobile
    Dado que acesso o site angelofdiasg.tech em viewport iphone-xr
    Então o botão de menu hambúrguer está visível
    E os links de navegação móveis não estão visíveis antes de abrir o menu
      | link                 | href          |
      | Projetos             | /#projetos    |
      | Aulas                | /#aulas       |
      | Serviços & Mentorias | /#servicos    |
      | QAfé Campus          | /qafecampus   |

  Cenário: 2 — Abrir o menu e validar os quatro links
    Dado que acesso o site angelofdiasg.tech em viewport iphone-xr
    Então o botão de menu hambúrguer está visível
    Quando abro o menu de navegação
    Então o menu móvel exibe os links principais
      | link                  |
      | Projetos              |
      | Aulas                 |
      | Serviços & Mentorias  |
      | Blog                  |
    Quando fecho o menu de navegação
    Então o menu de navegação móvel fica oculto

  Cenário: 3 — Navegar até Projetos pelo menu mobile
    Dado que acesso o site angelofdiasg.tech em viewport iphone-xr
    Quando abro o menu de navegação
    E clico em "Projetos" no menu de navegação
    Então a URL contém a âncora "#projetos"
    E o menu de navegação móvel fica oculto

  Esquema do Cenário: 4 — Abrir o menu e validar os quatro links em diferentes dimensões
    Dado que acesso o site angelofdiasg.tech no viewport <largura> por <altura>
    Quando abro o menu de navegação
    Então o menu móvel exibe os links principais
      | link                  |
      | Projetos              |
      | Aulas                 |
      | Serviços & Mentorias  |
      | Blog                  |
    Quando fecho o menu de navegação
    Então o menu de navegação móvel fica oculto

    Exemplos:
      | largura | altura |
      | 320     | 568    |
      | 360     | 640    |
      | 390     | 844    |
      | 414     | 896    |
