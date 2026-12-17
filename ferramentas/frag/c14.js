//@pt:capitulos
    /* ============================== CAPÍTULO 14 ============================== */
    {
      id: "cap14",
      numero: 14,
      titulo: "Serviços e aplicações de rede",
      fonte: "HCIA-Datacom V2.0, curso “Network Services and Applications”",
      introducao: "Como os serviços de aplicação se apoiam na camada de transporte: TCP x UDP (portas, cabeçalhos, handshake), FTP para transferência de arquivos, Telnet para login remoto e SSH (SFTP e STelnet) como alternativa segura. Os exemplos usam o roteador NetEngine AR5700.",
      topicos: [
        {
          id: "tcp-udp",
          titulo: "TCP e UDP: portas e cabeçalhos",
          blocos: [
            { tipo: "texto", html: "Os serviços da camada de aplicação usam a comunicação fim a fim da camada de transporte. O <strong>TCP</strong> é orientado a conexão e confiável (confirmações, retransmissão, sequenciamento e controle de congestionamento); o <strong>UDP</strong> é sem conexão, de melhor esforço, com baixa latência — perdas, duplicações e desordem ficam a cargo da aplicação." },
            { tipo: "definicoes", itens: [
              ["Porta de origem", "Escolhida dinamicamente pelo cliente entre as portas livres, normalmente <strong>maiores que 1023</strong>."],
              ["Porta de destino", "Definida pela aplicação do servidor (a porta em que o serviço escuta). Ex.: HTTP 80."],
              ["Faixa de portas", "0 a 65535 (16 bits). As portas <strong>0–1023</strong> são <strong>well-known</strong>, reservadas a serviços padrão: HTTP TCP 80, Telnet TCP 23, DNS UDP 53."]
            ]},
            { tipo: "tabela", titulo: "Campos do cabeçalho TCP (20 bytes sem opções)", cabecalho: ["Campo", "Tamanho", "Função"], linhas: [
              ["Source / Destination Port", "16 bits cada", "Aplicação que envia / que recebe"],
              ["Sequence Number", "32 bits", "Número do primeiro byte de dados do segmento"],
              ["Acknowledgment Number", "32 bits", "Próximo byte esperado do outro lado (último recebido + 1); vale só com ACK = 1"],
              ["Header Length", "4 bits", "Em palavras de 4 bytes; 5 = 20 bytes"],
              ["Reserved", "4 bits", "Reservado, sempre 0"],
              ["Control bits", "8 bits", "Flags URG, ACK, SYN, FIN..."],
              ["Window", "16 bits", "Janela de controle de fluxo (até 65.535 bytes)"],
              ["Checksum", "16 bits", "Obrigatório; cobre cabeçalho, dados e pseudocabeçalho de 12 bytes"],
              ["Urgent", "16 bits", "Vale só com URG = 1"],
              ["Options", "0–40 bytes", "Extensões opcionais"]
            ]},
            { tipo: "texto", html: "O cabeçalho <strong>UDP</strong> tem só <strong>8 bytes</strong>: porta de origem, porta de destino, Length (cabeçalho + dados; mínimo 8, máximo 65.535) e Checksum, todos de 16 bits." },
            { tipo: "prova", itens: [
              "Cabeçalho TCP: 20 bytes sem opções; UDP: 8 bytes.",
              "Portas well-known 0–1023; cliente usa porta de origem > 1023."
            ]}
          ]
        },
        {
          id: "tcp-conexao",
          titulo: "TCP: estabelecimento, transmissão e encerramento",
          blocos: [
            { tipo: "lista", titulo: "Three-way handshake (estabelecimento)", ordenada: true, itens: [
              "PC1 envia segmento com <strong>SYN = 1</strong>, Seq = a (aleatório) e Ack = 0.",
              "PC2 responde com <strong>SYN = 1 e ACK = 1</strong>, Seq = b (aleatório) e Ack = <strong>a + 1</strong>.",
              "PC1 responde com <strong>ACK = 1</strong>, Seq = a + 1 e Ack = <strong>b + 1</strong>. A conexão bidirecional está estabelecida."
            ]},
            { tipo: "texto", html: "<strong>Transmissão:</strong> cada byte é numerado. O Seq do segmento é o número do seu primeiro byte, e o receptor confirma com <strong>Ack = Seq recebido + tamanho do payload</strong>. Ex.: segmento com Seq a+1 e 12 bytes → Ack = a+13; o próximo segmento começa em a+13. O TCP também envia vários segmentos e confirma de forma cumulativa (RFC 793)." },
            { tipo: "lista", titulo: "Four-way handshake (encerramento)", ordenada: true, itens: [
              "PC1 envia segmento com <strong>FIN</strong> (sem payload).",
              "PC2 responde com <strong>ACK</strong>.",
              "Quando não tem mais dados, PC2 envia seu <strong>FIN</strong>.",
              "PC1 responde com <strong>ACK</strong>; a conexão nos dois sentidos está encerrada."
            ]},
            { tipo: "texto", html: "São quatro mensagens porque o TCP é <strong>full-duplex</strong>: cada sentido precisa ser fechado. TCP serve onde a confiabilidade importa mais que a velocidade (HTTP/HTTPS, FTP, SMTP, Telnet/SSH); UDP serve tempo real tolerante a perdas (voz, vídeo, jogos, DNS, broadcast). O curso só detalha serviços sobre TCP." },
            { tipo: "prova", itens: [
              "Valores de Seq e Ack em cada passo do handshake (a+1, b+1).",
              "Cálculo do Ack na transmissão: Seq + tamanho dos dados.",
              "Encerramento em quatro passos por ser full-duplex."
            ]}
          ]
        },
        {
          id: "ftp",
          titulo: "FTP: transferência de arquivos",
          blocos: [
            { tipo: "texto", html: "O <strong>FTP</strong> transfere arquivos entre hosts no modelo cliente/servidor e é muito usado em <strong>upgrades de versão</strong>. Roteadores e switches podem ser cliente e servidor FTP." },
            { tipo: "tabela", titulo: "Modos de transferência", cabecalho: ["Modo", "Para quê", "Exemplos"], linhas: [
              ["ASCII (padrão)", "Arquivos de texto; converte caracteres para ASCII. <strong>Recomendado para configuração e logs</strong>", "TXT, LOG, CFG"],
              ["Binary", "Arquivos não texto, enviados sem conversão. <strong>Recomendado para software</strong>", "CC, BIN, EXE, PNG"]
            ]},
            { tipo: "definicoes", itens: [
              ["Conexão de controle", "<strong>TCP 21</strong>: comandos FTP; fica aberta a sessão inteira."],
              ["Conexão de dados", "Normalmente <strong>TCP 20</strong>: conteúdo dos arquivos e listas de diretório; fecha após cada transferência."],
              ["Modo ativo (PORT)", "O cliente informa sua porta P com PORT, e o <strong>servidor abre a conexão de dados</strong> da porta 20 para a porta P do cliente."],
              ["Modo passivo (PASV)", "O servidor abre uma porta aleatória N (Enter PASV) e o <strong>cliente abre a conexão de dados</strong> da sua porta P para a porta N do servidor."]
            ]},
            { tipo: "alerta", html: "Na descrição do modo passivo, o material diz que o comando PASV “informa ao servidor a porta P do cliente”. O ponto que importa para a prova é outro: no passivo, quem inicia a conexão de dados é o <strong>cliente</strong>, para uma porta aleatória do servidor; no ativo, é o <strong>servidor</strong>, a partir da porta 20." },
            { tipo: "codigo", titulo: "Servidor FTP", codigo:
`[HUAWEI] ftp [ ipv6 ] server enable
[HUAWEI] ftp server source { -a ip-address | -i { interface-type interface-number | interface-name } }
[HUAWEI] ftp [ ipv6 ] server source all-interface
[HUAWEI] aaa
[HUAWEI-aaa] local-user user-name password irreversible-cipher password
[HUAWEI-aaa] local-user user-name privilege level level
[HUAWEI-aaa] local-user user-name service-type ftp
[HUAWEI-aaa] local-user user-name ftp-directory directory` },
            { tipo: "codigo", titulo: "Cliente FTP", codigo:
`<HUAWEI> ftp [ -a source-ip-address | -i { interface-type interface-number | interface-name } ] host-ip [ port-number ]
[ftp] ascii
[ftp] binary
[ftp] ls
[ftp] passive
[ftp] get vrpcfg.zip
[ftp] put devicesoft.cc
[ftp] bye
[ftp] close` },
            { tipo: "lista", itens: [
              "O servidor FTP vem <strong>desativado</strong> por padrão.",
              "O usuário FTP precisa de <strong>nível 3</strong>; senão a conexão não é estabelecida.",
              "<code>passive</code> vem ativado por padrão; <code>undo passive</code> configura o modo ativo.",
              "<code>bye</code>/<code>quit</code> desconectam e voltam à visão de usuário; <code>close</code>/<code>disconnect</code> desconectam e ficam na visão do cliente FTP.",
              "Protocolos fracos (Telnet, FTP, TFTP, SSHv1, SNMPv1, SNMPv2c) exigem o pacote <strong>WEAKEA</strong>: <code>install feature-software WEAKEA</code> na visão de usuário."
            ]},
            { tipo: "codigo", titulo: "Exemplo do material: R2 servidor, R1 cliente, ACL só para R1", codigo:
`[R2] ftp server enable
[R2] ftp server source -i GE 0/0/1
[R2] aaa
[R2-aaa] local-user admin1 password
[R2-aaa] local-user admin1 privilege level 3
[R2-aaa] local-user admin1 service-type ftp
[R2-aaa] local-user admin1 ftp-directory flash:/
[R2-aaa] quit
[R2] acl number 2001
[R2-acl4-basic-2001] rule 5 permit source 192.168.1.1 0
[R2-acl4-basic-2001] rule 10 deny
[R2-acl4-basic-2001] quit
[R2] ftp server acl 2001
<R2> save
<R1> ftp 192.168.1.2
[ftp] binary
[ftp] put devicesoft.cc
[ftp] get vrpcfg.zip
[ftp] quit` },
            { tipo: "prova", itens: [
              "Portas 21 (controle) e 20 (dados no modo ativo).",
              "ASCII para logs e configuração; binary para software (.cc).",
              "Ativo: servidor inicia a conexão de dados; passivo: cliente inicia."
            ]}
          ]
        },
        {
          id: "telnet",
          titulo: "Telnet: login remoto",
          blocos: [
            { tipo: "texto", html: "O <strong>Telnet</strong> permite operar outro host como se fosse a CLI local, sem cabo na porta console: basta ter IP alcançável e acesso à <strong>TCP 23</strong>. Quem é gerenciado é o servidor Telnet; quem inicia é o cliente." },
            { tipo: "definicoes", itens: [
              ["Interface de usuário VTY", "Cada login recebe uma interface de usuário; para Telnet (e SSH) o tipo é <strong>VTY</strong>, numerado de <strong>0 a 20</strong> (até 21 usuários, varia por modelo). O dispositivo atribui a VTY livre de <strong>menor número</strong>."],
              ["Autenticação por senha", "Só senha; o nível de comandos é o da interface de usuário."],
              ["Autenticação AAA", "Usuário e senha (típica para Telnet); o nível é o do usuário no AAA."],
              ["Conflito de níveis", "Se o nível da VTY conflita com o do usuário local, <strong>vale o do usuário local</strong>."]
            ]},
            { tipo: "codigo", titulo: "Servidor Telnet, VTY e usuário", codigo:
`[HUAWEI] telnet [ ipv6 ] server enable
[HUAWEI] telnet server source -i { interface-type interface-number | interface-name }
[HUAWEI] telnet [ ipv6 ] server source all-interface
[HUAWEI] user-interface vty first-ui-number [ last-ui-number ]
[HUAWEI-ui-vty0] user privilege level level
[HUAWEI-ui-vty0] authentication-mode aaa
[HUAWEI-ui-vty0] protocol inbound { all | ssh | telnet }
[HUAWEI-aaa] local-user user-name service-type telnet
<HUAWEI> telnet host-ip-address [ port-number ]` },
            { tipo: "lista", itens: [
              "O servidor Telnet vem <strong>desativado</strong> por padrão e sem interface de origem.",
              "O nível padrão da VTY é <strong>0</strong>; por padrão a VTY aceita todos os protocolos.",
              "Se a interface de origem for uma loopback, ela precisa existir antes.",
              "Sem número de porta, o cliente só conecta se o servidor escutar na <strong>23</strong>.",
              "No primeiro login, o administrador local precisa <strong>trocar a senha inicial</strong>."
            ]},
            { tipo: "codigo", titulo: "Exemplo do material: R2 servidor Telnet, só R1 pode entrar", codigo:
`[R2] telnet server enable
[R2] telnet server-source all-interface
[R2] user-interface vty 0 4
[R2-ui-vty0-4] authentication-mode aaa
[R2-ui-vty0-4] user privilege level 3
[R2-ui-vty0-4] protocol inbound telnet
[R2-ui-vty0-4] quit
[R2] aaa
[R2-aaa] local-user admin1 password
[R2-aaa] local-user admin1 service-type telnet
[R2-aaa] local-user admin1 privilege level 3
[R2-aaa] quit
[R2] acl 2000
[R2-acl4-basic-2000] rule 5 permit source 192.168.1.1 0
[R2-acl4-basic-2000] rule 10 deny
[R2-acl4-basic-2000] quit
[R2] user-interface vty 0 4
[R2-ui-vty0-4] acl 2000 inbound
<R1> telnet 192.168.1.2` },
            { tipo: "alerta", html: "O material escreve o mesmo comando de duas formas: <code>telnet server source all-interface</code> na sintaxe e <code>telnet server-source all-interface</code> no exemplo. Confira no seu equipamento (use <code>?</code>); a forma muda conforme o modelo e a versão." },
            { tipo: "prova", itens: [
              "Telnet usa TCP 23 e VTY 0–20.",
              "Com AAA, o nível vem do usuário local; em conflito com a VTY, vale o do usuário.",
              "<code>acl 2000 inbound</code> na VTY limita quem pode fazer login."
            ]}
          ]
        },
        {
          id: "ssh",
          titulo: "SSH, SFTP e STelnet",
          blocos: [
            { tipo: "texto", html: "FTP e Telnet enviam dados em texto claro e não têm autenticação segura. O <strong>SSH</strong> cria um canal seguro sobre TCP (normalmente <strong>porta 22</strong>, configurável) com <strong>criptografia</strong> e <strong>autenticação</strong>. O SSH 2.0 suporta mais métodos de autenticação e troca de chaves que o 1.x." },
            { tipo: "tabela", titulo: "Componentes do SSH", cabecalho: ["Componente", "Função"], linhas: [
              ["Protocolo de transporte", "Negocia versão e algoritmos e faz a troca de chaves; roda sobre TCP"],
              ["Protocolo de autenticação de usuário", "Autentica o cliente no servidor: <strong>por senha</strong> ou <strong>por chave pública</strong> (o cliente assina com a chave privada e o servidor verifica com a pública)"],
              ["Protocolo de conexão", "Multiplexa a sessão em vários canais lógicos (shell, comandos remotos, encaminhamento TCP/IP)"]
            ]},
            { tipo: "tabela", titulo: "Algoritmos negociados", cabecalho: ["Tipo", "Para quê", "Exemplos"], linhas: [
              ["Diffie-Hellman (DH)", "Gerar a chave de sessão", "diffie-hellman-group14-sha1"],
              ["Chave pública", "Assinatura digital e autenticação", "ssh-rsa, ssh-dss"],
              ["Criptografia simétrica", "Cifrar a sessão", "aes128-ctr, 3des-cbc"],
              ["Autenticação de mensagem (HMAC)", "Integridade", "hmac-sha1, hmac-md5"]
            ]},
            { tipo: "lista", titulo: "Fases da conexão SSH", ordenada: true, itens: [
              "Estabelecimento da conexão TCP (servidor escuta na 22).",
              "Negociação de versão.",
              "Negociação de algoritmos (DH, criptografia, chave pública, HMAC).",
              "Troca de chaves: geram chave de sessão e ID de sessão; o cliente autentica o servidor.",
              "Autenticação do usuário (o servidor autentica o cliente).",
              "Pedido de sessão (SFTP ou STelnet) e interação."
            ]},
            { tipo: "definicoes", itens: [
              ["SFTP", "Protocolo seguro baseado no SSH 2.0, <strong>totalmente diferente do FTP</strong>; é um subsistema do SSH e usa <strong>uma única conexão TCP</strong> para comandos e dados."],
              ["STelnet", "Não é um protocolo novo: leva o Telnet dentro do túnel cifrado do SSH 2.0, protegendo contra espionagem, adulteração e IP spoofing."]
            ]},
            { tipo: "codigo", titulo: "Servidor SSH", codigo:
`[HUAWEI] rsa local-key-pair create
[HUAWEI] stelnet [ ipv4 | ipv6 ] server enable
[HUAWEI] sftp [ ipv4 | ipv6 ] server enable
[HUAWEI] ssh [ ipv4 | ipv6 ] server port port-number
[HUAWEI] ssh server-source all-interface
[HUAWEI] user-interface vty 0
[HUAWEI-ui-vty0] authentication-mode aaa
[HUAWEI-ui-vty0] protocol inbound { all | ssh | telnet }
[HUAWEI] ssh user user-name
[HUAWEI] ssh user user-name authentication-type password
[HUAWEI] ssh user user-name service-type { all | { sftp | stelnet | snetconf }* }` },
            { tipo: "lista", itens: [
              "STelnet e SFTP vêm <strong>desativados</strong> por padrão; o SSH escuta na <strong>22</strong>. Mudar a porta derruba as conexões atuais e dificulta ataques à porta padrão.",
              "O par de chaves local é opcional: se não for criado, o servidor gera um automaticamente no primeiro login.",
              "Sem <code>authentication-mode aaa</code> na VTY, o <code>protocol inbound ssh</code> não tem efeito.",
              "Autenticação por senha depende do AAA: é preciso um usuário local com o mesmo nome. Com RSA/DSA/ECC/SM2, os dois lados geram pares de chaves e trocam as públicas.",
              "<code>ssh authentication-type default password</code> evita criar um <code>ssh user</code> para cada usuário AAA."
            ]},
            { tipo: "codigo", titulo: "Exemplo do material: login STelnet na porta 1025", codigo:
`[R2] aaa
[R2-aaa] local-user admin1 password
[R2-aaa] local-user admin1 service-type ssh
[R2-aaa] local-user admin1 privilege level 3
[R2-aaa] quit
[R2] ssh user admin1
[R2] ssh user admin1 authentication-type password
[R2] user-interface vty 0 4
[R2-ui-vty0-4] authentication-mode aaa
[R2-ui-vty0-4] protocol inbound ssh
[R2-ui-vty0-4] user privilege level 3
[R2-ui-vty0-4] quit
[R2] stelnet server enable
[R2] ssh server-source all-interface
[R2] ssh server port 1025
[R1] ssh client first-time enable
<R1> stelnet 192.168.1.2 1025
[R2] display ssh server status
[R2] display ssh user-information` },
            { tipo: "prova", itens: [
              "SSH: TCP 22. SFTP usa uma só conexão TCP; STelnet é Telnet dentro do SSH.",
              "Três componentes: transporte, autenticação de usuário e conexão.",
              "<code>ssh client first-time enable</code> permite o primeiro login sem a chave do servidor já salva."
            ]}
          ]
        }
      ]
    },
//@en:capitulos
    /* ============================== CHAPTER 14 ============================== */
    {
      id: "cap14",
      numero: 14,
      titulo: "Network services and applications",
      fonte: "HCIA-Datacom V2.0, course “Network Services and Applications”",
      introducao: "How application services rely on the transport layer: TCP vs. UDP (ports, headers, handshake), FTP for file transfer, Telnet for remote login and SSH (SFTP and STelnet) as the secure alternative. The examples use the NetEngine AR5700 router.",
      topicos: [
        {
          id: "tcp-udp",
          titulo: "TCP and UDP: ports and headers",
          blocos: [
            { tipo: "texto", html: "Application-layer services use the end-to-end communication of the transport layer. <strong>TCP</strong> is connection-oriented and reliable (acknowledgments, retransmission, sequencing and congestion control); <strong>UDP</strong> is connectionless, best-effort and low-latency — loss, duplication and reordering are left to the application." },
            { tipo: "definicoes", itens: [
              ["Source port", "Chosen dynamically by the client among free ports, usually <strong>greater than 1023</strong>."],
              ["Destination port", "Set by the server's application (the port the service listens on). E.g. HTTP 80."],
              ["Port range", "0 to 65535 (16 bits). Ports <strong>0–1023</strong> are <strong>well-known</strong>, reserved for standard services: HTTP TCP 80, Telnet TCP 23, DNS UDP 53."]
            ]},
            { tipo: "tabela", titulo: "TCP header fields (20 bytes without options)", cabecalho: ["Field", "Size", "Function"], linhas: [
              ["Source / Destination Port", "16 bits each", "Sending / receiving application"],
              ["Sequence Number", "32 bits", "Number of the first data byte in the segment"],
              ["Acknowledgment Number", "32 bits", "Next byte expected from the peer (last received + 1); valid only when ACK = 1"],
              ["Header Length", "4 bits", "In 4-byte words; 5 = 20 bytes"],
              ["Reserved", "4 bits", "Reserved, always 0"],
              ["Control bits", "8 bits", "Flags URG, ACK, SYN, FIN..."],
              ["Window", "16 bits", "Flow control window (up to 65,535 bytes)"],
              ["Checksum", "16 bits", "Mandatory; covers header, data and a 12-byte pseudo header"],
              ["Urgent", "16 bits", "Valid only when URG = 1"],
              ["Options", "0–40 bytes", "Optional extensions"]
            ]},
            { tipo: "texto", html: "The <strong>UDP</strong> header has only <strong>8 bytes</strong>: source port, destination port, Length (header + data; minimum 8, maximum 65,535) and Checksum, all 16 bits." },
            { tipo: "prova", itens: [
              "TCP header: 20 bytes without options; UDP: 8 bytes.",
              "Well-known ports 0–1023; the client uses a source port > 1023."
            ]}
          ]
        },
        {
          id: "tcp-conexao",
          titulo: "TCP: establishment, transmission and termination",
          blocos: [
            { tipo: "lista", titulo: "Three-way handshake (establishment)", ordenada: true, itens: [
              "PC1 sends a segment with <strong>SYN = 1</strong>, Seq = a (random) and Ack = 0.",
              "PC2 replies with <strong>SYN = 1 and ACK = 1</strong>, Seq = b (random) and Ack = <strong>a + 1</strong>.",
              "PC1 replies with <strong>ACK = 1</strong>, Seq = a + 1 and Ack = <strong>b + 1</strong>. The bidirectional connection is established."
            ]},
            { tipo: "texto", html: "<strong>Transmission:</strong> every byte is numbered. A segment's Seq is the number of its first byte, and the receiver acknowledges with <strong>Ack = received Seq + payload length</strong>. E.g. a segment with Seq a+1 and 12 bytes → Ack = a+13; the next segment starts at a+13. TCP can also send several segments and acknowledge them cumulatively (RFC 793)." },
            { tipo: "lista", titulo: "Four-way handshake (termination)", ordenada: true, itens: [
              "PC1 sends a segment with <strong>FIN</strong> (no payload).",
              "PC2 replies with <strong>ACK</strong>.",
              "When it has no more data, PC2 sends its own <strong>FIN</strong>.",
              "PC1 replies with <strong>ACK</strong>; the connection is closed in both directions."
            ]},
            { tipo: "texto", html: "There are four messages because TCP is <strong>full-duplex</strong>: each direction must be closed. TCP fits where reliability matters more than speed (HTTP/HTTPS, FTP, SMTP, Telnet/SSH); UDP fits real-time, loss-tolerant traffic (voice, video, games, DNS, broadcast). The course only details services over TCP." },
            { tipo: "prova", itens: [
              "Seq and Ack values at each handshake step (a+1, b+1).",
              "Ack calculation during transmission: Seq + data length.",
              "Termination in four steps because TCP is full-duplex."
            ]}
          ]
        },
        {
          id: "ftp",
          titulo: "FTP: file transfer",
          blocos: [
            { tipo: "texto", html: "<strong>FTP</strong> transfers files between hosts using the client/server model and is widely used for <strong>version upgrades</strong>. Routers and switches can be both FTP client and server." },
            { tipo: "tabela", titulo: "Transfer modes", cabecalho: ["Mode", "Use", "Examples"], linhas: [
              ["ASCII (default)", "Text files; characters are converted to ASCII. <strong>Recommended for configuration and log files</strong>", "TXT, LOG, CFG"],
              ["Binary", "Non-text files, sent without conversion. <strong>Recommended for software</strong>", "CC, BIN, EXE, PNG"]
            ]},
            { tipo: "definicoes", itens: [
              ["Control connection", "<strong>TCP 21</strong>: FTP commands; stays open for the whole session."],
              ["Data connection", "Usually <strong>TCP 20</strong>: file content and directory lists; closed after each transfer."],
              ["Active mode (PORT)", "The client announces its port P with PORT, and the <strong>server opens the data connection</strong> from port 20 to the client's port P."],
              ["Passive mode (PASV)", "The server opens a random port N (Enter PASV) and the <strong>client opens the data connection</strong> from its port P to the server's port N."]
            ]},
            { tipo: "alerta", html: "When describing passive mode, the material says the PASV command “informs the server of the client-side port P”. The point that matters for the exam is different: in passive mode the <strong>client</strong> starts the data connection, to a random server port; in active mode the <strong>server</strong> starts it, from port 20." },
            { tipo: "codigo", titulo: "FTP server", codigo:
`[HUAWEI] ftp [ ipv6 ] server enable
[HUAWEI] ftp server source { -a ip-address | -i { interface-type interface-number | interface-name } }
[HUAWEI] ftp [ ipv6 ] server source all-interface
[HUAWEI] aaa
[HUAWEI-aaa] local-user user-name password irreversible-cipher password
[HUAWEI-aaa] local-user user-name privilege level level
[HUAWEI-aaa] local-user user-name service-type ftp
[HUAWEI-aaa] local-user user-name ftp-directory directory` },
            { tipo: "codigo", titulo: "FTP client", codigo:
`<HUAWEI> ftp [ -a source-ip-address | -i { interface-type interface-number | interface-name } ] host-ip [ port-number ]
[ftp] ascii
[ftp] binary
[ftp] ls
[ftp] passive
[ftp] get vrpcfg.zip
[ftp] put devicesoft.cc
[ftp] bye
[ftp] close` },
            { tipo: "lista", itens: [
              "The FTP server is <strong>disabled</strong> by default.",
              "The FTP user needs <strong>level 3</strong>; otherwise the connection cannot be established.",
              "<code>passive</code> is enabled by default; <code>undo passive</code> sets active mode.",
              "<code>bye</code>/<code>quit</code> disconnect and return to the user view; <code>close</code>/<code>disconnect</code> disconnect and stay in the FTP client view.",
              "Weak protocols (Telnet, FTP, TFTP, SSHv1, SNMPv1, SNMPv2c) require the <strong>WEAKEA</strong> package: <code>install feature-software WEAKEA</code> in the user view."
            ]},
            { tipo: "codigo", titulo: "Example from the material: R2 as server, R1 as client, ACL only for R1", codigo:
`[R2] ftp server enable
[R2] ftp server source -i GE 0/0/1
[R2] aaa
[R2-aaa] local-user admin1 password
[R2-aaa] local-user admin1 privilege level 3
[R2-aaa] local-user admin1 service-type ftp
[R2-aaa] local-user admin1 ftp-directory flash:/
[R2-aaa] quit
[R2] acl number 2001
[R2-acl4-basic-2001] rule 5 permit source 192.168.1.1 0
[R2-acl4-basic-2001] rule 10 deny
[R2-acl4-basic-2001] quit
[R2] ftp server acl 2001
<R2> save
<R1> ftp 192.168.1.2
[ftp] binary
[ftp] put devicesoft.cc
[ftp] get vrpcfg.zip
[ftp] quit` },
            { tipo: "prova", itens: [
              "Ports 21 (control) and 20 (data in active mode).",
              "ASCII for logs and configuration; binary for software (.cc).",
              "Active: the server starts the data connection; passive: the client starts it."
            ]}
          ]
        },
        {
          id: "telnet",
          titulo: "Telnet: remote login",
          blocos: [
            { tipo: "texto", html: "<strong>Telnet</strong> lets you operate another host as if it were the local CLI, without a cable on the console port: all you need is a reachable IP and access to <strong>TCP 23</strong>. The managed device is the Telnet server; the one that starts the session is the client." },
            { tipo: "definicoes", itens: [
              ["VTY user interface", "Each login gets a user interface; for Telnet (and SSH) the type is <strong>VTY</strong>, numbered <strong>0 to 20</strong> (up to 21 users, varies by model). The device assigns the free VTY with the <strong>lowest number</strong>."],
              ["Password authentication", "Password only; the command level is that of the user interface."],
              ["AAA authentication", "User name and password (typical for Telnet); the level is the user's level in AAA."],
              ["Level conflict", "If the VTY level conflicts with the local user's level, <strong>the local user's level wins</strong>."]
            ]},
            { tipo: "codigo", titulo: "Telnet server, VTY and user", codigo:
`[HUAWEI] telnet [ ipv6 ] server enable
[HUAWEI] telnet server source -i { interface-type interface-number | interface-name }
[HUAWEI] telnet [ ipv6 ] server source all-interface
[HUAWEI] user-interface vty first-ui-number [ last-ui-number ]
[HUAWEI-ui-vty0] user privilege level level
[HUAWEI-ui-vty0] authentication-mode aaa
[HUAWEI-ui-vty0] protocol inbound { all | ssh | telnet }
[HUAWEI-aaa] local-user user-name service-type telnet
<HUAWEI> telnet host-ip-address [ port-number ]` },
            { tipo: "lista", itens: [
              "The Telnet server is <strong>disabled</strong> by default and has no source interface.",
              "The default VTY level is <strong>0</strong>; by default a VTY accepts all protocols.",
              "If the source interface is a loopback, it must exist beforehand.",
              "Without a port number, the client only connects if the server listens on <strong>23</strong>.",
              "On first login, the local administrator must <strong>change the initial password</strong>."
            ]},
            { tipo: "codigo", titulo: "Example from the material: R2 as Telnet server, only R1 may log in", codigo:
`[R2] telnet server enable
[R2] telnet server-source all-interface
[R2] user-interface vty 0 4
[R2-ui-vty0-4] authentication-mode aaa
[R2-ui-vty0-4] user privilege level 3
[R2-ui-vty0-4] protocol inbound telnet
[R2-ui-vty0-4] quit
[R2] aaa
[R2-aaa] local-user admin1 password
[R2-aaa] local-user admin1 service-type telnet
[R2-aaa] local-user admin1 privilege level 3
[R2-aaa] quit
[R2] acl 2000
[R2-acl4-basic-2000] rule 5 permit source 192.168.1.1 0
[R2-acl4-basic-2000] rule 10 deny
[R2-acl4-basic-2000] quit
[R2] user-interface vty 0 4
[R2-ui-vty0-4] acl 2000 inbound
<R1> telnet 192.168.1.2` },
            { tipo: "alerta", html: "The material writes the same command in two ways: <code>telnet server source all-interface</code> in the syntax and <code>telnet server-source all-interface</code> in the example. Check it on your device (use <code>?</code>); the form varies with model and version." },
            { tipo: "prova", itens: [
              "Telnet uses TCP 23 and VTY 0–20.",
              "With AAA, the level comes from the local user; in conflict with the VTY, the user's level wins.",
              "<code>acl 2000 inbound</code> on the VTY limits who can log in."
            ]}
          ]
        },
        {
          id: "ssh",
          titulo: "SSH, SFTP and STelnet",
          blocos: [
            { tipo: "texto", html: "FTP and Telnet send data in plaintext and lack secure authentication. <strong>SSH</strong> builds a secure channel over TCP (usually <strong>port 22</strong>, configurable) with <strong>encryption</strong> and <strong>authentication</strong>. SSH 2.0 supports more authentication and key exchange methods than 1.x." },
            { tipo: "tabela", titulo: "SSH components", cabecalho: ["Component", "Function"], linhas: [
              ["Transport layer protocol", "Negotiates version and algorithms and performs key exchange; runs over TCP"],
              ["User authentication protocol", "Authenticates the client to the server: <strong>password</strong> or <strong>public key</strong> (the client signs with its private key and the server verifies with the public key)"],
              ["Connection protocol", "Multiplexes the session into several logical channels (shell, remote commands, TCP/IP forwarding)"]
            ]},
            { tipo: "tabela", titulo: "Negotiated algorithms", cabecalho: ["Type", "Purpose", "Examples"], linhas: [
              ["Diffie-Hellman (DH)", "Generate the session key", "diffie-hellman-group14-sha1"],
              ["Public key", "Digital signature and authentication", "ssh-rsa, ssh-dss"],
              ["Symmetric encryption", "Encrypt the session", "aes128-ctr, 3des-cbc"],
              ["Message authentication (HMAC)", "Integrity", "hmac-sha1, hmac-md5"]
            ]},
            { tipo: "lista", titulo: "SSH connection stages", ordenada: true, itens: [
              "TCP connection setup (the server listens on 22).",
              "Version negotiation.",
              "Algorithm negotiation (DH, encryption, public key, HMAC).",
              "Key exchange: they generate the session key and session ID; the client authenticates the server.",
              "User authentication (the server authenticates the client).",
              "Session request (SFTP or STelnet) and interaction."
            ]},
            { tipo: "definicoes", itens: [
              ["SFTP", "Secure protocol based on SSH 2.0, <strong>completely different from FTP</strong>; it is an SSH subsystem and uses <strong>a single TCP connection</strong> for commands and data."],
              ["STelnet", "Not a new protocol: it carries Telnet inside the encrypted SSH 2.0 tunnel, protecting against eavesdropping, tampering and IP spoofing."]
            ]},
            { tipo: "codigo", titulo: "SSH server", codigo:
`[HUAWEI] rsa local-key-pair create
[HUAWEI] stelnet [ ipv4 | ipv6 ] server enable
[HUAWEI] sftp [ ipv4 | ipv6 ] server enable
[HUAWEI] ssh [ ipv4 | ipv6 ] server port port-number
[HUAWEI] ssh server-source all-interface
[HUAWEI] user-interface vty 0
[HUAWEI-ui-vty0] authentication-mode aaa
[HUAWEI-ui-vty0] protocol inbound { all | ssh | telnet }
[HUAWEI] ssh user user-name
[HUAWEI] ssh user user-name authentication-type password
[HUAWEI] ssh user user-name service-type { all | { sftp | stelnet | snetconf }* }` },
            { tipo: "lista", itens: [
              "STelnet and SFTP are <strong>disabled</strong> by default; SSH listens on <strong>22</strong>. Changing the port drops current connections and makes attacks on the standard port harder.",
              "The local key pair is optional: if none is created, the server generates one automatically at the first login.",
              "Without <code>authentication-mode aaa</code> on the VTY, <code>protocol inbound ssh</code> has no effect.",
              "Password authentication relies on AAA: a local user with the same name is required. With RSA/DSA/ECC/SM2, both sides generate key pairs and exchange public keys.",
              "<code>ssh authentication-type default password</code> avoids creating an <code>ssh user</code> for each AAA user."
            ]},
            { tipo: "codigo", titulo: "Example from the material: STelnet login on port 1025", codigo:
`[R2] aaa
[R2-aaa] local-user admin1 password
[R2-aaa] local-user admin1 service-type ssh
[R2-aaa] local-user admin1 privilege level 3
[R2-aaa] quit
[R2] ssh user admin1
[R2] ssh user admin1 authentication-type password
[R2] user-interface vty 0 4
[R2-ui-vty0-4] authentication-mode aaa
[R2-ui-vty0-4] protocol inbound ssh
[R2-ui-vty0-4] user privilege level 3
[R2-ui-vty0-4] quit
[R2] stelnet server enable
[R2] ssh server-source all-interface
[R2] ssh server port 1025
[R1] ssh client first-time enable
<R1> stelnet 192.168.1.2 1025
[R2] display ssh server status
[R2] display ssh user-information` },
            { tipo: "prova", itens: [
              "SSH: TCP 22. SFTP uses a single TCP connection; STelnet is Telnet inside SSH.",
              "Three components: transport, user authentication and connection.",
              "<code>ssh client first-time enable</code> allows the first login without the server's key already saved."
            ]}
          ]
        }
      ]
    },
//@pt:flashcards
    // Capítulo 14
    { id: "c14-f01", cap: "cap14", topico: "tcp-udp", frente: "Faixa de portas well-known?", verso: "0 a 1023, reservadas a serviços padrão (HTTP 80, Telnet 23, DNS 53). O cliente usa porta de origem maior que 1023." },
    { id: "c14-f02", cap: "cap14", topico: "tcp-udp", frente: "Tamanho dos cabeçalhos TCP e UDP?", verso: "TCP: 20 bytes sem opções (até 60 com opções de 0–40). UDP: 8 bytes." },
    { id: "c14-f03", cap: "cap14", topico: "tcp-udp", frente: "Quatro campos do cabeçalho UDP?", verso: "Porta de origem, porta de destino, Length e Checksum (16 bits cada)." },
    { id: "c14-f04", cap: "cap14", topico: "tcp-udp", frente: "Para que serve o campo Window do TCP?", verso: "Controle de fluxo: quantos bytes o receptor aceita no momento (até 65.535)." },
    { id: "c14-f05", cap: "cap14", topico: "tcp-conexao", frente: "Flags e números do three-way handshake?", verso: "1) SYN, Seq=a. 2) SYN+ACK, Seq=b, Ack=a+1. 3) ACK, Seq=a+1, Ack=b+1." },
    { id: "c14-f06", cap: "cap14", topico: "tcp-conexao", frente: "Como se calcula o Ack durante a transmissão TCP?", verso: "Ack = Seq recebido + tamanho do payload. Ex.: Seq a+1 com 12 bytes → Ack a+13." },
    { id: "c14-f07", cap: "cap14", topico: "tcp-conexao", frente: "Por que o encerramento TCP tem quatro passos?", verso: "Porque o TCP é full-duplex: cada sentido é fechado com FIN e confirmado com ACK." },
    { id: "c14-f08", cap: "cap14", topico: "ftp", frente: "Portas das conexões de controle e de dados do FTP?", verso: "Controle: TCP 21 (fica aberta a sessão toda). Dados: normalmente TCP 20 (fecha após cada transferência)." },
    { id: "c14-f09", cap: "cap14", topico: "ftp", frente: "Modo FTP recomendado para logs e configuração? E para software?", verso: "ASCII para arquivos de texto (logs, .cfg). Binary para software e arquivos não texto (.cc, .bin, .exe)." },
    { id: "c14-f10", cap: "cap14", topico: "ftp", frente: "FTP ativo x passivo: quem abre a conexão de dados?", verso: "Ativo (PORT): o servidor, da porta 20 para a porta do cliente. Passivo (PASV): o cliente, para uma porta aleatória do servidor." },
    { id: "c14-f11", cap: "cap14", topico: "ftp", frente: "Que nível de privilégio o usuário FTP precisa ter?", verso: "Nível 3 (gerenciamento); senão a conexão FTP não é estabelecida." },
    { id: "c14-f12", cap: "cap14", topico: "ftp", frente: "Para que serve o pacote WEAKEA?", verso: "Habilita protocolos de segurança fraca (Telnet, FTP, TFTP, SSHv1, SNMPv1, SNMPv2c). Instala-se com install feature-software WEAKEA." },
    { id: "c14-f13", cap: "cap14", topico: "telnet", frente: "Porta do Telnet e tipo de interface de usuário?", verso: "TCP 23. Interface VTY, numerada de 0 a 20 (até 21 usuários)." },
    { id: "c14-f14", cap: "cap14", topico: "telnet", frente: "Nível da VTY x nível do usuário local em conflito?", verso: "Vale o nível do usuário local (AAA)." },
    { id: "c14-f15", cap: "cap14", topico: "telnet", frente: "Nível de privilégio padrão de uma VTY?", verso: "0." },
    { id: "c14-f16", cap: "cap14", topico: "ssh", frente: "Porta padrão do SSH (e do STelnet)?", verso: "TCP 22, que pode ser mudada com ssh server port." },
    { id: "c14-f17", cap: "cap14", topico: "ssh", frente: "Três componentes do SSH?", verso: "Protocolo de transporte, protocolo de autenticação de usuário e protocolo de conexão." },
    { id: "c14-f18", cap: "cap14", topico: "ssh", frente: "SFTP x FTP?", verso: "SFTP é outro protocolo, subsistema do SSH 2.0, cifrado e com uma única conexão TCP para comandos e dados. FTP usa duas conexões em texto claro." },
    { id: "c14-f19", cap: "cap14", topico: "ssh", frente: "O que é STelnet?", verso: "Telnet transportado dentro do túnel cifrado do SSH 2.0; não é um protocolo novo." },
    { id: "c14-f20", cap: "cap14", topico: "ssh", frente: "O que acontece se a VTY não tiver authentication-mode aaa?", verso: "O comando protocol inbound ssh não tem efeito." },
//@en:flashcards
    // Chapter 14
    { id: "c14-f01", cap: "cap14", topico: "tcp-udp", frente: "Well-known port range?", verso: "0 to 1023, reserved for standard services (HTTP 80, Telnet 23, DNS 53). The client uses a source port greater than 1023." },
    { id: "c14-f02", cap: "cap14", topico: "tcp-udp", frente: "Size of the TCP and UDP headers?", verso: "TCP: 20 bytes without options (up to 60 with 0–40 bytes of options). UDP: 8 bytes." },
    { id: "c14-f03", cap: "cap14", topico: "tcp-udp", frente: "Four fields of the UDP header?", verso: "Source port, destination port, Length and Checksum (16 bits each)." },
    { id: "c14-f04", cap: "cap14", topico: "tcp-udp", frente: "What is the TCP Window field for?", verso: "Flow control: how many bytes the receiver can accept right now (up to 65,535)." },
    { id: "c14-f05", cap: "cap14", topico: "tcp-conexao", frente: "Flags and numbers in the three-way handshake?", verso: "1) SYN, Seq=a. 2) SYN+ACK, Seq=b, Ack=a+1. 3) ACK, Seq=a+1, Ack=b+1." },
    { id: "c14-f06", cap: "cap14", topico: "tcp-conexao", frente: "How is the Ack calculated during TCP transmission?", verso: "Ack = received Seq + payload length. E.g. Seq a+1 with 12 bytes → Ack a+13." },
    { id: "c14-f07", cap: "cap14", topico: "tcp-conexao", frente: "Why does TCP termination take four steps?", verso: "Because TCP is full-duplex: each direction is closed with FIN and acknowledged with ACK." },
    { id: "c14-f08", cap: "cap14", topico: "ftp", frente: "Ports of the FTP control and data connections?", verso: "Control: TCP 21 (stays open the whole session). Data: usually TCP 20 (closed after each transfer)." },
    { id: "c14-f09", cap: "cap14", topico: "ftp", frente: "Recommended FTP mode for logs and configuration? And for software?", verso: "ASCII for text files (logs, .cfg). Binary for software and non-text files (.cc, .bin, .exe)." },
    { id: "c14-f10", cap: "cap14", topico: "ftp", frente: "Active vs. passive FTP: who opens the data connection?", verso: "Active (PORT): the server, from port 20 to the client's port. Passive (PASV): the client, to a random server port." },
    { id: "c14-f11", cap: "cap14", topico: "ftp", frente: "What privilege level does the FTP user need?", verso: "Level 3 (management); otherwise the FTP connection cannot be established." },
    { id: "c14-f12", cap: "cap14", topico: "ftp", frente: "What is the WEAKEA package for?", verso: "It enables weak-security protocols (Telnet, FTP, TFTP, SSHv1, SNMPv1, SNMPv2c). Installed with install feature-software WEAKEA." },
    { id: "c14-f13", cap: "cap14", topico: "telnet", frente: "Telnet port and user interface type?", verso: "TCP 23. VTY interface, numbered 0 to 20 (up to 21 users)." },
    { id: "c14-f14", cap: "cap14", topico: "telnet", frente: "VTY level vs. local user level in conflict?", verso: "The local user's (AAA) level wins." },
    { id: "c14-f15", cap: "cap14", topico: "telnet", frente: "Default privilege level of a VTY?", verso: "0." },
    { id: "c14-f16", cap: "cap14", topico: "ssh", frente: "Default SSH (and STelnet) port?", verso: "TCP 22, which can be changed with ssh server port." },
    { id: "c14-f17", cap: "cap14", topico: "ssh", frente: "Three SSH components?", verso: "Transport layer protocol, user authentication protocol and connection protocol." },
    { id: "c14-f18", cap: "cap14", topico: "ssh", frente: "SFTP vs. FTP?", verso: "SFTP is a different protocol, an SSH 2.0 subsystem, encrypted and using a single TCP connection for commands and data. FTP uses two plaintext connections." },
    { id: "c14-f19", cap: "cap14", topico: "ssh", frente: "What is STelnet?", verso: "Telnet carried inside the encrypted SSH 2.0 tunnel; it is not a new protocol." },
    { id: "c14-f20", cap: "cap14", topico: "ssh", frente: "What happens if the VTY has no authentication-mode aaa?", verso: "The protocol inbound ssh command has no effect." },
//@pt:questoes
    // Capítulo 14
    { id: "c14-q01", cap: "cap14", topico: "ftp", tipo: "unica", fonte: "Quiz do material (adaptada)",
      enunciado: "Qual modo de transferência FTP é recomendado para arquivos de log e de configuração dos dispositivos de rede?",
      opcoes: ["ASCII", "Binary", "Passivo", "Ativo"], correta: [0],
      explicacao: "Resposta do material: modo ASCII. O binary é melhor para arquivos não texto que não podem sofrer conversão de caracteres, como EXE, BIN e CC. Ativo e passivo são modos de trabalho, não de transferência." },
    { id: "c14-q02", cap: "cap14", topico: "ssh", tipo: "unica", fonte: "Quiz do material",
      enunciado: "Qual porta TCP um cliente STelnet usa por padrão para se conectar ao servidor SSH?",
      opcoes: ["20", "21", "22", "23"], correta: [2],
      explicacao: "STelnet roda sobre SSH, que escuta na TCP 22 por padrão. 20/21 são FTP e 23 é Telnet." },
    { id: "c14-q03", cap: "cap14", topico: "tcp-conexao", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "No three-way handshake, PC1 envia SYN com Seq = a e PC2 responde com SYN+ACK e Seq = b. Quais valores PC1 usa no terceiro segmento?",
      opcoes: ["Seq = a, Ack = b", "Seq = a + 1, Ack = b + 1", "Seq = b + 1, Ack = a + 1", "Seq = 0, Ack = b"], correta: [1],
      explicacao: "No terceiro passo PC1 envia ACK com Seq = a + 1 e Ack = b + 1, confirmando o segmento de PC2." },
    { id: "c14-q04", cap: "cap14", topico: "tcp-conexao", tipo: "lacuna", fonte: "Gerada a partir do material",
      enunciado: "PC2 recebe um segmento com Seq = 101 e 12 bytes de payload. O Ack que ele envia é ______.",
      correta: ["113"],
      explicacao: "Ack = Seq recebido + tamanho do payload = 101 + 12 = 113: o próximo byte esperado." },
    { id: "c14-q05", cap: "cap14", topico: "tcp-udp", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Qual é o tamanho do cabeçalho UDP?",
      opcoes: ["4 bytes", "8 bytes", "20 bytes", "40 bytes"], correta: [1],
      explicacao: "O cabeçalho UDP tem 8 bytes (quatro campos de 16 bits). O TCP tem 20 bytes sem opções." },
    { id: "c14-q06", cap: "cap14", topico: "ftp", tipo: "vf", fonte: "Gerada a partir do material",
      enunciado: "No modo passivo do FTP, é o servidor que inicia a conexão de dados a partir da sua porta 20.",
      correta: false,
      explicacao: "Falso. Isso é o modo ativo. No passivo, o servidor abre uma porta aleatória e o cliente inicia a conexão de dados até ela." },
    { id: "c14-q07", cap: "cap14", topico: "ftp", tipo: "multipla", fonte: "Gerada a partir do material",
      enunciado: "Quais afirmações sobre o FTP estão corretas segundo o material?",
      opcoes: ["A conexão de controle usa TCP 21 e fica aberta durante a sessão", "A conexão de dados fecha após cada transferência", "O usuário FTP precisa de nível de privilégio 3", "O servidor FTP vem habilitado por padrão"], correta: [0, 1, 2],
      explicacao: "O servidor FTP vem desabilitado por padrão (ftp server enable). As outras três afirmações estão no material." },
    { id: "c14-q08", cap: "cap14", topico: "telnet", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "A VTY está com <code>user privilege level 2</code> e o usuário local AAA com nível 3. Com autenticação AAA, qual nível o usuário recebe?",
      opcoes: ["0", "2", "3", "O menor dos dois"], correta: [2],
      explicacao: "Com autenticação AAA o nível é o do usuário; se conflitar com o da VTY, vale o do usuário local." },
    { id: "c14-q09", cap: "cap14", topico: "telnet", tipo: "lacuna", fonte: "Gerada a partir do material",
      enunciado: "Para permitir Telnet só de quem casa com a ACL 2000, aplica-se na visão da VTY o comando <code>acl 2000 ______</code>.",
      correta: ["inbound"],
      explicacao: "No exemplo do material: <code>user-interface vty 0 4</code> e depois <code>acl 2000 inbound</code>." },
    { id: "c14-q10", cap: "cap14", topico: "ssh", tipo: "vf", fonte: "Gerada a partir do material",
      enunciado: "O SFTP é uma versão do FTP com criptografia e usa as mesmas conexões de controle (21) e de dados (20).",
      correta: false,
      explicacao: "Falso. O SFTP é um protocolo totalmente diferente, subsistema do SSH 2.0, e usa uma única conexão TCP (porta 22) para comandos e dados." },
    { id: "c14-q11", cap: "cap14", topico: "ssh", tipo: "multipla", fonte: "Gerada a partir do material",
      enunciado: "Quais são componentes do SSH?",
      opcoes: ["Protocolo de transporte", "Protocolo de autenticação de usuário", "Protocolo de conexão", "Protocolo de controle de VTY"], correta: [0, 1, 2],
      explicacao: "O SSH tem três componentes: transporte (versão, algoritmos, troca de chaves), autenticação de usuário (senha ou chave pública) e conexão (canais lógicos)." },
    { id: "c14-q12", cap: "cap14", topico: "ssh", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Na configuração de SSH, o comando <code>protocol inbound ssh</code> na VTY não tem efeito. Qual é a causa mais provável?",
      opcoes: ["Falta <code>authentication-mode aaa</code> na VTY", "O servidor está na porta 22", "Falta <code>ftp server enable</code>", "O usuário tem nível 3"], correta: [0],
      explicacao: "Segundo o material, sem autenticação AAA na VTY o <code>protocol inbound ssh</code> não tem efeito." },
//@en:questoes
    // Chapter 14
    { id: "c14-q01", cap: "cap14", topico: "ftp", tipo: "unica", fonte: "Material quiz (adapted)",
      enunciado: "Which FTP transfer mode is recommended for log and configuration files on network devices?",
      opcoes: ["ASCII", "Binary", "Passive", "Active"], correta: [0],
      explicacao: "The material's answer: ASCII mode. Binary is better for non-text files that cannot undergo character conversion, such as EXE, BIN and CC. Active and passive are working modes, not transfer modes." },
    { id: "c14-q02", cap: "cap14", topico: "ssh", tipo: "unica", fonte: "Material quiz",
      enunciado: "Which TCP port does an STelnet client use by default to connect to the SSH server?",
      opcoes: ["20", "21", "22", "23"], correta: [2],
      explicacao: "STelnet runs over SSH, which listens on TCP 22 by default. 20/21 are FTP and 23 is Telnet." },
    { id: "c14-q03", cap: "cap14", topico: "tcp-conexao", tipo: "unica", fonte: "Generated from the material",
      enunciado: "In the three-way handshake, PC1 sends SYN with Seq = a and PC2 replies with SYN+ACK and Seq = b. What values does PC1 use in the third segment?",
      opcoes: ["Seq = a, Ack = b", "Seq = a + 1, Ack = b + 1", "Seq = b + 1, Ack = a + 1", "Seq = 0, Ack = b"], correta: [1],
      explicacao: "In the third step PC1 sends ACK with Seq = a + 1 and Ack = b + 1, acknowledging PC2's segment." },
    { id: "c14-q04", cap: "cap14", topico: "tcp-conexao", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "PC2 receives a segment with Seq = 101 and a 12-byte payload. The Ack it sends is ______.",
      correta: ["113"],
      explicacao: "Ack = received Seq + payload length = 101 + 12 = 113: the next byte expected." },
    { id: "c14-q05", cap: "cap14", topico: "tcp-udp", tipo: "unica", fonte: "Generated from the material",
      enunciado: "What is the size of the UDP header?",
      opcoes: ["4 bytes", "8 bytes", "20 bytes", "40 bytes"], correta: [1],
      explicacao: "The UDP header has 8 bytes (four 16-bit fields). TCP has 20 bytes without options." },
    { id: "c14-q06", cap: "cap14", topico: "ftp", tipo: "vf", fonte: "Generated from the material",
      enunciado: "In FTP passive mode, the server starts the data connection from its port 20.",
      correta: false,
      explicacao: "False. That is active mode. In passive mode, the server opens a random port and the client starts the data connection to it." },
    { id: "c14-q07", cap: "cap14", topico: "ftp", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "Which statements about FTP are correct according to the material?",
      opcoes: ["The control connection uses TCP 21 and stays open during the session", "The data connection closes after each transfer", "The FTP user needs privilege level 3", "The FTP server is enabled by default"], correta: [0, 1, 2],
      explicacao: "The FTP server is disabled by default (ftp server enable). The other three statements are in the material." },
    { id: "c14-q08", cap: "cap14", topico: "telnet", tipo: "unica", fonte: "Generated from the material",
      enunciado: "The VTY has <code>user privilege level 2</code> and the AAA local user has level 3. With AAA authentication, what level does the user get?",
      opcoes: ["0", "2", "3", "The lower of the two"], correta: [2],
      explicacao: "With AAA authentication the level is the user's; if it conflicts with the VTY's, the local user's level wins." },
    { id: "c14-q09", cap: "cap14", topico: "telnet", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "To allow Telnet only from hosts matching ACL 2000, apply in the VTY view the command <code>acl 2000 ______</code>.",
      correta: ["inbound"],
      explicacao: "In the material's example: <code>user-interface vty 0 4</code> and then <code>acl 2000 inbound</code>." },
    { id: "c14-q10", cap: "cap14", topico: "ssh", tipo: "vf", fonte: "Generated from the material",
      enunciado: "SFTP is a version of FTP with encryption and uses the same control (21) and data (20) connections.",
      correta: false,
      explicacao: "False. SFTP is a completely different protocol, an SSH 2.0 subsystem, and uses a single TCP connection (port 22) for commands and data." },
    { id: "c14-q11", cap: "cap14", topico: "ssh", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "Which are components of SSH?",
      opcoes: ["Transport layer protocol", "User authentication protocol", "Connection protocol", "VTY control protocol"], correta: [0, 1, 2],
      explicacao: "SSH has three components: transport (version, algorithms, key exchange), user authentication (password or public key) and connection (logical channels)." },
    { id: "c14-q12", cap: "cap14", topico: "ssh", tipo: "unica", fonte: "Generated from the material",
      enunciado: "During SSH configuration, the <code>protocol inbound ssh</code> command on the VTY has no effect. What is the most likely cause?",
      opcoes: ["<code>authentication-mode aaa</code> is missing on the VTY", "The server is on port 22", "<code>ftp server enable</code> is missing", "The user has level 3"], correta: [0],
      explicacao: "According to the material, without AAA authentication on the VTY, <code>protocol inbound ssh</code> has no effect." },
//@pt:glossario
    { termo: "FTP", nome: "File Transfer Protocol", definicao: "Transferência de arquivos cliente/servidor sobre TCP: controle na 21 e dados normalmente na 20; modos ASCII e binary; trabalho ativo ou passivo.", cap: "cap14" },
    { termo: "Telnet", nome: "Telnet", definicao: "Login remoto à CLI sobre TCP 23, em texto claro; usa interfaces VTY.", cap: "cap14" },
    { termo: "SSH", nome: "Secure Shell", definicao: "Canal seguro sobre TCP 22 com criptografia e autenticação; base do SFTP e do STelnet.", cap: "cap14" },
    { termo: "WEAKEA", nome: "Pacote de algoritmos e protocolos fracos", definicao: "Pacote que habilita Telnet, FTP, TFTP, SSHv1, SNMPv1 e SNMPv2c: install feature-software WEAKEA.", cap: "cap14" },
    { termo: "Three-way handshake", nome: "Handshake de três vias", definicao: "Estabelecimento TCP: SYN → SYN+ACK → ACK. O encerramento usa quatro mensagens (FIN, ACK, FIN, ACK).", cap: "cap14" },
//@en:glossario
    { termo: "FTP", nome: "File Transfer Protocol", definicao: "Client/server file transfer over TCP: control on 21 and data usually on 20; ASCII and binary modes; active or passive working mode.", cap: "cap14" },
    { termo: "Telnet", nome: "Telnet", definicao: "Remote CLI login over TCP 23, in plaintext; uses VTY interfaces.", cap: "cap14" },
    { termo: "SSH", nome: "Secure Shell", definicao: "Secure channel over TCP 22 with encryption and authentication; the basis of SFTP and STelnet.", cap: "cap14" },
    { termo: "WEAKEA", nome: "Weak security algorithm/protocol package", definicao: "Package that enables Telnet, FTP, TFTP, SSHv1, SNMPv1 and SNMPv2c: install feature-software WEAKEA.", cap: "cap14" },
    { termo: "Three-way handshake", nome: "Three-way handshake", definicao: "TCP establishment: SYN → SYN+ACK → ACK. Termination uses four messages (FIN, ACK, FIN, ACK).", cap: "cap14" },
//@pt:comandos
    { tema: "FTP", cap: "cap14", itens: [
      { cmd: "ftp server enable", desc: "Habilita o servidor FTP (desabilitado por padrão)." },
      { cmd: "ftp server source -i GE 0/0/1", desc: "Interface de origem do servidor FTP." },
      { cmd: "local-user admin1 service-type ftp", desc: "Usuário local do tipo FTP (precisa de nível 3)." },
      { cmd: "local-user admin1 ftp-directory flash:/", desc: "Diretório autorizado do usuário FTP." },
      { cmd: "ftp server acl 2001", desc: "Limita quem acessa o servidor FTP." },
      { cmd: "ftp 192.168.1.2", desc: "Conecta como cliente FTP." },
      { cmd: "binary", desc: "Modo binary (software)." },
      { cmd: "ascii", desc: "Modo ASCII (texto; padrão)." },
      { cmd: "passive", desc: "Modo passivo (padrão); undo passive = ativo." },
      { cmd: "get vrpcfg.zip", desc: "Baixa arquivo do servidor." },
      { cmd: "put devicesoft.cc", desc: "Envia arquivo ao servidor." },
      { cmd: "bye", desc: "Desconecta e volta à visão de usuário (close fica no cliente FTP)." },
      { cmd: "install feature-software WEAKEA", desc: "Instala o pacote de protocolos fracos." }
    ]},
    { tema: "Telnet", cap: "cap14", itens: [
      { cmd: "telnet server enable", desc: "Habilita o servidor Telnet (desabilitado por padrão)." },
      { cmd: "user-interface vty 0 4", desc: "Entra nas VTYs 0 a 4." },
      { cmd: "authentication-mode aaa", desc: "Autenticação AAA na VTY." },
      { cmd: "user privilege level 3", desc: "Nível da VTY (padrão 0)." },
      { cmd: "protocol inbound telnet", desc: "Protocolos aceitos na VTY (all, ssh, telnet)." },
      { cmd: "acl 2000 inbound", desc: "Filtra quem pode fazer login pela VTY." },
      { cmd: "local-user admin1 service-type telnet", desc: "Usuário local do tipo Telnet." },
      { cmd: "telnet 192.168.1.2", desc: "Conecta como cliente Telnet (porta 23 se omitida)." }
    ]},
    { tema: "SSH, SFTP e STelnet", cap: "cap14", itens: [
      { cmd: "rsa local-key-pair create", desc: "Gera par de chaves RSA local (opcional)." },
      { cmd: "stelnet server enable", desc: "Habilita o servidor STelnet." },
      { cmd: "sftp server enable", desc: "Habilita o servidor SFTP." },
      { cmd: "ssh server port 1025", desc: "Muda a porta do SSH (padrão 22)." },
      { cmd: "ssh server-source all-interface", desc: "Todas as interfaces válidas como origem do servidor SSH." },
      { cmd: "protocol inbound ssh", desc: "VTY aceita SSH (exige authentication-mode aaa)." },
      { cmd: "ssh user admin1", desc: "Cria usuário SSH." },
      { cmd: "ssh user admin1 authentication-type password", desc: "Autenticação por senha (depende do AAA)." },
      { cmd: "ssh user admin1 service-type stelnet", desc: "Serviço do usuário SSH (sftp, stelnet, snetconf, all)." },
      { cmd: "ssh client first-time enable", desc: "Permite o primeiro login no servidor SSH." },
      { cmd: "stelnet 192.168.1.2 1025", desc: "Conecta por STelnet na porta indicada." },
      { cmd: "display ssh server status", desc: "Estado do servidor SSH." },
      { cmd: "display ssh user-information", desc: "Usuários SSH." }
    ]},
//@en:comandos
    { tema: "FTP", cap: "cap14", itens: [
      { cmd: "ftp server enable", desc: "Enables the FTP server (disabled by default)." },
      { cmd: "ftp server source -i GE 0/0/1", desc: "Source interface of the FTP server." },
      { cmd: "local-user admin1 service-type ftp", desc: "FTP-type local user (needs level 3)." },
      { cmd: "local-user admin1 ftp-directory flash:/", desc: "Authorized directory of the FTP user." },
      { cmd: "ftp server acl 2001", desc: "Limits who can access the FTP server." },
      { cmd: "ftp 192.168.1.2", desc: "Connects as an FTP client." },
      { cmd: "binary", desc: "Binary mode (software)." },
      { cmd: "ascii", desc: "ASCII mode (text; default)." },
      { cmd: "passive", desc: "Passive mode (default); undo passive = active." },
      { cmd: "get vrpcfg.zip", desc: "Downloads a file from the server." },
      { cmd: "put devicesoft.cc", desc: "Uploads a file to the server." },
      { cmd: "bye", desc: "Disconnects and returns to the user view (close stays in the FTP client)." },
      { cmd: "install feature-software WEAKEA", desc: "Installs the weak protocol package." }
    ]},
    { tema: "Telnet", cap: "cap14", itens: [
      { cmd: "telnet server enable", desc: "Enables the Telnet server (disabled by default)." },
      { cmd: "user-interface vty 0 4", desc: "Enters VTYs 0 to 4." },
      { cmd: "authentication-mode aaa", desc: "AAA authentication on the VTY." },
      { cmd: "user privilege level 3", desc: "VTY level (default 0)." },
      { cmd: "protocol inbound telnet", desc: "Protocols accepted on the VTY (all, ssh, telnet)." },
      { cmd: "acl 2000 inbound", desc: "Filters who can log in through the VTY." },
      { cmd: "local-user admin1 service-type telnet", desc: "Telnet-type local user." },
      { cmd: "telnet 192.168.1.2", desc: "Connects as a Telnet client (port 23 if omitted)." }
    ]},
    { tema: "SSH, SFTP and STelnet", cap: "cap14", itens: [
      { cmd: "rsa local-key-pair create", desc: "Generates a local RSA key pair (optional)." },
      { cmd: "stelnet server enable", desc: "Enables the STelnet server." },
      { cmd: "sftp server enable", desc: "Enables the SFTP server." },
      { cmd: "ssh server port 1025", desc: "Changes the SSH port (default 22)." },
      { cmd: "ssh server-source all-interface", desc: "All valid interfaces as SSH server source." },
      { cmd: "protocol inbound ssh", desc: "VTY accepts SSH (requires authentication-mode aaa)." },
      { cmd: "ssh user admin1", desc: "Creates an SSH user." },
      { cmd: "ssh user admin1 authentication-type password", desc: "Password authentication (relies on AAA)." },
      { cmd: "ssh user admin1 service-type stelnet", desc: "Service of the SSH user (sftp, stelnet, snetconf, all)." },
      { cmd: "ssh client first-time enable", desc: "Allows the first login to the SSH server." },
      { cmd: "stelnet 192.168.1.2 1025", desc: "Connects through STelnet on the given port." },
      { cmd: "display ssh server status", desc: "SSH server status." },
      { cmd: "display ssh user-information", desc: "SSH users." }
    ]},
//@pt:comparacoes
    { titulo: "FTP ativo x passivo", cap: "cap14", cabecalho: ["", "Ativo (PORT)", "Passivo (PASV)"], linhas: [
      ["Conexão de controle", "Cliente → servidor TCP 21", "Cliente → servidor TCP 21"],
      ["Quem abre a conexão de dados", "Servidor (porta 20 → porta P do cliente)", "Cliente (porta P → porta aleatória N do servidor)"],
      ["Porta de dados do servidor", "20", "Aleatória"],
      ["No cliente Huawei", "undo passive", "passive (padrão)"]
    ]},
    { titulo: "FTP x SFTP · Telnet x STelnet", cap: "cap14", cabecalho: ["", "FTP", "SFTP", "Telnet", "STelnet"], linhas: [
      ["Porta", "21 (controle) e 20 (dados)", "22", "23", "22"],
      ["Segurança", "Texto claro", "Cifrado (SSH 2.0)", "Texto claro", "Cifrado (SSH 2.0)"],
      ["Conexões TCP", "Duas", "Uma", "Uma", "Uma"],
      ["Natureza", "Protocolo próprio", "Outro protocolo, subsistema do SSH", "Protocolo próprio", "Telnet dentro do túnel SSH"]
    ]},
    { titulo: "TCP x UDP (cabeçalho e uso)", cap: "cap14", cabecalho: ["", "TCP", "UDP"], linhas: [
      ["Cabeçalho", "20 bytes (até 60)", "8 bytes"],
      ["Conexão", "Three-way handshake; encerra em 4 passos", "Nenhuma"],
      ["Confiabilidade", "Seq, Ack, retransmissão, janela", "Melhor esforço"],
      ["Exemplos", "HTTP/HTTPS, FTP, SMTP, Telnet/SSH", "Voz, vídeo, jogos, DNS"]
    ]},
//@en:comparacoes
    { titulo: "Active vs. passive FTP", cap: "cap14", cabecalho: ["", "Active (PORT)", "Passive (PASV)"], linhas: [
      ["Control connection", "Client → server TCP 21", "Client → server TCP 21"],
      ["Who opens the data connection", "Server (port 20 → client's port P)", "Client (port P → server's random port N)"],
      ["Server data port", "20", "Random"],
      ["On a Huawei client", "undo passive", "passive (default)"]
    ]},
    { titulo: "FTP vs. SFTP · Telnet vs. STelnet", cap: "cap14", cabecalho: ["", "FTP", "SFTP", "Telnet", "STelnet"], linhas: [
      ["Port", "21 (control) and 20 (data)", "22", "23", "22"],
      ["Security", "Plaintext", "Encrypted (SSH 2.0)", "Plaintext", "Encrypted (SSH 2.0)"],
      ["TCP connections", "Two", "One", "One", "One"],
      ["Nature", "Its own protocol", "Different protocol, SSH subsystem", "Its own protocol", "Telnet inside the SSH tunnel"]
    ]},
    { titulo: "TCP vs. UDP (header and use)", cap: "cap14", cabecalho: ["", "TCP", "UDP"], linhas: [
      ["Header", "20 bytes (up to 60)", "8 bytes"],
      ["Connection", "Three-way handshake; closes in 4 steps", "None"],
      ["Reliability", "Seq, Ack, retransmission, window", "Best-effort"],
      ["Examples", "HTTP/HTTPS, FTP, SMTP, Telnet/SSH", "Voice, video, games, DNS"]
    ]},
