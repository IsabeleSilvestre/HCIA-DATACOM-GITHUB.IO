//@pt:capitulos
    /* ============================== CAPÍTULO 13 ============================== */
    {
      id: "cap13",
      numero: 13,
      titulo: "Fundamentos e configuração de AAA",
      fonte: "HCIA-Datacom V2.0, curso “AAA Fundamentals and Configuration”",
      introducao: "Por que controlar o acesso por usuário, a arquitetura AAA (autenticação, autorização e contabilização), os protocolos RADIUS, HWTACACS, LDAP e AD, os esquemas AAA dos switches Huawei, o gerenciamento por domínio e a configuração local e com RADIUS.",
      topicos: [
        {
          id: "visao",
          titulo: "Visão geral e arquitetura do AAA",
          blocos: [
            { tipo: "texto", html: "Numa rede há <strong>usuários de acesso</strong> (usam os serviços) e <strong>administradores</strong> (gerenciam os dispositivos). Para a rede ser segura é preciso garantir que os participantes sejam autorizados, que recebam só as permissões necessárias e que paguem pelos serviços. Controlar isso por IP é trabalhoso, porque os IPs mudam; por MAC também é inviável em redes grandes (configuração complexa e exige estar na mesma rede de camada 2). Por isso o controle <strong>baseado em usuário</strong> é o método comum." },
            { tipo: "definicoes", itens: [
              ["Autenticação (Authentication)", "Confirma a identidade de quem acessa a rede e decide se ele é autorizado."],
              ["Autorização (Authorization)", "Concede direitos diferenciados ao usuário e limita os serviços disponíveis."],
              ["Contabilização (Accounting)", "Registra as operações do usuário (tipo de serviço, hora de início, tráfego) para cobrança por tempo ou tráfego e monitoramento."],
              ["Cliente AAA", "Normalmente o dispositivo de rede que autentica os usuários e gerencia o acesso."],
              ["Servidor AAA", "Nome coletivo dos servidores de autenticação, autorização e contabilização; centraliza as informações dos usuários."]
            ]},
            { tipo: "texto", html: "O AAA usa a arquitetura <strong>cliente/servidor</strong>, é escalável e facilita o gerenciamento centralizado. Na prática, o protocolo mais usado é o <strong>RADIUS</strong>." },
            { tipo: "lista", titulo: "Cenários comuns do material", itens: [
              "<strong>Autenticação e autorização locais</strong> de administradores: o dispositivo compara usuário e senha com os configurados localmente.",
              "<strong>Autenticação e autorização por RADIUS</strong> de administradores: o dispositivo envia usuário e senha ao servidor RADIUS.",
              "Além do Telnet, o administrador usa <strong>FTP</strong> e <strong>SSH</strong>, que também têm o acesso controlado pelo AAA."
            ]},
            { tipo: "prova", itens: [
              "As três funções do AAA e o que cada uma faz.",
              "AAA é cliente/servidor; o cliente é o dispositivo de rede."
            ]}
          ]
        },
        {
          id: "protocolos",
          titulo: "Protocolos: RADIUS, HWTACACS, LDAP e AD",
          blocos: [
            { tipo: "tabela", titulo: "Protocolos que implementam o AAA", cabecalho: ["Protocolo", "Características", "Transporte"], linhas: [
              ["RADIUS", "Distribuído; autenticação e autorização <strong>combinadas</strong> (se autentica, já está autorizado); o <strong>mais usado</strong>", "<strong>UDP 1812</strong> (autenticação) e <strong>1813</strong> (contabilização)"],
              ["HWTACACS", "Centralizado; autenticação, autorização e contabilização <strong>independentes</strong>, podem ficar em servidores diferentes", "<strong>TCP 49</strong>"],
              ["LDAP", "Protocolo de acesso a diretório; guarda dados pouco alterados (e-mails, contatos); <strong>não faz contabilização</strong>", "TCP/IP"],
              ["AD", "Servidor LDAP no Windows; guarda usuários do sistema operacional para autenticação e autorização no login; <strong>não faz contabilização</strong>", "—"]
            ]},
            { tipo: "definicoes", itens: [
              ["Cliente RADIUS (dispositivo)", "Suporta o RADIUS padrão e atributos estendidos (inclusive da Huawei), detecção de estado do servidor, retransmissão de Accounting-Request(Stop) guardados em buffer e servidores ativo/reserva com balanceamento."],
              ["Servidor RADIUS", "Mantém três bancos: <strong>Users</strong> (usuário, senha, protocolo, IP), <strong>Clients</strong> (chave compartilhada e IP dos clientes) e <strong>Dictionary</strong> (atributos RADIUS)."],
              ["Chave compartilhada (shared key)", "Texto conhecido pelo cliente e pelo servidor, configurado fora da rede (out-of-band) e nunca transmitido; protege as mensagens de autenticação."]
            ]},
            { tipo: "prova", itens: [
              "RADIUS: UDP 1812/1813, autenticação e autorização juntas. HWTACACS: TCP 49, funções separadas.",
              "LDAP e AD não fazem contabilização."
            ]}
          ]
        },
        {
          id: "esquemas",
          titulo: "Esquemas de autenticação, autorização e contabilização",
          blocos: [
            { tipo: "texto", html: "Nos switches Huawei (o material usa as séries S3700/S5700/S6700), os esquemas de autenticação, autorização e contabilização são configurados <strong>de forma independente</strong>. Switch Huawei atuando como servidor AAA <strong>não faz contabilização</strong>." },
            { tipo: "tabela", titulo: "Métodos de cada esquema", cabecalho: ["Autenticação", "Autorização", "Contabilização"], linhas: [
              ["Local", "Local", "RADIUS"],
              ["De terceiros: RADIUS, HWTACACS, AD, LDAP", "De terceiros: RADIUS, HWTACACS, AD, LDAP", "HWTACACS"],
              ["Sem autenticação (raramente usada; o usuário é totalmente confiável)", "Sem autorização", "Sem contabilização"]
            ]},
            { tipo: "definicoes", itens: [
              ["Autenticação local", "O próprio dispositivo é o servidor e guarda os usuários. Rápida e barata, mas limitada pelo hardware. Típica para <strong>administradores</strong>. Entre terminal e dispositivo não há AAA: os dados viajam nas aplicações (FTP, Telnet, SSH)."],
              ["Autenticação de terceiros (por servidor)", "Os usuários ficam no servidor AAA; o dispositivo repassa o pedido com o protocolo escolhido. Típica para <strong>usuários de acesso</strong>."],
              ["Autorização local", "“Autenticação + nível de privilégio”: o administrador só executa comandos do seu nível."],
              ["Contabilização", "O dispositivo envia <strong>Accounting-Request</strong> ao servidor, que responde com <strong>Accounting-Response</strong>. Só <strong>um método de contabilização</strong> por esquema."]
            ]},
            { tipo: "lista", titulo: "Vários métodos no mesmo esquema", itens: [
              "Os métodos configurados depois são <strong>backup</strong>: o dispositivo usa o primeiro e só passa para o próximo se o anterior <strong>não responder</strong>.",
              "Se o servidor <strong>responder negando</strong> (falha de autenticação ou de autorização), o processo para e os demais métodos <strong>não são tentados</strong>."
            ]},
            { tipo: "prova", itens: [
              "Próximo método só quando o anterior não responde; resposta de recusa encerra o processo.",
              "Autenticação de terceiros também é chamada de autenticação por servidor.",
              "Um só método de contabilização por esquema."
            ]}
          ]
        },
        {
          id: "dominios",
          titulo: "Gerenciamento de usuários por domínio",
          blocos: [
            { tipo: "texto", html: "Cada usuário pertence a um <strong>domínio</strong> e usa a configuração AAA desse domínio. Ao domínio se ligam os <strong>esquemas AAA</strong>, o <strong>template de servidor</strong> (IP, porta e chave do servidor) e <strong>informações de autorização</strong>. Com autenticação/autorização por servidor é preciso template de servidor; com autenticação/autorização local, é preciso usuário local." },
            { tipo: "lista", itens: [
              "O domínio sai do nome de login: o que vem depois do delimitador <strong>@</strong> é o domínio (análise da esquerda para a direita).",
              "Sem domínio no nome, ou com domínio não configurado, o usuário vai para o <strong>domínio padrão global</strong> do seu tipo: <strong>default_admin</strong> para administradores (FTP, SSH, Telnet, console, HTTP) e <strong>default</strong> para usuários comuns.",
              "Com autorização local, as informações vêm do domínio. Com autorização por servidor, vêm do servidor e do domínio; <strong>em conflito, vale a do servidor</strong>."
            ]},
            { tipo: "codigo", titulo: "Ver a configuração padrão", codigo:
`<HUAWEI> display aaa configuration
Domain Name Delimiter                 : @
Domainname parse direction            : Left to right
Domainname location                   : After-delimiter
Administrator user default domain     : default_admin
Normal user default domain            : default` },
            { tipo: "alerta", html: "Possível contradição no material: a saída de <code>display aaa configuration</code> mostra <strong>default</strong> como domínio padrão de usuários comuns, mas a resposta do quiz diz que um novo usuário comum com autenticação local, sem domínio, fica no <strong>default_admin</strong>. A resposta faz sentido para usuários de login (administradores). Na prova, siga o enunciado: se a pergunta for o quiz do material, a resposta esperada é default_admin." },
            { tipo: "prova", itens: [
              "Domínio padrão de administradores: default_admin; de usuários comuns: default.",
              "Autorização do servidor tem prioridade sobre a do domínio quando há conflito."
            ]}
          ]
        },
        {
          id: "configuracao",
          titulo: "Configuração: autenticação local e por RADIUS",
          blocos: [
            { tipo: "codigo", titulo: "Administrador local", codigo:
`[HUAWEI] aaa
[HUAWEI-aaa] local-user user-name password irreversible-cipher ir-password
[HUAWEI-aaa] local-user user-name service-type { none | { http | ftp | ssh | telnet | terminal }* }
[HUAWEI-aaa] local-user user-name privilege level level` },
            { tipo: "lista", itens: [
              "Se o nome tiver <strong>@</strong>, o que vem antes é o usuário e o que vem depois é o domínio.",
              "<code>irreversible-cipher</code>: a senha é cifrada de forma irreversível.",
              "Tipos de acesso: <code>ftp</code>, <code>terminal</code> (console), <code>telnet</code>, <code>ssh</code>, <code>http</code> ou <code>none</code>.",
              "Nível de privilégio de <strong>0 a 3</strong>; maior = mais privilégio."
            ]},
            { tipo: "codigo", titulo: "Exemplo do material: usuário local para Telnet", codigo:
`[SW1] aaa
[SW1-aaa] local-user huawei password irreversible-cipher Huawei@123
[SW1-aaa] local-user huawei service-type telnet
[SW1-aaa] local-user huawei privilege level 3
[SW1] display local-user username huawei` },
            { tipo: "codigo", titulo: "Esquemas, template RADIUS e domínio", codigo:
`[HUAWEI-aaa] authentication-scheme authentication-scheme-name
[HUAWEI-aaa-authentication-scheme-name] authentication-mode { hwtacacs | { local | local-case } | radius | ldap | ad | haca } * [ none ]
[HUAWEI-aaa] accounting-scheme accounting-scheme-name
[HUAWEI-aaa-accounting-scheme-name] accounting-mode { hwtacacs | none | radius | haca }
[HUAWEI] radius-server template template-name
[HUAWEI-radius-template-name] radius-server authentication ip-address port
[HUAWEI-radius-template-name] radius-server accounting ip-address port
[HUAWEI-radius-template-name] radius-server shared-key cipher key-string
[HUAWEI-aaa] domain domain-name
[HUAWEI-aaa-domain-name] authentication-scheme authentication-scheme-name
[HUAWEI-aaa-domain-name] accounting-scheme accounting-scheme-name
[HUAWEI-aaa-domain-name] radius-server template-name` },
            { tipo: "codigo", titulo: "Exemplo do material: RADIUS no domínio huawei.com", codigo:
`[SW1] radius-server template 1
[SW1-radius-1] radius-server authentication 192.168.1.1 1812
[SW1-radius-1] radius-server accounting 192.168.1.1 1813
[SW1-radius-1] radius-server shared-key cipher Huawei@123
[SW1-radius-1] quit
[SW1] aaa
[SW1-aaa] authentication-scheme auth1
[SW1-aaa-authen-auth1] authentication-mode radius
[SW1-aaa-authen-auth1] quit
[SW1-aaa] accounting-scheme acc1
[SW1-aaa-accounting-acc1] accounting-mode radius
[SW1-aaa-accounting-acc1] quit
[SW1-aaa] domain huawei.com
[SW1-aaa-domain-huawei.com] authentication-scheme auth1
[SW1-aaa-domain-huawei.com] accounting-scheme acc1
[SW1-aaa-domain-huawei.com] radius-server 1
[SW1] display radius-server configuration template 1
[SW1] display domain name huawei.com` },
            { tipo: "lista", itens: [
              "<code>local</code> não diferencia maiúsculas no nome do usuário; <code>local-case</code> diferencia.",
              "Recomenda-se trocar a chave compartilhada periodicamente.",
              "No servidor RADIUS é preciso cadastrar o dispositivo, o usuário e o nível 3 (fora do escopo do exemplo)."
            ]},
            { tipo: "prova", itens: [
              "Ordem: template RADIUS → esquemas → aplicar esquemas e template no domínio.",
              "Comandos de verificação: display local-user, display radius-server configuration template, display domain name."
            ]}
          ]
        }
      ]
    },
//@en:capitulos
    /* ============================== CHAPTER 13 ============================== */
    {
      id: "cap13",
      numero: 13,
      titulo: "AAA fundamentals and configuration",
      fonte: "HCIA-Datacom V2.0, course “AAA Fundamentals and Configuration”",
      introducao: "Why access is controlled per user, the AAA architecture (authentication, authorization and accounting), the RADIUS, HWTACACS, LDAP and AD protocols, AAA schemes on Huawei switches, domain-based management and local and RADIUS configuration.",
      topicos: [
        {
          id: "visao",
          titulo: "AAA overview and architecture",
          blocos: [
            { tipo: "texto", html: "A network has <strong>access users</strong> (who use the services) and <strong>administrators</strong> (who manage the devices). For the network to be secure, participants must be authorized, get only the permissions they need and pay for the services. Controlling this by IP is hard work, because IPs change; by MAC it is also infeasible on large networks (complex configuration and devices must be on the same Layer 2 network). That is why <strong>user-based</strong> control is the common method." },
            { tipo: "definicoes", itens: [
              ["Authentication", "Confirms the identity of whoever accesses the network and decides whether they are authorized."],
              ["Authorization", "Grants differentiated rights to the user and limits the available services."],
              ["Accounting", "Records the user's operations (service type, start time, traffic) for time- or traffic-based charging and monitoring."],
              ["AAA client", "Usually the network device that authenticates users and manages access."],
              ["AAA server", "Collective name for the authentication, authorization and accounting servers; centralizes user information."]
            ]},
            { tipo: "texto", html: "AAA uses a <strong>client/server</strong> architecture, scales well and makes centralized management easy. In practice, the most used protocol is <strong>RADIUS</strong>." },
            { tipo: "lista", titulo: "Common scenarios in the material", itens: [
              "<strong>Local authentication and authorization</strong> of administrators: the device compares the user name and password with the ones configured locally.",
              "<strong>RADIUS authentication and authorization</strong> of administrators: the device sends the user name and password to the RADIUS server.",
              "Besides Telnet, administrators use <strong>FTP</strong> and <strong>SSH</strong>, whose access is also controlled through AAA."
            ]},
            { tipo: "prova", itens: [
              "The three AAA functions and what each one does.",
              "AAA is client/server; the client is the network device."
            ]}
          ]
        },
        {
          id: "protocolos",
          titulo: "Protocols: RADIUS, HWTACACS, LDAP and AD",
          blocos: [
            { tipo: "tabela", titulo: "Protocols that implement AAA", cabecalho: ["Protocol", "Characteristics", "Transport"], linhas: [
              ["RADIUS", "Distributed; authentication and authorization are <strong>combined</strong> (if authentication succeeds, authorization does too); the <strong>most used</strong>", "<strong>UDP 1812</strong> (authentication) and <strong>1813</strong> (accounting)"],
              ["HWTACACS", "Centralized; authentication, authorization and accounting are <strong>independent</strong> and can run on different servers", "<strong>TCP 49</strong>"],
              ["LDAP", "Directory access protocol; stores rarely changed data (e-mail addresses, contacts); <strong>no accounting</strong>", "TCP/IP"],
              ["AD", "LDAP server on Windows; stores operating system users for authentication and authorization at login; <strong>no accounting</strong>", "—"]
            ]},
            { tipo: "definicoes", itens: [
              ["RADIUS client (device)", "Supports standard RADIUS and extended attributes (including Huawei's), server status detection, retransmission of buffered Accounting-Request(Stop) packets and active/standby servers with load balancing."],
              ["RADIUS server", "Keeps three databases: <strong>Users</strong> (user name, password, protocol, IP), <strong>Clients</strong> (shared key and IP of the clients) and <strong>Dictionary</strong> (RADIUS attributes)."],
              ["Shared key", "A string known to client and server, configured out of band and never transmitted; it protects the authentication messages."]
            ]},
            { tipo: "prova", itens: [
              "RADIUS: UDP 1812/1813, authentication and authorization together. HWTACACS: TCP 49, separate functions.",
              "LDAP and AD do not do accounting."
            ]}
          ]
        },
        {
          id: "esquemas",
          titulo: "Authentication, authorization and accounting schemes",
          blocos: [
            { tipo: "texto", html: "On Huawei switches (the material uses the S3700/S5700/S6700 series), authentication, authorization and accounting schemes are configured <strong>independently</strong>. A Huawei switch acting as an AAA server <strong>does not do accounting</strong>." },
            { tipo: "tabela", titulo: "Methods of each scheme", cabecalho: ["Authentication", "Authorization", "Accounting"], linhas: [
              ["Local", "Local", "RADIUS"],
              ["Third-party: RADIUS, HWTACACS, AD, LDAP", "Third-party: RADIUS, HWTACACS, AD, LDAP", "HWTACACS"],
              ["Non-authentication (rarely used; the user is fully trusted)", "Non-authorization", "Non-accounting"]
            ]},
            { tipo: "definicoes", itens: [
              ["Local authentication", "The device itself is the server and stores the users. Fast and cheap, but limited by the hardware. Typical for <strong>administrators</strong>. There is no AAA between terminal and device: the data travels inside the applications (FTP, Telnet, SSH)."],
              ["Third-party (server) authentication", "Users are stored on the AAA server; the device forwards the request with the chosen protocol. Typical for <strong>access users</strong>."],
              ["Local authorization", "“Authentication + privilege level”: the administrator can only run commands at their level."],
              ["Accounting", "The device sends <strong>Accounting-Request</strong> to the server, which answers with <strong>Accounting-Response</strong>. Only <strong>one accounting method</strong> per scheme."]
            ]},
            { tipo: "lista", titulo: "Several methods in the same scheme", itens: [
              "Methods configured later are <strong>backups</strong>: the device uses the first and only moves to the next if the previous one <strong>does not respond</strong>.",
              "If the server <strong>responds with a rejection</strong> (authentication or authorization failure), the process stops and the other methods are <strong>not tried</strong>."
            ]},
            { tipo: "prova", itens: [
              "Next method only when the previous one does not respond; a rejection ends the process.",
              "Third-party authentication is also called server authentication.",
              "Only one accounting method per scheme."
            ]}
          ]
        },
        {
          id: "dominios",
          titulo: "Domain-based user management",
          blocos: [
            { tipo: "texto", html: "Each user belongs to a <strong>domain</strong> and uses that domain's AAA configuration. Bound to the domain are the <strong>AAA schemes</strong>, the <strong>server template</strong> (server IP, port and key) and <strong>authorization information</strong>. Server authentication/authorization needs a server template; local authentication/authorization needs a local user." },
            { tipo: "lista", itens: [
              "The domain comes from the login name: whatever follows the <strong>@</strong> delimiter is the domain (parsed left to right).",
              "With no domain in the name, or with an unconfigured domain, the user goes to the <strong>global default domain</strong> for its type: <strong>default_admin</strong> for administrators (FTP, SSH, Telnet, console, HTTP) and <strong>default</strong> for normal users.",
              "With local authorization, the information comes from the domain. With server authorization, it comes from the server and the domain; <strong>on conflict, the server's wins</strong>."
            ]},
            { tipo: "codigo", titulo: "View the default configuration", codigo:
`<HUAWEI> display aaa configuration
Domain Name Delimiter                 : @
Domainname parse direction            : Left to right
Domainname location                   : After-delimiter
Administrator user default domain     : default_admin
Normal user default domain            : default` },
            { tipo: "alerta", html: "Possible contradiction in the material: the output of <code>display aaa configuration</code> shows <strong>default</strong> as the default domain for normal users, but the quiz answer says a new normal user with local authentication and no domain belongs to <strong>default_admin</strong>. The answer makes sense for login users (administrators). On the exam, follow the wording: if the question is the material's quiz, the expected answer is default_admin." },
            { tipo: "prova", itens: [
              "Default domain for administrators: default_admin; for normal users: default.",
              "The server's authorization takes priority over the domain's when they conflict."
            ]}
          ]
        },
        {
          id: "configuracao",
          titulo: "Configuration: local and RADIUS authentication",
          blocos: [
            { tipo: "codigo", titulo: "Local administrator", codigo:
`[HUAWEI] aaa
[HUAWEI-aaa] local-user user-name password irreversible-cipher ir-password
[HUAWEI-aaa] local-user user-name service-type { none | { http | ftp | ssh | telnet | terminal }* }
[HUAWEI-aaa] local-user user-name privilege level level` },
            { tipo: "lista", itens: [
              "If the name contains <strong>@</strong>, the part before it is the user name and the part after it is the domain.",
              "<code>irreversible-cipher</code>: the password is encrypted irreversibly.",
              "Access types: <code>ftp</code>, <code>terminal</code> (console), <code>telnet</code>, <code>ssh</code>, <code>http</code> or <code>none</code>.",
              "Privilege level from <strong>0 to 3</strong>; higher = more privilege."
            ]},
            { tipo: "codigo", titulo: "Example from the material: local user for Telnet", codigo:
`[SW1] aaa
[SW1-aaa] local-user huawei password irreversible-cipher Huawei@123
[SW1-aaa] local-user huawei service-type telnet
[SW1-aaa] local-user huawei privilege level 3
[SW1] display local-user username huawei` },
            { tipo: "codigo", titulo: "Schemes, RADIUS template and domain", codigo:
`[HUAWEI-aaa] authentication-scheme authentication-scheme-name
[HUAWEI-aaa-authentication-scheme-name] authentication-mode { hwtacacs | { local | local-case } | radius | ldap | ad | haca } * [ none ]
[HUAWEI-aaa] accounting-scheme accounting-scheme-name
[HUAWEI-aaa-accounting-scheme-name] accounting-mode { hwtacacs | none | radius | haca }
[HUAWEI] radius-server template template-name
[HUAWEI-radius-template-name] radius-server authentication ip-address port
[HUAWEI-radius-template-name] radius-server accounting ip-address port
[HUAWEI-radius-template-name] radius-server shared-key cipher key-string
[HUAWEI-aaa] domain domain-name
[HUAWEI-aaa-domain-name] authentication-scheme authentication-scheme-name
[HUAWEI-aaa-domain-name] accounting-scheme accounting-scheme-name
[HUAWEI-aaa-domain-name] radius-server template-name` },
            { tipo: "codigo", titulo: "Example from the material: RADIUS in the huawei.com domain", codigo:
`[SW1] radius-server template 1
[SW1-radius-1] radius-server authentication 192.168.1.1 1812
[SW1-radius-1] radius-server accounting 192.168.1.1 1813
[SW1-radius-1] radius-server shared-key cipher Huawei@123
[SW1-radius-1] quit
[SW1] aaa
[SW1-aaa] authentication-scheme auth1
[SW1-aaa-authen-auth1] authentication-mode radius
[SW1-aaa-authen-auth1] quit
[SW1-aaa] accounting-scheme acc1
[SW1-aaa-accounting-acc1] accounting-mode radius
[SW1-aaa-accounting-acc1] quit
[SW1-aaa] domain huawei.com
[SW1-aaa-domain-huawei.com] authentication-scheme auth1
[SW1-aaa-domain-huawei.com] accounting-scheme acc1
[SW1-aaa-domain-huawei.com] radius-server 1
[SW1] display radius-server configuration template 1
[SW1] display domain name huawei.com` },
            { tipo: "lista", itens: [
              "<code>local</code> makes local user names case-insensitive; <code>local-case</code> makes them case-sensitive.",
              "Changing the shared key periodically is recommended.",
              "On the RADIUS server you must add the device, the user and level 3 (outside the scope of the example)."
            ]},
            { tipo: "prova", itens: [
              "Order: RADIUS template → schemes → apply schemes and template to the domain.",
              "Verification commands: display local-user, display radius-server configuration template, display domain name."
            ]}
          ]
        }
      ]
    },
//@pt:flashcards
    // Capítulo 13
    { id: "c13-f01", cap: "cap13", topico: "visao", frente: "O que significam as três letras de AAA?", verso: "Authentication (autenticação), Authorization (autorização) e Accounting (contabilização)." },
    { id: "c13-f02", cap: "cap13", topico: "visao", frente: "Por que não controlar o acesso por IP ou por MAC em redes grandes?", verso: "IPs mudam e a configuração fica pesada; por MAC também é complexo e exige que dispositivo e terminal estejam na mesma rede de camada 2. Por isso se usa controle por usuário." },
    { id: "c13-f03", cap: "cap13", topico: "visao", frente: "Qual arquitetura o AAA usa e quem é o cliente?", verso: "Cliente/servidor. O cliente AAA é normalmente o dispositivo de rede que autentica os usuários." },
    { id: "c13-f04", cap: "cap13", topico: "protocolos", frente: "Portas e transporte do RADIUS?", verso: "UDP 1812 para autenticação e 1813 para contabilização." },
    { id: "c13-f05", cap: "cap13", topico: "protocolos", frente: "Porta e transporte do HWTACACS?", verso: "TCP 49." },
    { id: "c13-f06", cap: "cap13", topico: "protocolos", frente: "Principal diferença entre RADIUS e HWTACACS?", verso: "RADIUS combina autenticação e autorização (não dá para separar). HWTACACS faz as três funções de forma independente, até em servidores diferentes." },
    { id: "c13-f07", cap: "cap13", topico: "protocolos", frente: "Quais protocolos de AAA não fazem contabilização?", verso: "LDAP e AD." },
    { id: "c13-f08", cap: "cap13", topico: "protocolos", frente: "Três bancos de dados de um servidor RADIUS?", verso: "Users (dados do usuário), Clients (chave compartilhada e IP dos clientes) e Dictionary (atributos RADIUS)." },
    { id: "c13-f09", cap: "cap13", topico: "protocolos", frente: "Como a chave compartilhada do RADIUS é distribuída?", verso: "Fora da rede (out-of-band): é configurada nos dois lados e nunca transmitida." },
    { id: "c13-f10", cap: "cap13", topico: "esquemas", frente: "Métodos de autenticação, autorização e contabilização suportados?", verso: "Autenticação: sem autenticação, local e por servidor. Autorização: sem autorização, local e por servidor. Contabilização: sem contabilização e por servidor." },
    { id: "c13-f11", cap: "cap13", topico: "esquemas", frente: "Autenticação local: vantagem, limite e uso típico?", verso: "Rápida e barata; capacidade limitada pelo hardware; usada para administradores." },
    { id: "c13-f12", cap: "cap13", topico: "esquemas", frente: "Com vários métodos no esquema, quando o próximo é usado?", verso: "Só quando o anterior não responde. Se o servidor responder negando, o processo para." },
    { id: "c13-f13", cap: "cap13", topico: "esquemas", frente: "Quantos métodos de contabilização um esquema aceita?", verso: "Apenas um por vez." },
    { id: "c13-f14", cap: "cap13", topico: "esquemas", frente: "Switch Huawei como servidor AAA faz contabilização?", verso: "Não. Ele não suporta o serviço de contabilização como servidor." },
    { id: "c13-f15", cap: "cap13", topico: "dominios", frente: "Domínios padrão globais de administradores e de usuários comuns?", verso: "default_admin para administradores; default para usuários comuns." },
    { id: "c13-f16", cap: "cap13", topico: "dominios", frente: "Como o dispositivo descobre o domínio do usuário?", verso: "Pelo nome de login: o que vem depois do delimitador @ é o domínio. Sem domínio válido, usa o domínio padrão global." },
    { id: "c13-f17", cap: "cap13", topico: "dominios", frente: "Autorização do servidor x autorização do domínio em conflito?", verso: "Vale a do servidor; a do domínio tem prioridade menor. Sem conflito, as duas valem juntas." },
    { id: "c13-f18", cap: "cap13", topico: "configuracao", frente: "Três comandos para criar um administrador local de Telnet nível 3?", verso: "local-user huawei password irreversible-cipher Huawei@123; local-user huawei service-type telnet; local-user huawei privilege level 3 (na visão aaa)." },
    { id: "c13-f19", cap: "cap13", topico: "configuracao", frente: "Diferença entre local e local-case no authentication-mode?", verso: "local não diferencia maiúsculas no nome do usuário; local-case diferencia." },
//@en:flashcards
    // Chapter 13
    { id: "c13-f01", cap: "cap13", topico: "visao", frente: "What do the three letters of AAA stand for?", verso: "Authentication, Authorization and Accounting." },
    { id: "c13-f02", cap: "cap13", topico: "visao", frente: "Why not control access by IP or MAC on large networks?", verso: "IPs change and configuration becomes heavy; MAC is also complex and requires device and terminal to be on the same Layer 2 network. That is why user-based control is used." },
    { id: "c13-f03", cap: "cap13", topico: "visao", frente: "What architecture does AAA use, and who is the client?", verso: "Client/server. The AAA client is usually the network device that authenticates users." },
    { id: "c13-f04", cap: "cap13", topico: "protocolos", frente: "RADIUS ports and transport?", verso: "UDP 1812 for authentication and 1813 for accounting." },
    { id: "c13-f05", cap: "cap13", topico: "protocolos", frente: "HWTACACS port and transport?", verso: "TCP 49." },
    { id: "c13-f06", cap: "cap13", topico: "protocolos", frente: "Main difference between RADIUS and HWTACACS?", verso: "RADIUS combines authentication and authorization (they cannot be separated). HWTACACS handles the three functions independently, even on different servers." },
    { id: "c13-f07", cap: "cap13", topico: "protocolos", frente: "Which AAA protocols do not do accounting?", verso: "LDAP and AD." },
    { id: "c13-f08", cap: "cap13", topico: "protocolos", frente: "Three databases of a RADIUS server?", verso: "Users (user data), Clients (shared key and IP of the clients) and Dictionary (RADIUS attributes)." },
    { id: "c13-f09", cap: "cap13", topico: "protocolos", frente: "How is the RADIUS shared key distributed?", verso: "Out of band: it is configured on both sides and never transmitted." },
    { id: "c13-f10", cap: "cap13", topico: "esquemas", frente: "Supported authentication, authorization and accounting modes?", verso: "Authentication: non-authentication, local and server. Authorization: non-authorization, local and server. Accounting: non-accounting and server." },
    { id: "c13-f11", cap: "cap13", topico: "esquemas", frente: "Local authentication: advantage, limit and typical use?", verso: "Fast and cheap; capacity limited by the hardware; used for administrators." },
    { id: "c13-f12", cap: "cap13", topico: "esquemas", frente: "With several methods in a scheme, when is the next one used?", verso: "Only when the previous one does not respond. If the server responds with a rejection, the process stops." },
    { id: "c13-f13", cap: "cap13", topico: "esquemas", frente: "How many accounting methods can a scheme have?", verso: "Only one at a time." },
    { id: "c13-f14", cap: "cap13", topico: "esquemas", frente: "Does a Huawei switch acting as an AAA server do accounting?", verso: "No. It does not support the accounting service as a server." },
    { id: "c13-f15", cap: "cap13", topico: "dominios", frente: "Global default domains for administrators and normal users?", verso: "default_admin for administrators; default for normal users." },
    { id: "c13-f16", cap: "cap13", topico: "dominios", frente: "How does the device find the user's domain?", verso: "From the login name: whatever follows the @ delimiter is the domain. With no valid domain, it uses the global default domain." },
    { id: "c13-f17", cap: "cap13", topico: "dominios", frente: "Server authorization vs. domain authorization in conflict?", verso: "The server's wins; the domain's has lower priority. With no conflict, both apply together." },
    { id: "c13-f18", cap: "cap13", topico: "configuracao", frente: "Three commands to create a level-3 local Telnet administrator?", verso: "local-user huawei password irreversible-cipher Huawei@123; local-user huawei service-type telnet; local-user huawei privilege level 3 (in the aaa view)." },
    { id: "c13-f19", cap: "cap13", topico: "configuracao", frente: "Difference between local and local-case in authentication-mode?", verso: "local makes user names case-insensitive; local-case makes them case-sensitive." },
//@pt:questoes
    // Capítulo 13
    { id: "c13-q01", cap: "cap13", topico: "esquemas", tipo: "multipla", fonte: "Quiz do material (adaptada)",
      enunciado: "Segundo o material, quais modos de contabilização (accounting) o AAA suporta?",
      opcoes: ["Sem contabilização (non-accounting)", "Contabilização por servidor", "Contabilização local", "Contabilização pelo domínio"], correta: [0, 1],
      explicacao: "Resposta do quiz: autenticação e autorização têm modos “sem”, local e por servidor; a contabilização só tem dois: sem contabilização e por servidor." },
    { id: "c13-q02", cap: "cap13", topico: "dominios", tipo: "unica", fonte: "Quiz do material (adaptada)",
      enunciado: "Um novo usuário é configurado com autenticação local, mas não é associado a nenhum domínio criado pelo usuário. Segundo a resposta do quiz do material, a qual domínio ele pertence?",
      opcoes: ["default_admin", "default", "huawei.com", "Nenhum; o login falha"], correta: [0],
      explicacao: "A resposta do material é default_admin. Atenção: a saída de <code>display aaa configuration</code> mostra que o domínio padrão de usuários comuns é default; default_admin é o padrão de administradores (usuários de login)." },
    { id: "c13-q03", cap: "cap13", topico: "esquemas", tipo: "multipla", fonte: "Quiz do material (adaptada)",
      enunciado: "Quais modos de autenticação o AAA suporta?",
      opcoes: ["Sem autenticação", "Autenticação local", "Autenticação por servidor", "Autenticação por endereço MAC do servidor"], correta: [0, 1, 2],
      explicacao: "O material cita três modos de autenticação: sem autenticação, local e por servidor (de terceiros)." },
    { id: "c13-q04", cap: "cap13", topico: "protocolos", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Qual protocolo de AAA usa TCP na porta 49?",
      opcoes: ["RADIUS", "HWTACACS", "LDAP", "AD"], correta: [1],
      explicacao: "HWTACACS usa TCP 49. RADIUS usa UDP 1812 (autenticação) e 1813 (contabilização)." },
    { id: "c13-q05", cap: "cap13", topico: "protocolos", tipo: "vf", fonte: "Gerada a partir do material",
      enunciado: "No RADIUS, autenticação e autorização são combinadas: se a autenticação tem sucesso, a autorização também tem.",
      correta: true,
      explicacao: "Verdadeiro. No HWTACACS, ao contrário, as três funções são independentes e podem ficar em servidores diferentes." },
    { id: "c13-q06", cap: "cap13", topico: "protocolos", tipo: "lacuna", fonte: "Gerada a partir do material",
      enunciado: "O RADIUS usa a porta UDP ______ para autenticação.",
      correta: ["1812"],
      explicacao: "1812 para autenticação e 1813 para contabilização." },
    { id: "c13-q07", cap: "cap13", topico: "esquemas", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Um esquema tem RADIUS como primeiro método e local como segundo. O servidor RADIUS responde recusando o usuário. O que acontece?",
      opcoes: ["O dispositivo tenta a autenticação local", "A autenticação falha e nenhum outro método é tentado", "O usuário entra sem autenticação", "O dispositivo tenta HWTACACS"], correta: [1],
      explicacao: "O próximo método só é usado quando o anterior não responde. Se o servidor responde negando, o processo para." },
    { id: "c13-q08", cap: "cap13", topico: "esquemas", tipo: "vf", fonte: "Gerada a partir do material",
      enunciado: "Um esquema de contabilização pode ter vários métodos configurados como backup.",
      correta: false,
      explicacao: "Falso. Só um método de contabilização pode ser especificado por vez. Backups valem para autenticação e autorização." },
    { id: "c13-q09", cap: "cap13", topico: "dominios", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Um administrador faz login como <code>joao@empresa.com</code>, e o domínio empresa.com está configurado. Qual configuração AAA é usada?",
      opcoes: ["A do domínio default", "A do domínio default_admin", "A do domínio empresa.com", "A do primeiro domínio criado"], correta: [2],
      explicacao: "O que vem depois do @ é o domínio. Como empresa.com existe, o usuário usa a configuração AAA desse domínio." },
    { id: "c13-q10", cap: "cap13", topico: "configuracao", tipo: "lacuna", fonte: "Gerada a partir do material",
      enunciado: "Na visão aaa, o comando <code>local-user huawei ______ telnet</code> define que o usuário acessa por Telnet.",
      correta: ["service-type"],
      explicacao: "<code>local-user user-name service-type telnet</code> define o tipo de acesso; outros valores: ftp, ssh, http, terminal ou none." },
    { id: "c13-q11", cap: "cap13", topico: "configuracao", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Qual sequência configura autenticação RADIUS para administradores, conforme o exemplo do material?",
      opcoes: ["Domínio → template RADIUS → esquemas", "Template RADIUS → esquemas AAA → aplicar esquemas e template no domínio", "Esquemas → usuário local → template", "Somente local-user com service-type radius"], correta: [1],
      explicacao: "O exemplo cria o radius-server template, depois os esquemas de autenticação e contabilização, e por fim os aplica no domínio junto com o template." },
//@en:questoes
    // Chapter 13
    { id: "c13-q01", cap: "cap13", topico: "esquemas", tipo: "multipla", fonte: "Material quiz (adapted)",
      enunciado: "According to the material, which accounting modes does AAA support?",
      opcoes: ["Non-accounting", "Server accounting", "Local accounting", "Domain accounting"], correta: [0, 1],
      explicacao: "Quiz answer: authentication and authorization have “non”, local and server modes; accounting has only two: non-accounting and server accounting." },
    { id: "c13-q02", cap: "cap13", topico: "dominios", tipo: "unica", fonte: "Material quiz (adapted)",
      enunciado: "A new user is configured with local authentication but is not associated with any user-defined domain. According to the material's quiz answer, which domain does the user belong to?",
      opcoes: ["default_admin", "default", "huawei.com", "None; login fails"], correta: [0],
      explicacao: "The material's answer is default_admin. Note: the output of <code>display aaa configuration</code> shows that the default domain for normal users is default; default_admin is the default for administrators (login users)." },
    { id: "c13-q03", cap: "cap13", topico: "esquemas", tipo: "multipla", fonte: "Material quiz (adapted)",
      enunciado: "Which authentication modes does AAA support?",
      opcoes: ["Non-authentication", "Local authentication", "Server authentication", "Authentication by the server's MAC address"], correta: [0, 1, 2],
      explicacao: "The material lists three authentication modes: non-authentication, local and server (third-party)." },
    { id: "c13-q04", cap: "cap13", topico: "protocolos", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which AAA protocol uses TCP port 49?",
      opcoes: ["RADIUS", "HWTACACS", "LDAP", "AD"], correta: [1],
      explicacao: "HWTACACS uses TCP 49. RADIUS uses UDP 1812 (authentication) and 1813 (accounting)." },
    { id: "c13-q05", cap: "cap13", topico: "protocolos", tipo: "vf", fonte: "Generated from the material",
      enunciado: "In RADIUS, authentication and authorization are combined: if authentication succeeds, authorization also succeeds.",
      correta: true,
      explicacao: "True. In HWTACACS, by contrast, the three functions are independent and can run on different servers." },
    { id: "c13-q06", cap: "cap13", topico: "protocolos", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "RADIUS uses UDP port ______ for authentication.",
      correta: ["1812"],
      explicacao: "1812 for authentication and 1813 for accounting." },
    { id: "c13-q07", cap: "cap13", topico: "esquemas", tipo: "unica", fonte: "Generated from the material",
      enunciado: "A scheme has RADIUS as the first method and local as the second. The RADIUS server responds by rejecting the user. What happens?",
      opcoes: ["The device tries local authentication", "Authentication fails and no other method is tried", "The user gets in without authentication", "The device tries HWTACACS"], correta: [1],
      explicacao: "The next method is only used when the previous one does not respond. If the server responds with a rejection, the process stops." },
    { id: "c13-q08", cap: "cap13", topico: "esquemas", tipo: "vf", fonte: "Generated from the material",
      enunciado: "An accounting scheme can have several methods configured as backups.",
      correta: false,
      explicacao: "False. Only one accounting method can be specified at a time. Backups apply to authentication and authorization." },
    { id: "c13-q09", cap: "cap13", topico: "dominios", tipo: "unica", fonte: "Generated from the material",
      enunciado: "An administrator logs in as <code>joao@empresa.com</code>, and the empresa.com domain is configured. Which AAA configuration is used?",
      opcoes: ["The default domain's", "The default_admin domain's", "The empresa.com domain's", "The first domain created"], correta: [2],
      explicacao: "Whatever follows the @ is the domain. Since empresa.com exists, the user uses that domain's AAA configuration." },
    { id: "c13-q10", cap: "cap13", topico: "configuracao", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "In the aaa view, the command <code>local-user huawei ______ telnet</code> sets the user to access through Telnet.",
      correta: ["service-type"],
      explicacao: "<code>local-user user-name service-type telnet</code> sets the access type; other values: ftp, ssh, http, terminal or none." },
    { id: "c13-q11", cap: "cap13", topico: "configuracao", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which sequence configures RADIUS authentication for administrators, as in the material's example?",
      opcoes: ["Domain → RADIUS template → schemes", "RADIUS template → AAA schemes → apply schemes and template to the domain", "Schemes → local user → template", "Only local-user with service-type radius"], correta: [1],
      explicacao: "The example creates the radius-server template, then the authentication and accounting schemes, and finally applies them to the domain together with the template." },
//@pt:glossario
    { termo: "AAA", nome: "Authentication, Authorization and Accounting", definicao: "Arquitetura cliente/servidor que autentica usuários, autoriza o que podem fazer e registra o uso dos recursos. O protocolo mais usado é o RADIUS.", cap: "cap13" },
    { termo: "RADIUS", nome: "Remote Authentication Dial-In User Service", definicao: "Protocolo AAA distribuído, sobre UDP (1812 autenticação, 1813 contabilização); autenticação e autorização combinadas.", cap: "cap13" },
    { termo: "HWTACACS", nome: "Huawei Terminal Access Controller Access Control System", definicao: "Protocolo AAA centralizado sobre TCP 49; autenticação, autorização e contabilização independentes.", cap: "cap13" },
    { termo: "LDAP", nome: "Lightweight Directory Access Protocol", definicao: "Protocolo de acesso a diretório baseado em TCP/IP; guarda dados pouco alterados e não faz contabilização.", cap: "cap13" },
    { termo: "AD", nome: "Active Directory", definicao: "Servidor LDAP no Windows que guarda os usuários do sistema para autenticação e autorização; não faz contabilização.", cap: "cap13" },
    { termo: "default_admin", nome: "Domínio padrão de administradores", definicao: "Domínio global usado por usuários de login (FTP, SSH, Telnet, console, HTTP) sem domínio válido no nome. Usuários comuns vão para o domínio default.", cap: "cap13" },
//@en:glossario
    { termo: "AAA", nome: "Authentication, Authorization and Accounting", definicao: "Client/server architecture that authenticates users, authorizes what they can do and records resource usage. The most used protocol is RADIUS.", cap: "cap13" },
    { termo: "RADIUS", nome: "Remote Authentication Dial-In User Service", definicao: "Distributed AAA protocol over UDP (1812 authentication, 1813 accounting); authentication and authorization are combined.", cap: "cap13" },
    { termo: "HWTACACS", nome: "Huawei Terminal Access Controller Access Control System", definicao: "Centralized AAA protocol over TCP 49; independent authentication, authorization and accounting.", cap: "cap13" },
    { termo: "LDAP", nome: "Lightweight Directory Access Protocol", definicao: "TCP/IP-based directory access protocol; stores rarely changed data and does not do accounting.", cap: "cap13" },
    { termo: "AD", nome: "Active Directory", definicao: "LDAP server on Windows that stores the system's users for authentication and authorization; no accounting.", cap: "cap13" },
    { termo: "default_admin", nome: "Default administrator domain", definicao: "Global domain used by login users (FTP, SSH, Telnet, console, HTTP) with no valid domain in the name. Normal users go to the default domain.", cap: "cap13" },
//@pt:comandos
    { tema: "AAA", cap: "cap13", itens: [
      { cmd: "aaa", desc: "Entra na visão AAA." },
      { cmd: "local-user huawei password irreversible-cipher Huawei@123", desc: "Cria administrador local com senha cifrada." },
      { cmd: "local-user huawei service-type telnet", desc: "Tipo de acesso (ftp, ssh, telnet, terminal, http, none)." },
      { cmd: "local-user huawei privilege level 3", desc: "Nível de privilégio do usuário (0–3)." },
      { cmd: "display local-user username huawei", desc: "Mostra o usuário local." },
      { cmd: "authentication-scheme auth1", desc: "Cria esquema de autenticação." },
      { cmd: "authentication-mode radius", desc: "Método de autenticação (local, local-case, radius, hwtacacs, ldap, ad, none)." },
      { cmd: "accounting-scheme acc1", desc: "Cria esquema de contabilização." },
      { cmd: "accounting-mode radius", desc: "Método de contabilização (radius, hwtacacs, none)." },
      { cmd: "radius-server template 1", desc: "Cria template de servidor RADIUS." },
      { cmd: "radius-server authentication 192.168.1.1 1812", desc: "Servidor de autenticação RADIUS." },
      { cmd: "radius-server accounting 192.168.1.1 1813", desc: "Servidor de contabilização RADIUS." },
      { cmd: "radius-server shared-key cipher Huawei@123", desc: "Chave compartilhada." },
      { cmd: "domain huawei.com", desc: "Cria o domínio e entra nele." },
      { cmd: "radius-server 1", desc: "Aplica o template RADIUS ao domínio (visão do domínio)." },
      { cmd: "display aaa configuration", desc: "Delimitador e domínios padrão." },
      { cmd: "display domain name huawei.com", desc: "Esquemas e template do domínio." },
      { cmd: "display radius-server configuration template 1", desc: "Servidores do template RADIUS." }
    ]},
//@en:comandos
    { tema: "AAA", cap: "cap13", itens: [
      { cmd: "aaa", desc: "Enters the AAA view." },
      { cmd: "local-user huawei password irreversible-cipher Huawei@123", desc: "Creates a local administrator with an encrypted password." },
      { cmd: "local-user huawei service-type telnet", desc: "Access type (ftp, ssh, telnet, terminal, http, none)." },
      { cmd: "local-user huawei privilege level 3", desc: "User privilege level (0–3)." },
      { cmd: "display local-user username huawei", desc: "Shows the local user." },
      { cmd: "authentication-scheme auth1", desc: "Creates an authentication scheme." },
      { cmd: "authentication-mode radius", desc: "Authentication method (local, local-case, radius, hwtacacs, ldap, ad, none)." },
      { cmd: "accounting-scheme acc1", desc: "Creates an accounting scheme." },
      { cmd: "accounting-mode radius", desc: "Accounting method (radius, hwtacacs, none)." },
      { cmd: "radius-server template 1", desc: "Creates a RADIUS server template." },
      { cmd: "radius-server authentication 192.168.1.1 1812", desc: "RADIUS authentication server." },
      { cmd: "radius-server accounting 192.168.1.1 1813", desc: "RADIUS accounting server." },
      { cmd: "radius-server shared-key cipher Huawei@123", desc: "Shared key." },
      { cmd: "domain huawei.com", desc: "Creates the domain and enters it." },
      { cmd: "radius-server 1", desc: "Applies the RADIUS template to the domain (domain view)." },
      { cmd: "display aaa configuration", desc: "Delimiter and default domains." },
      { cmd: "display domain name huawei.com", desc: "Schemes and template of the domain." },
      { cmd: "display radius-server configuration template 1", desc: "Servers of the RADIUS template." }
    ]},
//@pt:comparacoes
    { titulo: "RADIUS x HWTACACS", cap: "cap13", cabecalho: ["", "RADIUS", "HWTACACS"], linhas: [
      ["Modelo", "Distribuído", "Centralizado"],
      ["Transporte", "UDP 1812 (autenticação) e 1813 (contabilização)", "TCP 49"],
      ["Autenticação e autorização", "Combinadas", "Independentes"],
      ["Uso", "O mais comum", "Funções em servidores diferentes"]
    ]},
//@en:comparacoes
    { titulo: "RADIUS vs. HWTACACS", cap: "cap13", cabecalho: ["", "RADIUS", "HWTACACS"], linhas: [
      ["Model", "Distributed", "Centralized"],
      ["Transport", "UDP 1812 (authentication) and 1813 (accounting)", "TCP 49"],
      ["Authentication and authorization", "Combined", "Independent"],
      ["Use", "The most common", "Functions on different servers"]
    ]},
