CAPITULOS.push({
  id: "cap7", numero: 7, titulo: "A camada de aplicação", paginas: "393–468",
  introducao: "As aplicações reais da Internet: o DNS (nomes, hierarquia, registros, resolução e privacidade), o correio eletrônico (formatos, MIME, SMTP, IMAP), a Web (HTML, páginas dinâmicas, HTTP/1.1, HTTP/2, HTTP/3, cookies e rastreamento), streaming de áudio e vídeo (compressão, DASH, VoIP) e a entrega de conteúdo (cache, CDNs e P2P).",
  topicos: [
    { id: "dns", secao: "7.1.1–7.1.3", titulo: "DNS: visão geral e espaço de nomes", blocos: [
      { tipo: "texto", html: "No começo da ARPANET havia um único arquivo <code>hosts.txt</code> com todos os nomes e endereços, baixado toda noite. Com milhões de máquinas isso ficou inviável e surgiu o <strong>DNS (Domain Name System)</strong>, RFCs 1034 e 1035: um <strong>esquema hierárquico de nomes</strong> implementado como um <strong>banco de dados distribuído</strong>. Ele mapeia nomes em endereços IP e também é usado para e-mail, balanceamento de carga e CDNs." },
      { tipo: "lista", titulo: "Processo de pesquisa", ordenada: true, itens: [
        "A aplicação chama o <strong>stub resolver</strong> (biblioteca local) com o nome.",
        "O stub envia uma consulta (normalmente <strong>UDP, porta 53</strong>) ao <strong>resolvedor recursivo local</strong> (do ISP ou um público).",
        "O resolvedor recursivo faz consultas <strong>iterativas</strong>: pergunta a um servidor raiz, que indica o servidor do TLD (ex.: <code>.edu</code>), que indica o servidor <strong>autorizado</strong> do domínio, que finalmente responde.",
        "A resposta volta ao stub e fica em <strong>cache</strong> (resolvedor e host) pelo tempo indicado no <strong>TTL</strong> do registro."
      ]},
      { tipo: "definicoes", itens: [
        ["Consulta recursiva", "O servidor consultado se encarrega de achar a resposta completa e devolvê-la."],
        ["Consulta iterativa", "O servidor responde com a resposta, se souber, ou com a indicação do próximo servidor a perguntar."],
        ["Hierarquia", "Árvore com a <strong>raiz</strong> no topo; abaixo, os domínios de nível superior (<strong>TLDs</strong>): <strong>genéricos</strong> (com, edu, gov, org, net...) e de <strong>países</strong> (br, jp, uk — cerca de 200). Cada domínio controla a criação dos seus subdomínios. Nomes são lidos da folha para a raiz (ex.: <code>cs.uchicago.edu</code>)."],
        ["Nomes", "Insensíveis a maiúsculas; cada componente até 63 caracteres; nome completo até 255. Nome absoluto termina com ponto."],
        ["ICANN", "Administra a raiz e os TLDs. Os nomes são vendidos por <strong>registradores</strong>."],
        ["Zonas", "O espaço de nomes é dividido em <strong>zonas</strong> que não se sobrepõem, cada uma com servidores de nomes (um primário e secundários)."],
        ["Servidores raiz", "Existem <strong>13</strong> (a.root-servers.net até m.root-servers.net), cada um replicado em muitos locais e alcançado por <strong>anycast</strong>."]
      ]}
    ]},
    { id: "registros", secao: "7.1.4–7.1.8", titulo: "DNS: registros, resolução e privacidade", blocos: [
      { tipo: "texto", html: "Cada domínio tem <strong>registros de recursos</strong> com cinco campos: <code>nome, TTL, classe (IN), tipo, valor</code>." },
      { tipo: "tabela", cabecalho: ["Tipo", "Significado", "Valor"], linhas: [
        ["SOA", "Início de autoridade", "Parâmetros da zona (servidor primário, e-mail do responsável, número de série, timers)"],
        ["A", "Endereço IPv4 de um host", "Inteiro de 32 bits"],
        ["AAAA", "Endereço IPv6 de um host", "Inteiro de 128 bits"],
        ["MX", "Troca de mensagens (e-mail)", "Prioridade e nome do servidor que recebe e-mail do domínio"],
        ["NS", "Servidor de nomes", "Nome de um servidor do domínio"],
        ["CNAME", "Nome canônico", "Apelido: aponta para outro nome"],
        ["PTR", "Ponteiro", "Apelido para um endereço IP: usado na <strong>pesquisa reversa</strong> (IP → nome)"],
        ["SPF", "Política de envio", "Quais máquinas podem enviar e-mail pelo domínio (contra falsificação)"],
        ["SRV", "Serviço", "Host e porta que oferecem um serviço"],
        ["TXT", "Texto", "Texto ASCII descritivo"]
      ]},
      { tipo: "lista", itens: [
        "Registros <strong>glue</strong>: endereços (A) de servidores de nomes incluídos na zona pai para evitar dependência circular.",
        "O <strong>ID de transação</strong> de 16 bits nas consultas era fácil de adivinhar, o que facilita o <strong>envenenamento de cache</strong> (ver cap. 8). Hoje se aleatoriza também a porta de origem.",
        "Ferramentas práticas: <code>dig</code> e <code>nslookup</code>.",
        "<strong>Privacidade</strong>: as consultas iam em texto claro e mostram o que o usuário acessa. Respostas: <strong>minimização do QNAME</strong> (mandar a cada servidor só a parte do nome que ele precisa), <strong>DNS sobre TLS (DoT)</strong> e <strong>DNS sobre HTTPS (DoH)</strong>, que criptografam a consulta até o resolvedor. Isso concentra as consultas em poucos resolvedores públicos (centralização).",
        "<strong>Disputa por nomes</strong>: <em>cybersquatting</em> (registrar o nome de outra marca para revender), <em>typosquatting</em> e brigas por domínios valiosos."
      ]}
    ]},
    { id: "email", secao: "7.2", titulo: "Correio eletrônico", blocos: [
      { tipo: "texto", html: "Arquitetura com dois tipos de componentes: <strong>agentes do usuário (UA)</strong>, programas para ler, compor e responder (ou webmail), e <strong>agentes de transferência de mensagens (MTA)</strong>, servidores que levam as mensagens da origem ao destino. As mensagens ficam em <strong>caixas de correio</strong> no servidor. Distingue-se o <strong>envelope</strong> (usado para entrega) do <strong>conteúdo</strong> (cabeçalho + corpo)." },
      { tipo: "tabela", titulo: "Cabeçalhos da RFC 5322", cabecalho: ["Cabeçalho", "Significado"], linhas: [
        ["To: / Cc: / Bcc:", "Destinatários principais / cópia / cópia oculta"],
        ["From: / Sender:", "Quem escreveu / quem efetivamente enviou"],
        ["Received:", "Linha acrescentada por cada MTA no caminho (rastro)"],
        ["Return-Path:", "Caminho de volta ao remetente"],
        ["Date:, Reply-To:, Message-Id:, In-Reply-To:, Subject:", "Data, para onde responder, identificador único, mensagem respondida, assunto"]
      ]},
      { tipo: "definicoes", itens: [
        ["MIME", "Multipurpose Internet Mail Extensions: permite mensagens com acentos, outros alfabetos, anexos binários, imagens e várias partes. Cabeçalhos: <code>MIME-Version</code>, <code>Content-Type</code> (tipo/subtipo, ex.: <code>text/html</code>, <code>image/jpeg</code>, <code>multipart/mixed</code>, <code>multipart/alternative</code>), <code>Content-Transfer-Encoding</code> (ex.: <strong>base64</strong>: 24 bits viram 4 caracteres de 6 bits; quoted-printable)."],
        ["SMTP", "Simple Mail Transfer Protocol (RFC 5321). Conexão <strong>TCP na porta 25</strong>; comandos em texto: <code>HELO</code>/<code>EHLO</code>, <code>MAIL FROM</code>, <code>RCPT TO</code>, <code>DATA</code> (termina com uma linha só com ponto), <code>QUIT</code>. Respostas com códigos numéricos (ex.: 250 OK). O ESMTP (<code>EHLO</code>) traz extensões como AUTH, STARTTLS e 8BITMIME."],
        ["Submissão de e-mail", "O UA envia ao seu servidor pela <strong>porta 587</strong> (submissão), com autenticação. Depois o MTA do remetente procura o <strong>registro MX</strong> do domínio de destino e entrega por SMTP."],
        ["Entrega final: IMAP", "IMAP (RFC 3501, porta 143): o usuário acessa e gerencia as mensagens que <strong>continuam no servidor</strong>, com pastas, buscas e vários dispositivos. O antigo <strong>POP3</strong> baixava as mensagens para o computador."],
        ["Webmail", "A interface é uma página Web; o servidor fala SMTP com outros servidores e HTTP com o navegador."]
      ]},
      { tipo: "alerta", html: "O SMTP original não autentica o remetente: o campo <code>MAIL FROM</code> pode ser falso, o que facilita o spam. Mecanismos como SPF e DKIM ajudam a verificar a origem." }
    ]},
    { id: "web", secao: "7.3.1–7.3.3", titulo: "A Web: arquitetura e páginas", blocos: [
      { tipo: "texto", html: "A Web (Tim Berners-Lee, CERN, 1989) é um sistema de <strong>páginas</strong> ligadas por <strong>hiperlinks</strong>. O <strong>navegador</strong> busca a página no servidor e a exibe; uma página típica tem muitos <strong>objetos</strong> (imagens, scripts, folhas de estilo), vindos de vários servidores." },
      { tipo: "definicoes", itens: [
        ["URL", "Identifica uma página: <strong>protocolo (esquema)</strong> + <strong>nome DNS do servidor</strong> + <strong>caminho</strong>. Ex.: <code>https://www.phdcomics.com/comics.php</code>. Outros esquemas: <code>ftp</code>, <code>file</code>, <code>mailto</code>, <code>rtsp</code>, <code>sip</code>. URLs são um tipo de <strong>URI</strong>."],
        ["Tipo MIME", "O servidor informa o tipo do conteúdo; o navegador decide se mostra, se usa um <em>plug-in</em> ou um programa auxiliar."],
        ["Lado servidor", "Passos do servidor: aceitar conexão TCP, obter o caminho, buscar o arquivo (com <strong>cache</strong> em memória), enviar, liberar. Servidores usam vários processos/threads e várias etapas (resolver nome, controle de acesso, log)."],
        ["Páginas estáticas", "Arquivos <strong>HTML</strong> (com CSS para o estilo) iguais para todos. HTML5 trouxe áudio, vídeo e gráficos embutidos."],
        ["Páginas dinâmicas no servidor", "Geradas por programas no servidor, com bancos de dados: CGI, <strong>PHP</strong>, JSP, ASP.NET. Base do comércio eletrônico e da busca."],
        ["Páginas dinâmicas no cliente", "<strong>JavaScript</strong> rodando no navegador: muda a página sem recarregar. Com <strong>AJAX</strong> (JavaScript + XML/JSON assíncronos) e o DOM, viram aplicações completas no navegador (ex.: webmail, mapas)."]
      ]}
    ]},
    { id: "http", secao: "7.3.4", titulo: "HTTP e HTTPS", blocos: [
      { tipo: "texto", html: "O <strong>HTTP</strong> é um protocolo simples de <strong>solicitação-resposta</strong>, com cabeçalhos em ASCII, normalmente sobre <strong>TCP na porta 80</strong>. O <strong>HTTPS</strong> é HTTP sobre <strong>TLS</strong> (porta 443). O HTTP/3 roda sobre <strong>QUIC/UDP</strong>." },
      { tipo: "tabela", titulo: "Evolução das versões", cabecalho: ["Versão", "Características"], linhas: [
        ["HTTP/1.0", "Uma conexão TCP para cada objeto: muito handshake e partida lenta repetidos."],
        ["HTTP/1.1", "<strong>Conexões persistentes</strong> (reutilizar a conexão para vários objetos) e <strong>pipelining</strong> (enviar várias solicitações sem esperar as respostas). Ainda há bloqueio de cabeça de fila."],
        ["HTTP/2 (2015)", "Baseado no SPDY do Google. Formato <strong>binário</strong>, várias solicitações <strong>multiplexadas</strong> em uma conexão (fluxos), <strong>compactação de cabeçalhos</strong>, prioridades e <strong>server push</strong>. Na prática, sempre com TLS."],
        ["HTTP/3", "Sobre <strong>QUIC</strong>: fluxos independentes eliminam o bloqueio de cabeça de fila do TCP e o estabelecimento com segurança é mais rápido."]
      ]},
      { tipo: "tabela", titulo: "Métodos", cabecalho: ["Método", "Descrição"], linhas: [
        ["GET", "Ler uma página"],
        ["HEAD", "Ler só o cabeçalho"],
        ["POST", "Enviar dados à página (formulário)"],
        ["PUT", "Gravar a página"],
        ["DELETE", "Remover a página"],
        ["TRACE", "Ecoar a solicitação recebida"],
        ["CONNECT", "Conectar por um proxy"],
        ["OPTIONS", "Consultar opções da página"]
      ]},
      { tipo: "tabela", titulo: "Códigos de status", cabecalho: ["Grupo", "Significado", "Exemplos"], linhas: [
        ["1xx", "Informação", "100 = o servidor aceita tratar a solicitação"],
        ["2xx", "Sucesso", "200 = OK; 204 = sem conteúdo"],
        ["3xx", "Redirecionamento", "301 = movida permanentemente; 304 = página em cache ainda válida"],
        ["4xx", "Erro do cliente", "403 = proibida; 404 = não encontrada"],
        ["5xx", "Erro do servidor", "500 = erro interno; 503 = tente de novo depois"]
      ]},
      { tipo: "definicoes", itens: [
        ["Cabeçalhos importantes", "<code>Host</code> (obrigatório no 1.1: permite vários sites no mesmo IP), <code>User-Agent</code>, <code>Accept</code>, <code>Cookie</code>/<code>Set-Cookie</code>, <code>Content-Type</code>, <code>Last-Modified</code>, <code>Expires</code>, <code>Cache-Control</code>, <code>ETag</code>, <code>If-Modified-Since</code>, <code>If-None-Match</code>, <code>Location</code> (redirecionamento)."],
        ["Cache HTTP", "Duas estratégias: <strong>validação de página</strong> pela validade (<code>Expires</code>, <code>Cache-Control</code>), sem contatar o servidor; e <strong>GET condicional</strong>: pergunta ao servidor se a cópia ainda vale (<code>If-Modified-Since</code> / <code>If-None-Match</code> com ETag); se sim, a resposta é <strong>304 Not Modified</strong>, sem o corpo."],
        ["Cookies", "O HTTP não tem estado. O servidor manda <code>Set-Cookie</code> com um pequeno texto (domínio, caminho, conteúdo, validade, seguro); o navegador o devolve em cada solicitação àquele domínio. Usados para sessão, carrinho de compras, preferências e rastreamento. <strong>Cookies de sessão</strong> somem ao fechar; <strong>persistentes</strong> têm data de expiração."]
      ]}
    ]},
    { id: "privacidade", secao: "7.3.5", titulo: "Privacidade na Web", blocos: [
      { tipo: "lista", itens: [
        "<strong>Cookies de terceiros</strong>: objetos de outros domínios (anúncios, rastreadores, botões de redes sociais) embutidos na página permitem a uma empresa seguir o usuário por muitos sites.",
        "<strong>Pixels de rastreamento</strong> (web beacons): imagens invisíveis de 1×1 cujo carregamento avisa o rastreador.",
        "<strong>Identificação de navegador (fingerprinting)</strong>: combinar características do navegador e do dispositivo para identificar o usuário sem cookies. A <strong>identificação de tela</strong> (canvas) usa diferenças na forma como cada dispositivo desenha gráficos HTML. Muito difícil de bloquear.",
        "Bloquear cookies e scripts protege, mas pode quebrar a funcionalidade dos sites."
      ]}
    ]},
    { id: "midia", secao: "7.4", titulo: "Streaming de áudio e vídeo", blocos: [
      { tipo: "definicoes", itens: [
        ["Áudio digital", "Um <strong>ADC</strong> (conversor analógico-digital) amostra o sinal; pelo teorema de Nyquist basta amostrar a <strong>2f</strong>, onde f é a maior frequência presente. O <strong>DAC</strong> faz o caminho inverso. A quantização gera <strong>ruído de quantização</strong>. Ex.: telefonia PCM usa 8.000 amostras/s × 8 bits = 64 kbps."],
        ["Compressão de áudio", "Codificação de forma de onda ou <strong>perceptiva</strong> (psicoacústica): remove o que o ouvido não percebe, como sons mascarados por outros (<strong>mascaramento de frequência</strong> e <strong>temporal</strong>). Ex.: MP3, AAC."],
        ["Vídeo digital", "Sequência de quadros, cada um uma grade de pixels: 1280 × 720 (720p), 1920 × 1080 (1080p, HD), 3840 × 2160 (4K), 7680 × 4320 (8K), normalmente com 24 bits por pixel (8 por cor). Sem compressão a taxa seria enorme: 720p a 30 quadros/s já passaria de 600 Mbps."],
        ["JPEG", "Compressão de imagem com perda: converte RGB em luminância e crominância (com <strong>subamostragem</strong> da crominância), aplica a <strong>DCT</strong> em blocos de 8×8, <strong>quantiza</strong> (onde está a perda), codifica as diferenças e usa codificação de comprimento de sequência e de Huffman."],
        ["MPEG / H.264 / H.265", "Explora a redundância entre quadros: <strong>quadros I</strong> (intra: imagem completa, como JPEG), <strong>quadros P</strong> (preditivos: diferenças em relação ao quadro anterior, com <strong>vetores de movimento</strong> por macrobloco) e <strong>quadros B</strong> (bidirecionais: usam quadros anteriores e posteriores)."]
      ]},
      { tipo: "lista", titulo: "Streaming de mídia armazenada", itens: [
        "Baixar o arquivo inteiro antes de tocar é lento; o <strong>media player</strong> toca enquanto baixa, com um <strong>buffer</strong> que absorve variações. Tarefas do player: gerenciar a interface, tratar erros de transmissão, descomprimir, eliminar jitter e descriptografar.",
        "Erros: FEC (pacotes de paridade) e <strong>intercalação</strong> (amostras alternadas em pacotes diferentes, para uma perda virar pequenas lacunas).",
        "<strong>DASH</strong> (Dynamic Adaptive Streaming over HTTP) e <strong>HLS</strong>: o vídeo é codificado em várias resoluções/taxas e dividido em pequenos <strong>segmentos</strong>; um arquivo de <strong>manifesto</strong> lista as versões. O player escolhe, segmento a segmento, a qualidade que a conexão aguenta (taxa adaptativa), via HTTP comum."
      ]},
      { tipo: "lista", titulo: "Streaming em tempo real e VoIP", itens: [
        "<strong>Ao vivo</strong>: rádio e TV pela Internet, transmissões de eventos; usa buffer pequeno e, muitas vezes, a mesma técnica de segmentos HTTP.",
        "<strong>Tempo real interativo</strong> (voz sobre IP, videoconferência): a latência precisa ser baixa (idealmente menos de ~150 ms em um sentido). Usa RTP/UDP, buffer de jitter pequeno e QoS quando possível.",
        "<strong>H.323</strong> (ITU, pilha completa e complexa, com gatekeeper) × <strong>SIP</strong> (IETF, protocolo de sinalização em texto, parecido com HTTP: métodos INVITE, ACK, BYE, REGISTER...). O SIP só estabelece a sessão; a mídia vai por RTP, com SDP para descrever a sessão. Skype e FaceTime são sistemas importantes, mas fechados."
      ]}
    ]},
    { id: "conteudo", secao: "7.5", titulo: "Entrega de conteúdo: data centers, CDNs e P2P", blocos: [
      { tipo: "texto", html: "A maior parte do tráfego da Internet hoje é <strong>vídeo</strong>, e a popularidade dos conteúdos segue a <strong>lei de Zipf</strong>: poucos itens muito populares e uma longa cauda de itens pouco acessados. A Internet passou a ser centrada em conteúdo." },
      { tipo: "definicoes", itens: [
        ["Parques de servidores (server farms)", "Muitos servidores vistos como um só site. O balanceamento é feito por DNS (cada consulta recebe um IP diferente) ou por um <strong>front end</strong> (switch ou balanceador) que distribui as solicitações."],
        ["Proxies Web", "Cache compartilhado perto dos usuários (ex.: na empresa ou no ISP): se o objeto estiver no cache, não precisa ir ao servidor original. Ajuda menos com conteúdos dinâmicos e com a longa cauda."],
        ["CDN (rede de entrega de conteúdo)", "O provedor espalha cópias do conteúdo em <strong>nós de borda</strong> pelo mundo, numa árvore de distribuição. O cliente é direcionado ao nó mais próximo principalmente por <strong>redirecionamento DNS</strong>: o servidor DNS da CDN responde com o IP de um nó perto do resolvedor do cliente. As páginas do provedor apontam para nomes da CDN (ex.: Akamai). Também se usa anycast."],
        ["Redes peer-to-peer (P2P)", "Os próprios usuários compartilham conteúdo: a capacidade de distribuição cresce com o número de participantes. <strong>BitTorrent</strong>: o arquivo é dividido em <strong>pedaços (chunks)</strong>; um arquivo <em>.torrent</em> indica o <strong>tracker</strong> que lista os pares do <strong>enxame (swarm)</strong>; quem tem o arquivo inteiro é <em>seeder</em>. A política <strong>tit-for-tat</strong> dá preferência a quem também envia, combatendo os <em>free-riders</em> (aproveitadores)."],
        ["Gnutella e DHT", "O Gnutella buscava conteúdo por inundação (\"fofoca\"), que não escalava, e sofria com <em>free-riders</em> (70% dos usuários não contribuíam) e conteúdo falso. Isso inspirou as <strong>DHTs (tabelas hash distribuídas)</strong>: a pesquisa é roteada pelo valor hash até o par responsável por aquela parte do espaço de busca. Usadas no eDonkey e no BitTorrent (para rastrear pares sem tracker central)."],
        ["Evolução da Internet", "De uma hierarquia de ISPs para uma rede achatada, com grandes provedores de conteúdo e nuvem ligados diretamente aos ISPs de acesso em IXPs e com caches dentro das próprias redes dos ISPs."]
      ]}
    ]}
  ],
  questoes: [
    { id: "c7q01", tipo: "unica", enunciado: "Qual tipo de registro DNS indica o servidor que recebe e-mails de um domínio?",
      opcoes: ["A", "CNAME", "MX", "NS"], correta: [2],
      explicacao: "MX (mail exchange) dá a prioridade e o nome do servidor de e-mail. A = endereço IPv4; CNAME = apelido; NS = servidor de nomes.", ref: "§ 7.1.4" },
    { id: "c7q02", tipo: "unica", enunciado: "Qual registro DNS é usado na pesquisa reversa, de um endereço IP para um nome?",
      opcoes: ["PTR", "AAAA", "SOA", "SRV"], correta: [0],
      explicacao: "O PTR aponta de um endereço para um nome. AAAA guarda endereços IPv6.", ref: "§ 7.1.4" },
    { id: "c7q03", tipo: "unica", enunciado: "Em uma consulta iterativa, o que um servidor DNS que não sabe a resposta devolve?",
      opcoes: ["Um erro.", "A indicação (referência) do próximo servidor a ser consultado.", "A resposta completa, após consultar outros servidores por conta própria.", "O endereço do servidor raiz sempre."], correta: [1],
      explicacao: "Na consulta recursiva o servidor busca a resposta completa; na iterativa ele só aponta o próximo servidor. O resolvedor local normalmente faz as iterativas.", ref: "§ 7.1.2" },
    { id: "c7q04", tipo: "vf", enunciado: "Existem 13 servidores raiz do DNS, mas cada um é replicado em muitos lugares e alcançado por anycast.",
      correta: true,
      explicacao: "São de a.root-servers.net a m.root-servers.net, com muitas instâncias espalhadas pelo mundo.", ref: "§ 7.1.4" },
    { id: "c7q05", tipo: "multipla", enunciado: "Quais técnicas melhoram a privacidade do DNS?",
      opcoes: ["Minimização do QNAME.", "DNS sobre TLS (DoT).", "DNS sobre HTTPS (DoH).", "Aumentar o TTL dos registros para 1 ano."], correta: [0, 1, 2],
      explicacao: "Minimizar o QNAME reduz o que cada servidor vê; DoT e DoH criptografam as consultas. O TTL não tem relação com privacidade.", ref: "§ 7.1.7" },
    { id: "c7q06", tipo: "unica", enunciado: "Qual é a função do MIME no correio eletrônico?",
      opcoes: ["Transferir mensagens entre servidores.", "Permitir conteúdos além de texto ASCII simples: acentos, anexos binários, imagens e várias partes.", "Autenticar o remetente.", "Baixar mensagens do servidor para o cliente."], correta: [1],
      explicacao: "O MIME define cabeçalhos como Content-Type e Content-Transfer-Encoding (ex.: base64).", ref: "§ 7.2.3" },
    { id: "c7q07", tipo: "unica", enunciado: "Qual protocolo transfere e-mails entre servidores e em qual porta TCP?",
      opcoes: ["IMAP, porta 143", "POP3, porta 110", "SMTP, porta 25", "HTTP, porta 80"], correta: [2],
      explicacao: "SMTP na porta 25 entre MTAs. A submissão do cliente ao seu servidor usa a porta 587; IMAP é para ler as mensagens no servidor.", ref: "§ 7.2.4" },
    { id: "c7q08", tipo: "unica", enunciado: "Qual é a principal diferença do IMAP em relação ao antigo POP3?",
      opcoes: ["O IMAP envia e-mails; o POP3 recebe.", "No IMAP as mensagens continuam no servidor, com pastas e acesso de vários dispositivos; o POP3 baixava as mensagens para o computador.", "O IMAP só funciona em webmail.", "Não há diferença."], correta: [1],
      explicacao: "O IMAP gerencia a caixa de correio no servidor; isso combina com o uso em vários dispositivos.", ref: "§ 7.2.5" },
    { id: "c7q09", tipo: "unica", enunciado: "Qual recurso do HTTP/1.1 evita abrir uma nova conexão TCP para cada objeto da página?",
      opcoes: ["Cookies", "Conexões persistentes", "Server push", "Códigos de status 3xx"], correta: [1],
      explicacao: "Com conexões persistentes, vários objetos usam a mesma conexão, evitando repetir o handshake e a partida lenta. Server push é do HTTP/2.", ref: "§ 7.3.4" },
    { id: "c7q10", tipo: "multipla", enunciado: "Quais são características do HTTP/2?",
      opcoes: ["Formato binário.", "Várias solicitações multiplexadas em uma única conexão.", "Compactação de cabeçalhos.", "Roda sobre QUIC/UDP."], correta: [0, 1, 2],
      explicacao: "Rodar sobre QUIC é característica do HTTP/3. O HTTP/2 roda sobre TCP (com TLS na prática).", ref: "§ 7.3.4" },
    { id: "c7q11", tipo: "unica", enunciado: "Um navegador faz um GET condicional com If-Modified-Since e a página não mudou. Qual código o servidor devolve?",
      opcoes: ["200 OK", "301 Moved Permanently", "304 Not Modified", "404 Not Found"], correta: [2],
      explicacao: "304 indica que a cópia em cache ainda vale; o corpo não é enviado, economizando banda.", ref: "§ 7.3.4" },
    { id: "c7q12", tipo: "unica", enunciado: "Para que servem os cookies no HTTP?",
      opcoes: ["Para criptografar a conexão.", "Para guardar estado entre solicitações, já que o HTTP não tem estado (sessão, carrinho, preferências, rastreamento).", "Para comprimir as páginas.", "Para escolher a versão do HTTP."], correta: [1],
      explicacao: "O servidor envia Set-Cookie e o navegador devolve o cookie nas solicitações seguintes àquele domínio.", ref: "§ 7.3.4" },
    { id: "c7q13", tipo: "unica", enunciado: "Qual técnica de rastreamento é considerada muito difícil de bloquear por não depender de cookies?",
      opcoes: ["Cookies de sessão", "Identificação de navegador (fingerprinting), como a identificação de tela", "Cookies de primeira parte", "Cabeçalho Host"], correta: [1],
      explicacao: "Combinando características do navegador e do dispositivo, é possível identificar o usuário mesmo sem guardar nada nele.", ref: "§ 7.3.5" },
    { id: "c7q14", tipo: "unica", enunciado: "Em um vídeo MPEG, qual tipo de quadro é codificado de forma independente, como uma imagem JPEG?",
      opcoes: ["Quadro I", "Quadro P", "Quadro B", "Macrobloco"], correta: [0],
      explicacao: "Quadros I (intra) são completos e servem de ponto de acesso. P usa diferenças em relação ao anterior e B usa anteriores e posteriores.", ref: "§ 7.4.2" },
    { id: "c7q15", tipo: "unica", enunciado: "Como funciona o DASH (streaming adaptativo sobre HTTP)?",
      opcoes: ["O servidor envia o vídeo por UDP numa taxa fixa.", "O vídeo é codificado em várias qualidades e dividido em segmentos; um manifesto lista as versões e o player escolhe, segmento a segmento, a qualidade que a conexão aguenta.", "O vídeo é sempre baixado inteiro antes de tocar.", "Usa RTP com retransmissão."], correta: [1],
      explicacao: "Como usa HTTP comum, aproveita caches e CDNs e se adapta à largura de banda disponível.", ref: "§ 7.4.3" },
    { id: "c7q16", tipo: "unica", enunciado: "Qual é o mecanismo mais comum que uma CDN usa para direcionar o cliente ao nó de borda mais próximo?",
      opcoes: ["Redirecionamento HTTP 404.", "Redirecionamento DNS: o servidor de nomes da CDN responde com o IP de um nó perto do cliente.", "Tunelamento IPv6.", "Inundação."], correta: [1],
      explicacao: "Os nomes nas páginas apontam para o DNS da CDN, que escolhe o nó de acordo com a localização do resolvedor do cliente.", ref: "§ 7.5.3" },
    { id: "c7q17", tipo: "unica", enunciado: "No BitTorrent, qual é o objetivo da política tit-for-tat?",
      opcoes: ["Encontrar o tracker.", "Dar preferência a pares que também enviam dados, desestimulando os aproveitadores (free-riders).", "Criptografar os pedaços.", "Escolher o pedaço mais raro."], correta: [1],
      explicacao: "Quem colabora com upload recebe mais; quem só baixa é atendido com menor prioridade.", ref: "§ 7.5.4" },
    { id: "c7q18", tipo: "unica", enunciado: "Qual problema do Gnutella motivou a criação das DHTs (tabelas hash distribuídas)?",
      opcoes: ["A falta de criptografia.", "A busca por inundação (fofoca), que não escalava: o número de mensagens explodia com o número de participantes.", "O uso de servidores centrais caros.", "A incompatibilidade com o IPv6."], correta: [1],
      explicacao: "Nas DHTs a consulta é roteada pelo valor hash até o par responsável, sem inundar a rede.", ref: "§ 7.5.4" }
  ]
});
