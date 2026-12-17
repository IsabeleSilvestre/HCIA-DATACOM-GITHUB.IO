CAPITULOS.push({
  id: "cap8", numero: 8, titulo: "Segurança de redes", paginas: "469–550",
  introducao: "Princípios de segurança, os ingredientes de um ataque (reconhecimento, sniffing, spoofing, negação de serviço), firewalls e IDS, criptografia (substituição, transposição, chave única, AES, RSA), assinaturas digitais e hashes, certificados e PKI, protocolos de autenticação (Diffie-Hellman, Kerberos), IPsec, VPNs, segurança em redes sem fio, e-mail (PGP), Web (DNSSEC, TLS) e questões sociais.",
  topicos: [
    { id: "fundamentos", secao: "8.1", titulo: "Fundamentos da segurança de redes", blocos: [
      { tipo: "texto", html: "A segurança se apoia em três propriedades, a tríade <strong>CIA</strong>: <strong>confidencialidade</strong> (só quem tem permissão lê), <strong>integridade</strong> (ninguém altera sem ser percebido) e <strong>disponibilidade</strong> (o sistema continua funcionando). Também importam <strong>autenticação</strong>, <strong>autorização</strong>, <strong>não repúdio</strong> (não poder negar o que fez), privacidade e anonimato. Segurança envolve todas as camadas." },
      { tipo: "lista", titulo: "Princípios de Saltzer e Schroeder (1975)", ordenada: true, itens: [
        "<strong>Economia de mecanismo</strong> (simplicidade): sistemas simples têm menos bugs e menor <strong>superfície de ataque</strong>.",
        "<strong>Default seguro</strong>: negar por padrão e definir explicitamente quem pode acessar.",
        "<strong>Mediação completa</strong>: verificar a autorização de todo acesso a todo recurso.",
        "<strong>Menor autoridade (POLA)</strong>: cada (sub)sistema só com o privilégio necessário.",
        "<strong>Separação de privilégios</strong>: dividir em componentes, cada um com pouco privilégio.",
        "<strong>Mecanismo menos comum</strong>: minimizar o que é compartilhado entre usuários (estado compartilhado vaza informação: canais laterais).",
        "<strong>Projeto aberto</strong>: a segurança não pode depender de o projeto ser secreto.",
        "<strong>Aceitabilidade psicológica</strong>: os mecanismos precisam ser fáceis de usar, senão os usuários os contornam."
      ]},
      { tipo: "texto", html: "Na prática, sistemas são inseguros por bugs e configurações erradas. A estratégia é a <strong>defesa em profundidade</strong>: várias camadas de proteção, para que a falha de uma não comprometa tudo." }
    ]},
    { id: "ataques", secao: "8.2", titulo: "Os principais ingredientes de um ataque", blocos: [
      { tipo: "definicoes", itens: [
        ["Reconhecimento (exploração)", "Descobrir o que roda e onde. <strong>Varredura de portas</strong>: a <em>varredura de conexão</em> abre conexões TCP completas (eficaz, mas fica nos logs); a <strong>varredura semiaberta</strong> só envia SYN (SYN/ACK = porta aberta) e nunca conclui o handshake, por isso raramente é registrada. Também há varredura UDP (ex.: resposta na porta 53 = DNS) e identificação do sistema operacional pelas respostas."],
        ["Sniffing e snooping", "Capturar tráfego alheio. Fácil em meios compartilhados (WiFi aberto, hubs). Em redes comutadas, usa-se <strong>ARP spoofing</strong> (respostas ARP falsas para que o tráfego passe pelo atacante: <em>man-in-the-middle</em>) ou <strong>inundação da tabela MAC</strong> do switch, que passa a agir como hub."],
        ["Spoofing (falsificação)", "Fingir ser outro: endereço IP de origem falso, <strong>envenenamento de cache DNS</strong> (respostas falsas aceitas pelo resolvedor; o ataque de Kaminsky explorava o ID de 16 bits), <strong>sequestro de conexão TCP</strong> (adivinhar números de sequência e injetar dados ou RST). Exemplos do livro: o ataque de <strong>Kevin Mitnick</strong> (previu os números de sequência iniciais, pouco aleatórios, para se passar por um terminal confiável) e o ataque TCP <em>fora do caminho</em>, que usa o contador global de ACKs de desafio como canal lateral (violação do princípio do mecanismo menos comum)."],
        ["Interrupção (negação de serviço, DoS)", "Ataques à disponibilidade por: (1) <strong>falhas</strong> (ex.: <em>ping da morte</em>), (2) <strong>complexidade algorítmica</strong> (entradas feitas para gerar o pior caso), (3) <strong>inundação</strong> (ex.: <strong>SYN flood</strong>). <strong>DDoS</strong>: muitas máquinas (<strong>botnet</strong>). <strong>Amplificação/reflexão</strong>: pedidos pequenos com IP de origem falsificado (o da vítima) a servidores que respondem com dados grandes, normalmente via UDP (ex.: DNS, NTP). Esses ataques já chegaram à faixa de terabits por segundo."]
      ]},
      { tipo: "prova", itens: [
        "Defesa contra SYN flood: <strong>SYN cookies</strong> (o servidor não guarda estado até o handshake completar).",
        "Defesa contra DDoS: filtragem na origem, serviços de mitigação com grande capacidade, filtragem de saída para impedir IPs falsificados."
      ]}
    ]},
    { id: "firewalls", secao: "8.3", titulo: "Firewalls e detecção de intrusão", blocos: [
      { tipo: "definicoes", itens: [
        ["Firewall", "Ponto único de controle entre a rede interna e a Internet: todo o tráfego passa por ele e é inspecionado conforme uma <strong>política</strong>. Normalmente cria uma <strong>DMZ</strong> (zona desmilitarizada), onde ficam servidores acessíveis de fora."],
        ["Filtro de pacotes sem estado", "Examina cada pacote isoladamente (endereços, portas, protocolo) e aceita ou descarta. Simples, mas não entende conexões."],
        ["Firewall com estado (stateful)", "Acompanha as conexões: permite, por exemplo, respostas a conexões abertas de dentro e bloqueia pacotes que não pertencem a nenhuma conexão."],
        ["Gateway de aplicação", "Olha o conteúdo da camada de aplicação (ex.: HTTP, e-mail) e filtra por ele: proxy de aplicação."],
        ["IDS / IPS", "Sistema de detecção (alerta) ou de prevenção de intrusão (bloqueia). Pode ser de <strong>rede</strong> (NIDS) ou de <strong>host</strong> (HIDS). Detecção por <strong>assinatura</strong> (padrões de ataques conhecidos: não pega ataques novos) ou por <strong>anomalia</strong> (desvio do comportamento normal: pega ataques novos, mas gera muitos falsos positivos)."]
      ]},
      { tipo: "alerta", html: "<strong>Falácia da taxa básica</strong>: se ataques são raros e há muitos eventos, mesmo uma taxa pequena de <strong>falsos positivos</strong> faz a maioria dos alertas ser falsa, e os administradores passam a ignorá-los. Também importam os <strong>falsos negativos</strong> (ataques perdidos). Firewalls não resolvem tudo: não protegem contra ataques de dentro, tráfego criptografado ou conteúdo malicioso permitido (ex.: anexos)." }
    ]},
    { id: "cripto", secao: "8.4", titulo: "Introdução à criptografia", blocos: [
      { tipo: "texto", html: "O <strong>texto simples (plaintext)</strong> é transformado pela função de criptografia, parametrizada por uma <strong>chave</strong>, em <strong>texto cifrado</strong>. <strong>Criptoanálise</strong> é quebrar cifras. Notação: C = E<sub>K</sub>(P) e P = D<sub>K</sub>(C)." },
      { tipo: "definicoes", itens: [
        ["Princípio de Kerckhoffs", "Todos os algoritmos devem ser públicos; apenas as <strong>chaves</strong> são secretas. Segredo pelo obscurantismo não funciona. Fator de trabalho cresce exponencialmente com o tamanho da chave."],
        ["Tipos de ataque", "Apenas texto cifrado; texto simples conhecido; texto simples escolhido."],
        ["Cifras de substituição", "Cada letra é trocada por outra (cifra de César: deslocar k posições). <strong>Monoalfabética</strong>: 26! ≈ 4 × 10<sup>26</sup> chaves, mas é quebrada facilmente por <strong>análise de frequência</strong> das letras e digramas."],
        ["Cifras de transposição", "Reordenam as letras sem trocá-las (ex.: <strong>transposição de colunas</strong> guiada por uma palavra-chave). A frequência das letras se mantém, o que denuncia o tipo de cifra."],
        ["Chave única (one-time pad)", "XOR do texto com uma chave aleatória do mesmo tamanho, usada uma só vez. <strong>Inquebrável</strong> (sem informação no texto cifrado), mas pouco prática: a chave é enorme, precisa ser distribuída antes e é sensível a perdas de sincronismo."],
        ["Criptografia quântica", "Distribuição de chaves com fótons polarizados (protocolo <strong>BB84</strong>): uma tentativa de espionagem altera os fótons e é detectada. Permitiria usar chaves únicas na prática."]
      ]},
      { tipo: "lista", titulo: "Dois princípios fundamentais", itens: [
        "<strong>Redundância</strong>: as mensagens devem ter alguma redundância para que mensagens falsas (aleatórias) sejam reconhecidas, mas não demais, para não ajudar o criptoanalista.",
        "<strong>Atualidade</strong>: é preciso verificar que a mensagem é recente, para evitar <strong>ataques de repetição (replay)</strong>, por exemplo com marcas de tempo."
      ]}
    ]},
    { id: "simetrica", secao: "8.5", titulo: "Algoritmos de chave simétrica", blocos: [
      { tipo: "texto", html: "Usam a <strong>mesma chave</strong> para criptografar e descriptografar. São <strong>cifras de bloco</strong>: transformam um bloco de n bits em outro de n bits, combinando <strong>P-boxes</strong> (permutação/transposição) e <strong>S-boxes</strong> (substituição) em várias <strong>rodadas</strong> (cifra de produto)." },
      { tipo: "tabela", cabecalho: ["Algoritmo", "Bloco", "Chave", "Observações"], linhas: [
        ["DES (1977, IBM/NSA)", "64 bits", "56 bits", "16 rodadas. Chave curta demais: quebrável por força bruta. <strong>DES triplo</strong> (EDE com 2 ou 3 chaves) ainda é usado."],
        ["AES (Rijndael, 2001)", "128 bits", "128, 192 ou 256 bits", "Vencedor do concurso do NIST (Daemen e Rijmen). 10, 12 ou 14 rodadas; opera sobre uma matriz de estado de 4 × 4 bytes. Rápido em software e hardware."]
      ]},
      { tipo: "definicoes", itens: [
        ["ECB (livro de códigos eletrônico)", "Cada bloco é cifrado separadamente: blocos iguais geram textos cifrados iguais, e blocos podem ser trocados de lugar sem ser percebido. Inseguro."],
        ["CBC (encadeamento de blocos)", "Cada bloco de texto simples sofre XOR com o bloco cifrado anterior antes de ser cifrado; o primeiro usa um <strong>vetor de inicialização (IV)</strong>. Blocos iguais viram cifrados diferentes."],
        ["Modo de fluxo de cifra (stream)", "Cifra-se o IV repetidamente para gerar um <strong>fluxo de chaves</strong>, que sofre XOR com o texto. Um bit errado no cifrado estraga só 1 bit. Nunca reutilize o par (chave, IV)."],
        ["Modo contador (CTR)", "Cifra-se IV + contador (IV, IV+1, ...) e faz-se XOR com os blocos. Permite acesso aleatório (ex.: arquivos de disco) e paralelismo."]
      ]}
    ]},
    { id: "publica", secao: "8.6–8.7", titulo: "Chave pública e assinaturas digitais", blocos: [
      { tipo: "texto", html: "Proposta por <strong>Diffie e Hellman (1976)</strong>: chaves diferentes para criptografar (E, <strong>pública</strong>) e descriptografar (D, <strong>privada</strong>), com D(E(P)) = P, sendo impossível deduzir D a partir de E. Resolve o problema da <strong>distribuição de chaves</strong>: qualquer um cifra com a chave pública e só o dono decifra. É muito mais lenta que a simétrica, por isso costuma ser usada para trocar uma <strong>chave de sessão</strong> simétrica." },
      { tipo: "formula", titulo: "RSA (Rivest, Shamir, Adleman, 1978)", eq: "n = p·q   z = (p−1)(q−1)   e·d ≡ 1 (mod z)", html: "Escolha dois primos grandes p e q; d primo em relação a z; e tal que e·d mod z = 1. Chave pública (e, n), privada (d, n). Cifrar: <strong>C = P<sup>e</sup> mod n</strong>; decifrar: <strong>P = C<sup>d</sup> mod n</strong>. A segurança vem da dificuldade de <strong>fatorar n</strong>. Outros esquemas: baseados em <strong>logaritmos discretos</strong> (El Gamal, Schnorr) e em <strong>curvas elípticas (ECC)</strong>." },
      { tipo: "definicoes", itens: [
        ["Requisitos de uma assinatura", "(1) O receptor pode verificar a identidade do transmissor; (2) o transmissor não pode repudiar a mensagem depois; (3) o receptor não pode ter forjado a mensagem."],
        ["Assinatura de chave simétrica", "Usa uma autoridade central de confiança (Big Brother, BB) que conhece a chave de todos e atesta as mensagens. Exige confiar em quem vê tudo."],
        ["Assinatura de chave pública", "O transmissor aplica sua chave <strong>privada</strong> à mensagem (ou ao hash) e o receptor verifica com a chave <strong>pública</strong> do transmissor. Problema: se a chave privada vazar ou for trocada, a prova se perde."],
        ["Sumário de mensagens (hash)", "Função que gera um resumo de tamanho fixo: fácil de calcular, impossível de inverter e de achar duas mensagens com o mesmo resumo. Assina-se o hash, que é bem menor e mais rápido. <strong>MD5</strong> e <strong>SHA-1</strong> estão quebrados; hoje usam-se <strong>SHA-2</strong> (SHA-256...) e <strong>SHA-3</strong>."],
        ["Ataque do aniversário", "Com n bits de hash, basta tentar cerca de <strong>2<sup>n/2</sup></strong> mensagens para achar uma colisão (como 23 pessoas bastam para que duas façam aniversário no mesmo dia com probabilidade > 1/2). Por isso hashes precisam de pelo menos 2× os bits desejados de segurança."]
      ]}
    ]},
    { id: "pki", secao: "8.8", titulo: "Gerenciamento de chaves públicas", blocos: [
      { tipo: "texto", html: "Problema: como ter certeza de que uma chave pública é mesmo de quem diz ser? Um atacante no meio poderia trocar a chave (homem no meio). Solução: <strong>certificados</strong>, emitidos por uma <strong>autoridade certificadora (CA)</strong>, que vinculam uma entidade a uma chave pública e são assinados pela CA." },
      { tipo: "definicoes", itens: [
        ["X.509", "Padrão de certificados do ITU. Campos: versão, número de série, algoritmo de assinatura, emissor, período de validade, nome do sujeito, chave pública, assinatura da CA. Usa nomes no formato X.500 (DN)."],
        ["PKI (infraestrutura de chave pública)", "Hierarquia de CAs: a <strong>CA raiz</strong> certifica CAs regionais (RAs), que certificam outras. O conjunto de certificados até a raiz é a <strong>cadeia de confiança</strong> (caminho de certificação). Os navegadores trazem dezenas de <strong>certificados raiz</strong> pré-carregados (<em>âncoras de confiança</em>)."],
        ["Revogação", "Certificados comprometidos são invalidados antes de expirar. A CA publica uma <strong>CRL</strong> (lista de certificados revogados); certificados de vida curta reduzem o problema."]
      ]}
    ]},
    { id: "autenticacao", secao: "8.9", titulo: "Protocolos de autenticação", blocos: [
      { tipo: "texto", html: "<strong>Autenticação</strong> verifica quem é o interlocutor (diferente de <strong>autorização</strong>, que diz o que ele pode fazer). Ao fim, normalmente as partes estabelecem uma <strong>chave de sessão</strong> nova, usada só naquela conversa." },
      { tipo: "definicoes", itens: [
        ["Desafio-resposta com chave compartilhada", "Um lado envia um número aleatório (<strong>nonce</strong>) e o outro devolve esse número cifrado com a chave secreta comum. Versões \"otimizadas\" que juntam mensagens caem no <strong>ataque de reflexão</strong>: o intruso abre uma segunda sessão e faz a vítima responder ao próprio desafio. Regras: o iniciador deve provar quem é primeiro; usar chaves ou desafios diferentes em cada sentido."],
        ["HMAC", "Código de autenticação de mensagem baseado em hash com chave secreta."],
        ["Troca de chaves Diffie-Hellman", "Alice e Bob combinam publicamente n e g (primos grandes). Alice escolhe x secreto e envia g<sup>x</sup> mod n; Bob escolhe y e envia g<sup>y</sup> mod n. Ambos calculam <strong>g<sup>xy</sup> mod n</strong>, a chave compartilhada; um espião não consegue calcular x a partir de g<sup>x</sup> mod n (logaritmo discreto). Vulnerável a <strong>homem no meio</strong> se as mensagens não forem autenticadas."],
        ["Centro de distribuição de chaves (KDC)", "Cada usuário compartilha uma chave só com o KDC, que gera chaves de sessão. Protocolos: <strong>Needham-Schroeder</strong> (com nonces para evitar replay) e <strong>Otway-Rees</strong>."],
        ["Kerberos", "Criado no MIT, baseado em Needham-Schroeder. Três servidores: <strong>AS</strong> (servidor de autenticação: verifica o usuário no login), <strong>TGS</strong> (servidor de concessão de tickets: emite tickets para serviços) e o servidor do serviço. O usuário digita a senha só uma vez (<em>single sign-on</em>); a senha nunca trafega pela rede. Usa marcas de tempo, então exige relógios sincronizados."],
        ["Autenticação com chave pública", "Cada lado cifra nonces com a chave pública do outro (obtida de um diretório ou certificado) e o protocolo termina com uma chave de sessão."]
      ]}
    ]},
    { id: "comunicacao", secao: "8.10", titulo: "Segurança da comunicação: IPsec, VPN e sem fio", blocos: [
      { tipo: "definicoes", itens: [
        ["IPsec", "Segurança na <strong>camada de rede</strong> (IETF); no IPv6 o AH é simplesmente mais um cabeçalho de extensão. Orientado a conexões: a <strong>SA (associação de segurança)</strong> é uma conexão simplex com identificador (SPI). Usa várias chaves e algoritmos negociados entre as partes."],
        ["AH (Authentication Header)", "Garante <strong>integridade e autenticação</strong> (inclusive de partes do cabeçalho IP) e proteção contra replay (número de sequência), mas <strong>não</strong> confidencialidade."],
        ["ESP (Encapsulating Security Payload)", "Oferece <strong>confidencialidade</strong> (criptografia) e integridade (HMAC no final do pacote). Por isso o ESP é o mais usado."],
        ["Modo transporte × modo túnel", "No <strong>transporte</strong>, o cabeçalho IPsec vai logo depois do cabeçalho IP original. No <strong>túnel</strong>, o pacote IP inteiro é encapsulado em um novo pacote IP (ex.: entre dois firewalls), escondendo até os endereços internos e dificultando a <strong>análise de tráfego</strong>."],
        ["VPN (rede privada virtual)", "Rede sobreposta à Internet que simula linhas dedicadas entre filiais, usando túneis criptografados (IPsec entre firewalls, ou TLS/SSL). Mais barata e flexível que linhas alugadas."],
        ["Segurança 802.11", "O <strong>WEP</strong> original era falho. O <strong>802.11i (WPA2)</strong> tem dois cenários: o <strong>corporativo</strong>, com um servidor de autenticação separado (padrões <strong>802.1X</strong> e <strong>EAP</strong>), e o <strong>doméstico</strong>, com uma senha compartilhada. Depois da autenticação, cliente e AP derivam chaves de sessão e cifram com <strong>CCMP</strong> (baseado em AES). O WPA3 é o sucessor."]
      ]}
    ]},
    { id: "emailweb", secao: "8.11–8.12", titulo: "Segurança de e-mail e da Web", blocos: [
      { tipo: "definicoes", itens: [
        ["PGP (Pretty Good Privacy)", "Criado por Phil Zimmermann. Para enviar: calcula o hash da mensagem e o <strong>assina</strong> com a chave privada do remetente; <strong>compacta</strong>; gera uma <strong>chave de sessão</strong> simétrica aleatória e cifra a mensagem com ela; cifra essa chave com a <strong>chave pública do destinatário</strong>; converte para base64. Não usa CAs: confiança em rede (<em>web of trust</em>), com chaves assinadas por conhecidos."],
        ["S/MIME", "Segurança para MIME (IETF): autenticação, integridade, sigilo e não repúdio, com <strong>certificados X.509</strong> e hierarquia de CAs."],
        ["Ameaças à Web", "Desfiguração de sites, DoS, roubo de dados de clientes, falsificação de sites."],
        ["Spoofing de DNS e DNSSEC", "O atacante faz o resolvedor guardar um endereço falso (envenenamento de cache) e desvia os usuários para um site falso. O <strong>DNSSEC</strong> assina os registros: prova de origem, distribuição de chaves públicas e autenticação de transações. Registros novos: <strong>RRSIG</strong> (assinatura), <strong>DNSKEY</strong> (chave pública), DS, NSEC."],
        ["TLS (antes SSL)", "Cria uma conexão segura entre navegador e servidor: negociação de parâmetros, <strong>autenticação do servidor</strong> por certificado (cliente opcional), comunicação secreta e proteção de integridade. Fica entre a aplicação e o TCP. <strong>HTTPS</strong> = HTTP sobre TLS (porta 443). O SSL foi criado pela Netscape e depois padronizado como TLS."],
        ["Código móvel", "Executar código não confiável baixado (JavaScript, extensões). Defesas: <strong>caixa de areia (sandbox)</strong>, que isola o código, e <strong>assinatura de código</strong>, que identifica o autor."]
      ]}
    ]},
    { id: "social", secao: "8.13", titulo: "Questões sociais", blocos: [
      { tipo: "lista", itens: [
        "<strong>Comunicação confidencial e anônima</strong>: <strong>repostadores anônimos</strong> (remailers) e o <strong>roteamento cebola</strong> para navegação anônima: a mensagem é cifrada em camadas, uma para cada nó; cada nó só conhece o anterior e o seguinte, então nenhum sabe ao mesmo tempo a origem e o destino.",
        "<strong>Liberdade de expressão</strong>: censura e bloqueio de sites por governos; <strong>esteganografia</strong> (esconder mensagens dentro de imagens ou áudio, por exemplo nos bits menos significativos dos pixels).",
        "<strong>Direitos autorais</strong>: compartilhamento P2P de conteúdo protegido e leis como a <strong>DMCA</strong> (EUA), que proíbe contornar proteções e criou o procedimento de remoção por notificação."
      ]}
    ]}
  ],
  questoes: [
    { id: "c8q01", tipo: "unica", enunciado: "O que forma a tríade CIA da segurança?",
      opcoes: ["Criptografia, Integridade e Autenticação", "Confidencialidade, Integridade e Disponibilidade", "Controle, Inspeção e Auditoria", "Confidencialidade, Identificação e Autorização"], correta: [1],
      explicacao: "Confidentiality, Integrity, Availability: confidencialidade, integridade e disponibilidade.", ref: "§ 8.1" },
    { id: "c8q02", tipo: "unica", enunciado: "Qual princípio de Saltzer e Schroeder diz que cada componente deve ter apenas o privilégio necessário para sua tarefa?",
      opcoes: ["Economia de mecanismo", "Default seguro", "Menor autoridade (POLA)", "Projeto aberto"], correta: [2],
      explicacao: "POLA: se o componente for comprometido, o atacante ganha o mínimo de privilégios.", ref: "§ 8.1.1" },
    { id: "c8q03", tipo: "unica", enunciado: "Em um SYN scan, como o atacante conclui que uma porta TCP está aberta?",
      opcoes: ["Recebe um RST.", "Recebe um SYN/ACK.", "Não recebe nada.", "Recebe um ICMP time exceeded."], correta: [1],
      explicacao: "SYN/ACK indica porta aberta; RST indica fechada. O atacante nem completa o handshake (meia conexão).", ref: "§ 8.2.1" },
    { id: "c8q04", tipo: "unica", enunciado: "Em um ataque de amplificação/reflexão, o que o atacante faz?",
      opcoes: ["Envia pedidos pequenos com o IP de origem falsificado (o da vítima) a servidores que respondem com dados muito maiores.", "Adivinha a senha do administrador.", "Inunda a tabela MAC de um switch.", "Assina mensagens com a chave privada da vítima."], correta: [0],
      explicacao: "As respostas grandes (ex.: DNS, NTP) vão para a vítima, multiplicando o volume do ataque.", ref: "§ 8.2.4" },
    { id: "c8q05", tipo: "vf", enunciado: "Pela falácia da taxa básica, se ataques são raros e há muitos eventos, mesmo uma pequena taxa de falsos positivos faz a maioria dos alertas de um IDS ser falsa.",
      correta: true,
      explicacao: "Por isso reduzir falsos positivos é essencial para que o IDS continue útil.", ref: "§ 8.3.2" },
    { id: "c8q06", tipo: "unica", enunciado: "O que diz o princípio de Kerckhoffs?",
      opcoes: ["As chaves devem ser públicas e os algoritmos secretos.", "Os algoritmos devem ser públicos; apenas as chaves são secretas.", "Toda cifra pode ser quebrada com tempo suficiente.", "Cada chave deve ser usada uma única vez."], correta: [1],
      explicacao: "A segurança não deve depender do segredo do algoritmo (segurança por obscurantismo).", ref: "§ 8.4.1" },
    { id: "c8q07", tipo: "unica", enunciado: "Por que uma cifra de substituição monoalfabética é fácil de quebrar, mesmo tendo cerca de 4 × 10²⁶ chaves possíveis?",
      opcoes: ["Porque a chave é sempre curta.", "Porque preserva as frequências das letras, permitindo análise de frequência.", "Porque usa XOR.", "Porque é uma cifra de bloco."], correta: [1],
      explicacao: "Letras e digramas comuns do idioma aparecem com a mesma frequência no texto cifrado e revelam a substituição.", ref: "§ 8.4.3" },
    { id: "c8q08", tipo: "multipla", enunciado: "Sobre a chave única (one-time pad), quais afirmações estão corretas?",
      opcoes: ["É inquebrável, pois o texto cifrado não traz informação sobre o texto simples.", "A chave precisa ser tão longa quanto a mensagem e usada só uma vez.", "É muito prática para uso em grande escala.", "A distribuição da chave é um grande problema."], correta: [0, 1, 3],
      explicacao: "É teoricamente perfeita, mas pouco prática: chave enorme, distribuída antes, sensível a perda de sincronismo.", ref: "§ 8.4.5" },
    { id: "c8q09", tipo: "unica", enunciado: "Quais são o tamanho de bloco e os tamanhos de chave do AES?",
      opcoes: ["Bloco de 64 bits; chave de 56 bits", "Bloco de 128 bits; chaves de 128, 192 ou 256 bits", "Bloco de 256 bits; chave de 128 bits", "Bloco variável; chave de 1.024 bits"], correta: [1],
      explicacao: "O AES (Rijndael) usa blocos de 128 bits e 10, 12 ou 14 rodadas conforme a chave. 64/56 bits é o DES.", ref: "§ 8.5.2" },
    { id: "c8q10", tipo: "unica", enunciado: "Qual é o problema do modo ECB (livro de códigos eletrônico)?",
      opcoes: ["É lento demais.", "Blocos de texto simples iguais geram blocos cifrados iguais, e blocos podem ser trocados sem ser percebidos.", "Exige um vetor de inicialização secreto.", "Um bit errado estraga a mensagem inteira."], correta: [1],
      explicacao: "O CBC resolve isso fazendo XOR de cada bloco com o cifrado anterior (e um IV no primeiro).", ref: "§ 8.5.3" },
    { id: "c8q11", tipo: "unica", enunciado: "A segurança do RSA se baseia na dificuldade de:",
      opcoes: ["Calcular logaritmos discretos.", "Fatorar números muito grandes.", "Inverter funções de hash.", "Encontrar colisões em SHA-1."], correta: [1],
      explicacao: "n = p·q é público; achar p e q a partir de n é inviável para números grandes. Diffie-Hellman se baseia em logaritmos discretos.", ref: "§ 8.6.1" },
    { id: "c8q12", tipo: "unica", enunciado: "Com um hash de 64 bits, quantas mensagens o atacante precisa testar, aproximadamente, para achar uma colisão pelo ataque do aniversário?",
      opcoes: ["2⁶⁴", "2³²", "2¹⁶", "64"], correta: [1],
      explicacao: "Pelo paradoxo do aniversário, bastam cerca de 2^(n/2) tentativas: 2³².", ref: "§ 8.7.4" },
    { id: "c8q13", tipo: "unica", enunciado: "Qual é o papel de uma autoridade certificadora (CA)?",
      opcoes: ["Gerar chaves de sessão para cada conexão.", "Emitir certificados assinados que vinculam uma entidade à sua chave pública.", "Guardar as chaves privadas dos usuários.", "Filtrar pacotes na entrada da rede."], correta: [1],
      explicacao: "O certificado (ex.: X.509) é assinado pela CA; quem confia na CA pode confiar na chave. A cadeia termina numa CA raiz.", ref: "§ 8.8.1" },
    { id: "c8q14", tipo: "unica", enunciado: "Na troca de chaves Diffie-Hellman, qual é o valor final compartilhado por Alice (segredo x) e Bob (segredo y)?",
      opcoes: ["gˣ + gʸ mod n", "gˣʸ mod n", "x·y mod n", "(gˣ)/(gʸ) mod n"], correta: [1],
      explicacao: "Alice calcula (gʸ)ˣ e Bob (gˣ)ʸ, ambos iguais a gˣʸ mod n. Sem autenticação, é vulnerável a homem no meio.", ref: "§ 8.9.2" },
    { id: "c8q15", tipo: "unica", enunciado: "No Kerberos, qual servidor emite os tickets para que o usuário acesse os serviços?",
      opcoes: ["AS (servidor de autenticação)", "TGS (servidor de concessão de tickets)", "CA raiz", "KDC do DNS"], correta: [1],
      explicacao: "O AS autentica o usuário no login e entrega um ticket para o TGS; o TGS emite os tickets dos serviços.", ref: "§ 8.9.4" },
    { id: "c8q16", tipo: "unica", enunciado: "No IPsec, qual cabeçalho oferece confidencialidade (criptografia) dos dados?",
      opcoes: ["AH", "ESP", "IKE", "SPI"], correta: [1],
      explicacao: "O AH só oferece integridade e autenticação. O ESP oferece confidencialidade e integridade, por isso é o mais usado.", ref: "§ 8.10.1" },
    { id: "c8q17", tipo: "unica", enunciado: "No modo túnel do IPsec:",
      opcoes: ["O cabeçalho IPsec vai logo depois do cabeçalho IP original, que continua visível.", "O pacote IP inteiro é encapsulado em um novo pacote IP, escondendo inclusive os endereços internos.", "Não há criptografia.", "Só funciona entre dois hosts finais."], correta: [1],
      explicacao: "É usado entre firewalls/gateways (VPNs) e dificulta a análise de tráfego.", ref: "§ 8.10.1" },
    { id: "c8q18", tipo: "multipla", enunciado: "Quais passos o PGP executa para enviar uma mensagem assinada e cifrada?",
      opcoes: ["Assina o hash da mensagem com a chave privada do remetente.", "Cifra a mensagem com uma chave de sessão simétrica aleatória.", "Cifra a chave de sessão com a chave pública do destinatário.", "Pede um certificado a uma CA raiz obrigatoriamente."], correta: [0, 1, 2],
      explicacao: "O PGP também compacta a mensagem. Ele não depende de CAs: usa uma rede de confiança entre usuários.", ref: "§ 8.11.1" },
    { id: "c8q19", tipo: "unica", enunciado: "Qual é a finalidade do DNSSEC?",
      opcoes: ["Criptografar as consultas DNS para esconder o que o usuário acessa.", "Assinar os registros DNS para provar sua origem e impedir spoofing/envenenamento de cache.", "Acelerar a resolução de nomes.", "Substituir os servidores raiz."], correta: [1],
      explicacao: "O DNSSEC dá autenticidade (registros RRSIG, DNSKEY...), não confidencialidade. Para esconder as consultas existem DoT e DoH.", ref: "§ 8.12.2" },
    { id: "c8q20", tipo: "unica", enunciado: "No roteamento cebola, por que nenhum nó sabe ao mesmo tempo a origem e o destino da mensagem?",
      opcoes: ["Porque a mensagem é cifrada em camadas e cada nó só conhece o nó anterior e o seguinte.", "Porque usa só um servidor confiável.", "Porque usa UDP.", "Porque as mensagens não têm endereço."], correta: [0],
      explicacao: "Cada nó remove uma camada de criptografia e descobre só para onde repassar.", ref: "§ 8.13.1" }
  ]
});
