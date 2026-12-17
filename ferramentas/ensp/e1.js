// eNSP Pro — introdução + labs 1 a 5 (fonte: HCIA-Datacom V2.0 Lab Guide, eNSP Pro)
const T = (pt, en) => ({ tipo: 'texto', html: L(pt, en) });
const A = (pt, en) => ({ tipo: 'alerta', html: L(pt, en) });
const C = (tpt, ten, codigo) => ({ tipo: 'codigo', titulo: L(tpt, ten), codigo });
const LI = (tpt, ten, itens, ordenada) => ({ tipo: 'lista', ...(tpt ? { titulo: L(tpt, ten) } : {}), itens, ...(ordenada ? { ordenada: true } : {}) });
const P = (id, pt, en, blocos) => ({ id, titulo: L(pt, en), blocos });
const NIVEL = { b: L('Básico', 'Basic'), i: L('Intermediário', 'Intermediate'), a: L('Avançado', 'Advanced') };
const CONFIRMAR = L('a confirmar na sua versão', 'to be confirmed in your version');

const fontes = [
  { titulo: L('HCIA-Datacom V2.0 Lab Guide (eNSP Pro) — material/HCIA-Datacom-V2-0-Lab-Guide-ENSP-Pro.pdf', 'HCIA-Datacom V2.0 Lab Guide (eNSP Pro) — material/HCIA-Datacom-V2-0-Lab-Guide-ENSP-Pro.pdf'), url: '' },
  { titulo: L('Huawei Info-Finder: What Is eNSP Pro? How Do I Download and Install eNSP Pro?', 'Huawei Info-Finder: What Is eNSP Pro? How Do I Download and Install eNSP Pro?'), url: 'https://info.support.huawei.com/info-finder/encyclopedia/en/eNSP+Pro.html' },
  { titulo: L('Huawei Enterprise Support: eNSP Pro (documentação e download de software)', 'Huawei Enterprise Support: eNSP Pro (documentation and software download)'), url: 'https://support.huawei.com/enterprise/en/training-and-certification-service/ensp-pro-pid-260215817' }
];

const intro = {
  id: 'intro',
  titulo: L('Primeiros passos no eNSP Pro', 'Getting started with eNSP Pro'),
  nivel: NIVEL.b,
  cap: 'cap03',
  objetivo: L('Entender o que é o eNSP Pro, como acessá-lo, montar uma topologia (sandbox), ligar e iniciar dispositivos, entrar na CLI e salvar o trabalho, antes de começar os labs.',
    'Understand what eNSP Pro is, how to access it, build a topology (sandbox), connect and start devices, open the CLI and save your work, before starting the labs.'),
  topologia: [
    T('O Lab Guide foi escrito para o simulador <strong>eNSP Pro V100R002C10SPC001</strong>. Os labs usam estes tipos de dispositivo:',
      'The Lab Guide was written for the <strong>eNSP Pro V100R002C10SPC001</strong> simulator. The labs use these device types:'),
    { tipo: 'tabela', cabecalho: [L('Dispositivo no eNSP Pro', 'Device in eNSP Pro'), L('Papel nos labs', 'Role in the labs'), L('Interfaces usadas', 'Interfaces used')], linhas: [
      ['ENSP-AR', L('Roteador (R1, R2...)', 'Router (R1, R2...)'), 'GE0/0/x'],
      ['ENSP-LSW', L('Switch (S1, S2..., Core1, ACC1...); também simula terminais com interfaces em modo L3', 'Switch (S1, S2..., Core1, ACC1...); also simulates terminals with interfaces in L3 mode'), 'GE1/0/x'],
      ['ENSP-AC', L('Controlador WLAN (WAC1)', 'WLAN controller (WAC1)'), 'GE0/0/x'],
      ['ENSP-AP', L('Ponto de acesso (AP1)', 'Access point (AP1)'), 'GE0/0/x'],
      ['STA / PC', L('Terminais', 'Terminals'), '—']
    ]},
    A('Diferença em relação ao material de treinamento: nos exemplos teóricos aparecem interfaces como GE0/0/0 e GE1/0/0; no Lab Guide os roteadores começam em <strong>GE0/0/1</strong> e os switches ENSP-LSW em <strong>GE1/0/1</strong>. Siga sempre os nomes do Lab Guide quando estiver no simulador. A coluna “Interfaces usadas” foi deduzida dos comandos dos labs (no AC/AP, confira na sua topologia).',
      'Difference from the training material: the theory examples show interfaces such as GE0/0/0 and GE1/0/0; in the Lab Guide routers start at <strong>GE0/0/1</strong> and ENSP-LSW switches at <strong>GE1/0/1</strong>. Always follow the Lab Guide names in the simulator. The “Interfaces used” column was deduced from the lab commands (for the AC/AP, check your topology).')
  ],
  passos: [
    P('o-que-e', 'O que é o eNSP Pro', 'What eNSP Pro is', [
      T('O eNSP Pro é o simulador de dispositivos da linha de produtos de comunicação de dados da Huawei, para treinar e praticar a CLI. Segundo a Huawei, existe em duas edições:',
        'eNSP Pro is the device simulator from Huawei’s data communication product line, used to train and practice the CLI. According to Huawei it comes in two editions:'),
      LI(null, null, [
        L('<strong>Cloud</strong>: sem instalação; parceiros certificados reservam o laboratório pela página “Online Simulator” da comunidade O3.', '<strong>Cloud</strong>: no installation; certified partners book the lab through the O3 Community “Online Simulator” page.'),
        L('<strong>Standalone</strong>: imagem de máquina virtual para PC local com Windows (<code>…_Software_X8664_release.tar.gz</code>) ou Linux (<code>…_Software_X8664_release.qcow2</code>).', '<strong>Standalone</strong>: a virtual machine image for a local PC running Windows (<code>…_Software_X8664_release.tar.gz</code>) or Linux (<code>…_Software_X8664_release.qcow2</code>).'),
        L('O download é liberado para parceiros Huawei aprovados (página “Software Download” do eNSP Pro no suporte Huawei).', 'The download is released to approved Huawei partners (eNSP Pro “Software Download” page on Huawei support).')
      ]),
      A('Requisitos de hardware (CPU, memória, disco) não aparecem no Lab Guide nem na página da Huawei consultada: veja a seção “Software Installation” da documentação do produto (a confirmar na sua versão).',
        'Hardware requirements (CPU, memory, disk) are not in the Lab Guide or the Huawei page consulted: see the “Software Installation” section of the product documentation (to be confirmed in your version).')
    ]),
    P('acesso', 'Acessar e fazer login', 'Access and log in', [
      LI(null, null, [
        L('Instale a edição standalone seguindo a seção “Software Installation” da documentação ou o vídeo de instalação.', 'Install the standalone edition following the “Software Installation” section of the documentation or the installation video.'),
        L('Abra no navegador (a Huawei recomenda o Google Chrome): no Windows, <code>https://192.168.X.X:8443</code>; no Linux, <code>https://ip-address:physical-port</code>.', 'Open it in a browser (Huawei recommends Google Chrome): on Windows, <code>https://192.168.X.X:8443</code>; on Linux, <code>https://ip-address:physical-port</code>.'),
        L('Clique em <strong>Login</strong> no canto superior direito e entre com sua conta Uniportal.', 'Click <strong>Login</strong> in the upper right corner and sign in with your Uniportal account.'),
        L('No primeiro acesso, leia e aceite o contrato de licença e a política de privacidade.', 'On first access, read and accept the license agreement and privacy policy.')
      ], true)
    ]),
    P('sandbox', 'Criar a topologia (sandbox)', 'Build the topology (sandbox)', [
      T('No eNSP Pro, a topologia fica num <strong>sandbox</strong>, que guarda todos os dados da simulação. Você pode criar um novo ou importar um arquivo de sandbox existente.',
        'In eNSP Pro the topology lives in a <strong>sandbox</strong>, which holds all the simulation data. You can create a new one or import an existing sandbox file.'),
      LI(null, null, [
        L('Crie um sandbox para cada lab (sugestão: o nome do lab).', 'Create one sandbox per lab (suggestion: name it after the lab).'),
        L('Adicione os dispositivos do lab (ENSP-AR, ENSP-LSW, ENSP-AC, ENSP-AP, STA) e renomeie-os como no Lab Guide (R1, S1, Core1...).', 'Add the lab devices (ENSP-AR, ENSP-LSW, ENSP-AC, ENSP-AP, STA) and rename them as in the Lab Guide (R1, S1, Core1...).'),
        L('Ligue os cabos entre as interfaces indicadas na topologia de cada guia. Você também pode adicionar textos e figuras ao sandbox.', 'Connect the cables between the interfaces shown in each guide’s topology. You can also add text and graphics to the sandbox.')
      ], true),
      A('A Huawei só diz que no sandbox é possível “adicionar e conectar dispositivos e terminais”; os nomes exatos de menus, botões e do tipo de cabo não estão no material: a confirmar na sua versão (veja “Device Operation and Maintenance” na documentação do eNSP Pro).',
        'Huawei only says that in the sandbox you can “add and connect devices and terminals”; the exact menu, button and cable type names are not in the material: to be confirmed in your version (see “Device Operation and Maintenance” in the eNSP Pro documentation).')
    ]),
    P('iniciar', 'Iniciar os dispositivos e entrar na CLI', 'Start the devices and open the CLI', [
      LI(null, null, [
        L('Inicie os dispositivos: o Lab Guide indica <strong>clicar com o botão direito no dispositivo e clicar em Start</strong>.', 'Start the devices: the Lab Guide says to <strong>right-click the device and click Start</strong>.'),
        L('Abra a CLI do dispositivo (login pela porta console). A forma exata de abrir o terminal: a confirmar na sua versão.', 'Open the device CLI (console login). The exact way to open the terminal: to be confirmed in your version.'),
        L('No primeiro login em ENSP-LSW, ENSP-AR e ENSP-AC é preciso criar uma senha de 8 a 16 caracteres (os labs usam <code>Huawei@123</code>).', 'On the first login to ENSP-LSW, ENSP-AR and ENSP-AC you must create a password of 8 to 16 characters (the labs use <code>Huawei@123</code>).')
      ], true),
      C('Primeiro login', 'First login', `Please configure the login password (8-16)
Enter Password: Huawei@123
Confirm Password: Huawei@123
Info: Save the password now. Please wait for a moment.`),
      A('MACs, ESNs e IPs obtidos por DHCP mostrados no Lab Guide são dinâmicos: os seus serão diferentes. Os resultados de STP também mudam com os MACs.',
        'MACs, ESNs and DHCP-assigned IPs shown in the Lab Guide are dynamic: yours will differ. STP results also change with the MACs.')
    ]),
    P('salvar', 'Salvar o trabalho', 'Save your work', [
      LI(null, null, [
        L('Na CLI de cada dispositivo, salve a configuração com <code>save</code> (visão de usuário).', 'In each device CLI, save the configuration with <code>save</code> (user view).'),
        L('No eNSP Pro, <strong>exporte o arquivo do sandbox</strong>: ele inclui dispositivos, figuras, textos, cabos e configurações, mas não os pacotes capturados.', 'In eNSP Pro, <strong>export the sandbox file</strong>: it includes devices, graphics, text, cables and configurations, but not captured packets.'),
        L('Também é possível exportar o arquivo de configuração de um dispositivo, ou importá-lo antes de iniciar o dispositivo.', 'You can also export a device configuration file, or import one before starting the device.')
      ]),
      C('Salvar na CLI', 'Save in the CLI', `<HUAWEI> save
Warning: The current configuration will be written to the device. Continue? [Y/N] : y`)
    ]),
    P('suporte', 'Labs suportados no simulador', 'Labs supported in the simulator', [
      T('Tabela de compatibilidade do Lab Guide (ambiente real x simulador):', 'Lab Guide compatibility table (real devices vs simulator):'),
      { tipo: 'tabela', cabecalho: ['Lab', L('Simulador', 'Simulator')], linhas: [
        [L('1 a 14, 16 e 17', '1 to 14, 16 and 17'), L('Suportados', 'Supported')],
        [L('2 VLAN', '2 VLAN'), L('Suportado, exceto VLAN por endereço MAC', 'Supported, except MAC address-based VLANs')],
        [L('15 Programação e automação', '15 Programming and automation'), L('Não suportado (o lab foi omitido no guia do eNSP Pro)', 'Not supported (the lab is omitted in the eNSP Pro guide)')]
      ]},
      A('A tabela extraída do PDF está desalinhada e mostra “Not Supported” na linha do lab 11; o próprio lab 15 diz que é o único não executável no eNSP Pro, e o lab 11 tem procedimento completo no simulador. Considere o 15 como o não suportado.',
        'The table extracted from the PDF is misaligned and shows “Not Supported” on the lab 11 row; lab 15 itself says it is the one that cannot be done in eNSP Pro, and lab 11 has a full simulator procedure. Treat lab 15 as the unsupported one.')
    ])
  ],
  verificacao: [
    LI(null, null, [
      L('O dispositivo inicia e pede a criação da senha no primeiro login.', 'The device starts and asks you to create the password on first login.'),
      L('O prompt <code>&lt;HUAWEI&gt;</code> aparece após o login.', 'The <code>&lt;HUAWEI&gt;</code> prompt appears after login.'),
      L('O arquivo de sandbox exportado reabre com a mesma topologia.', 'The exported sandbox file reopens with the same topology.')
    ])
  ],
  problemasComuns: [
    LI(null, null, [
      L('O dispositivo não volta depois de <code>reboot</code>: o Lab Guide manda esperar cerca de 10 minutos; se não reiniciar, clique com o botão direito e em <strong>Start</strong>.', 'The device does not come back after <code>reboot</code>: the Lab Guide says to wait about 10 minutes; if it does not restart, right-click it and click <strong>Start</strong>.'),
      L('Senha recusada no primeiro login: use 8 a 16 caracteres.', 'Password rejected on first login: use 8 to 16 characters.'),
      L('Resultados diferentes do guia (MAC, root bridge, IP por DHCP): esperado, os valores são dinâmicos.', 'Results differ from the guide (MAC, root bridge, DHCP IP): expected, the values are dynamic.')
    ])
  ]
};

const lab01 = {
  id: 'lab01',
  titulo: L('Lab 1 — Operações básicas em dispositivos Huawei', 'Lab 1 — Basic operations on Huawei network devices'),
  nivel: NIVEL.b, cap: 'cap03',
  objetivo: L('Entender as visões de comando, os comandos comuns, a ajuda online, o <code>undo</code>, as teclas de atalho, e salvar, comparar e escolher o arquivo de configuração do Huawei YunShan OS.',
    'Understand command views, common commands, online help, <code>undo</code>, shortcut keys, and saving, comparing and choosing the configuration file on Huawei YunShan OS.'),
  topologia: [T('Um único roteador <strong>ENSP-AR</strong>, novo e sem configuração.', 'A single <strong>ENSP-AR</strong> router, new and unconfigured.')],
  passos: [
    P('p1', 'Login pela console e senha', 'Console login and password', [
      T('Inicie o roteador, abra a CLI e defina a senha de login.', 'Start the router, open the CLI and set the login password.'),
      C('Primeiro login', 'First login', `Please configure the login password (8-16)
Enter Password: Huawei@123
Confirm Password: Huawei@123`)
    ]),
    P('p2', 'Informações do dispositivo', 'Device information', [
      C('Versão', 'Version', `<HUAWEI> display version`),
      T('A saída mostra o Huawei YunShan OS, o modelo (AR6700), a versão de software e o tempo de funcionamento.', 'The output shows Huawei YunShan OS, the model (AR6700), the software version and the uptime.'),
      A('O texto do Lab Guide diz V600R024C00SPC100, mas a saída mostrada é V600R024C10SPC100. Vale o que aparecer no seu dispositivo.', 'The Lab Guide text says V600R024C00SPC100, but the output shown is V600R024C10SPC100. Go by what your device shows.')
    ]),
    P('p3', 'Configuração básica, ajuda e undo', 'Basic configuration, help and undo', [
      C('Nome e interface', 'Name and interface', `<HUAWEI> system-view
[HUAWEI] sysname Datacom-Router
[Datacom-Router] interface GE 0/0/1
[Datacom-Router-GE0/0/1] undo portswitch
[Datacom-Router-GE0/0/1] ip address 192.168.1.1 24
[Datacom-Router-GE0/0/1] display this
[Datacom-Router-GE0/0/1] quit`),
      C('Ajuda online e Tab', 'Online help and Tab', `[Datacom-Router] inter            //Press Tab to complete the command.
[Datacom-Router-GE0/0/1] i?       //all keywords starting with i
[Datacom-Router-GE0/0/1] ip ?     //keywords that follow ip
[Datacom-Router-GE0/0/1] ip address 192.168.1.1 24 ?   //<cr>: press Enter to run`),
      C('Mover o IP para GE0/0/2 com undo', 'Move the IP to GE0/0/2 with undo', `[Datacom-Router] interface GE 0/0/1
[Datacom-Router-GE0/0/1] undo ip address
[Datacom-Router-GE0/0/1] quit
[Datacom-Router] interface GE 0/0/2
[Datacom-Router-GE0/0/2] ip address 192.168.1.1 24
[Datacom-Router-GE0/0/2] quit
[Datacom-Router] display current-configuration`),
      LI(null, null, [
        L('No ENSP-AR, GE0/0/1 já é L3 por padrão; <code>undo portswitch</code> garante o modo L3 (<code>portswitch</code> muda para L2).', 'On ENSP-AR, GE0/0/1 is already L3 by default; <code>undo portswitch</code> ensures L3 mode (<code>portswitch</code> switches to L2).'),
        L('Remova o IP de GE0/0/1 antes de usá-lo em GE0/0/2, senão há conflito.', 'Remove the IP from GE0/0/1 before using it on GE0/0/2, or there is a conflict.'),
        L('Abreviações valem se forem únicas: <code>dis this</code>, <code>dis cu</code>, <code>d cu</code>.', 'Abbreviations work if unique: <code>dis this</code>, <code>dis cu</code>, <code>d cu</code>.'),
        L('Em <code>---- More ----</code>: espaço = próxima tela, Enter = próxima linha, Ctrl+C/Ctrl+Z = parar.', 'At <code>---- More ----</code>: space = next screen, Enter = next line, Ctrl+C/Ctrl+Z = stop.')
      ])
    ]),
    P('p4', 'Salvar e comparar', 'Save and compare', [
      C('Salvar', 'Save', `[Datacom-Router] quit
<Datacom-Router> save
Warning: The current configuration will be written to the device. Continue? [Y/N] : y
<Datacom-Router> compare configuration`),
      T('<code>return</code> ou Ctrl+Z voltam à visão de usuário de qualquer visão.', '<code>return</code> or Ctrl+Z return to the user view from any view.')
    ]),
    P('p5', 'Sistema de arquivos e arquivo de inicialização', 'File system and startup file', [
      C('Arquivo de configuração', 'Configuration file', `<Datacom-Router> save test.cfg
<Datacom-Router> dir
<Datacom-Router> startup saved-configuration test.cfg
<Datacom-Router> display startup
<Datacom-Router> reset saved-configuration`)
    ]),
    P('p6', 'Reiniciar', 'Restart', [
      C('Reboot', 'Reboot', `<Datacom-Router> reboot
Warning: The current configuration will be saved to the next startup saved-configuration file. Continue? [Y/N]: y
Warning: The system will reboot. Continue? [Y/N]: y`),
      T('Espere cerca de 10 minutos e entre com a senha.', 'Wait about 10 minutes and log in with the password.')
    ])
  ],
  verificacao: [
    C('Saídas esperadas', 'Expected output', `<Datacom-Router> compare configuration
Info: The current configuration is the same as the next startup configuration file.

<Datacom-Router> display startup
Next startup saved-configuration file: flash:/test.cfg`),
    T('Quiz do lab: a configuração continua após o <code>reset saved-configuration</code> porque você confirmou salvar antes do <code>reboot</code> (Y no primeiro aviso).',
      'Lab quiz: the configuration survives <code>reset saved-configuration</code> because you confirmed saving before <code>reboot</code> (Y at the first prompt).')
  ],
  problemasComuns: [
    LI(null, null, [
      L('Erro ao configurar o IP em GE0/0/2: o mesmo IP ainda está em GE0/0/1 (use <code>undo ip address</code>).', 'Error setting the IP on GE0/0/2: the same IP is still on GE0/0/1 (use <code>undo ip address</code>).'),
      L('Comando “não encontrado”: confira a visão (prompt &lt;&gt; = usuário, [ ] = sistema/interface).', 'Command “not found”: check the view (prompt &lt;&gt; = user, [ ] = system/interface).'),
      L('<code>startup saved-configuration</code> avisa que o arquivo pode ser sobrescrito em 30 minutos porque o auto-save está ativo.', '<code>startup saved-configuration</code> warns the file may be overwritten 30 minutes later because auto-save is enabled.')
    ])
  ]
};

const lab02 = {
  id: 'lab02',
  titulo: L('Lab 2 — Configuração de VLAN', 'Lab 2 — VLAN configuration'),
  nivel: NIVEL.b, cap: 'cap05',
  objetivo: L('Criar VLANs, configurar interfaces access, trunk e hybrid, fazer atribuição de VLAN por interface e consultar a tabela MAC e as VLANs.',
    'Create VLANs, configure access, trunk and hybrid interfaces, assign VLANs by interface and check the MAC table and VLANs.'),
  topologia: [
    T('R1 (ENSP-AR) simula um PC especial; S1 e S2 (ENSP-LSW) são os switches; S3 e S4 (ENSP-LSW) simulam terminais com interfaces L3. Ligações (deduzidas dos comandos):',
      'R1 (ENSP-AR) simulates a special PC; S1 and S2 (ENSP-LSW) are the switches; S3 and S4 (ENSP-LSW) simulate terminals with L3 interfaces. Links (deduced from the commands):'),
    { tipo: 'tabela', cabecalho: [L('Ligação', 'Link'), L('Uso', 'Use')], linhas: [
      ['S1 GE1/0/2 — S2 GE1/0/2', L('Trunk (VLANs 3 e 10)', 'Trunk (VLANs 3 and 10)')],
      ['S1 GE1/0/5 — S3 GE1/0/1', L('Access VLAN 3; S3 = 192.168.1.3/24', 'Access VLAN 3; S3 = 192.168.1.3/24')],
      ['S2 GE1/0/1 — R1 GE0/0/2', L('VLAN 10 (depois hybrid); R1 = 192.168.1.251/24', 'VLAN 10 (later hybrid); R1 = 192.168.1.251/24')],
      ['S2 GE1/0/6 — S4 GE1/0/2', L('Access VLAN 3 (depois hybrid); S4 = 192.168.1.4/24', 'Access VLAN 3 (later hybrid); S4 = 192.168.1.4/24')]
    ]},
    A('O simulador não suporta VLAN por endereço MAC (só por interface).', 'The simulator does not support MAC address-based VLANs (interface-based only).')
  ],
  passos: [
    P('p1', 'Nomes e interfaces L3 dos “terminais”', 'Names and L3 interfaces of the “terminals”', [
      T('Configure os nomes (<code>sysname</code>) de R1, S1 a S4. Em S3 e S4, passe as interfaces para L3:', 'Set the names (<code>sysname</code>) of R1, S1 to S4. On S3 and S4, change the interfaces to L3:'),
      C('S3 e S4', 'S3 and S4', `[S3] interface GE 1/0/1
[S3-GE1/0/1] undo portswitch
[S3-GE1/0/1] quit
[S4] interface GE 1/0/2
[S4-GE1/0/2] undo portswitch
[S4-GE1/0/2] quit`)
    ]),
    P('p2', 'IPs e teste inicial', 'IPs and initial test', [
      C('Endereços', 'Addresses', `[R1] interface GE0/0/2
[R1-GE0/0/2] ip address 192.168.1.251 24
[R1-GE0/0/2] quit
[S3] interface GE1/0/1
[S3-GE1/0/1] ip address 192.168.1.3 24
[S3-GE1/0/1] quit
[S4] interface GE1/0/2
[S4-GE1/0/2] ip address 192.168.1.4 24
[S4-GE1/0/2] quit`),
      C('Testes', 'Tests', `[R1] ping 192.168.1.3
[R1] ping 192.168.1.4
[R1] display arp
[S2] display mac-address
<S2> reset mac-address`),
      T('Os pings funcionam: todas as interfaces ainda estão na VLAN 1.', 'The pings work: all interfaces are still in VLAN 1.')
    ]),
    P('p3', 'Criar VLANs', 'Create VLANs', [
      C('S1 e S2', 'S1 and S2', `[S1] vlan batch 3 10
[S2] vlan batch 3 10`)
    ]),
    P('p4', 'Interfaces access e trunk', 'Access and trunk interfaces', [
      C('Access', 'Access', `[S1] interface GE 1/0/5
[S1-GE1/0/5] port link-type access
[S1-GE1/0/5] port default vlan 3
[S1-GE1/0/5] quit
[S2] interface GE 1/0/1
[S2-GE1/0/1] port link-type access
[S2-GE1/0/1] port default vlan 10
[S2-GE1/0/1] quit
[S2] interface GE 1/0/6
[S2-GE1/0/6] port link-type access
[S2-GE1/0/6] port default vlan 3
[S2-GE1/0/6] quit`),
      C('Trunk entre S1 e S2', 'Trunk between S1 and S2', `[S1] interface GE1/0/2
[S1-GE1/0/2] port link-type trunk
[S1-GE1/0/2] port trunk allow-pass vlan 3 10
[S1-GE1/0/2] undo port trunk allow-pass vlan 1
[S1-GE1/0/2] quit
[S2] interface GE1/0/2
[S2-GE1/0/2] port link-type trunk
[S2-GE1/0/2] port trunk allow-pass vlan 3 10
[S2-GE1/0/2] undo port trunk allow-pass vlan 1
[S2-GE1/0/2] quit`),
      C('Teste em S4', 'Test on S4', `[S4] ping 192.168.1.3       //Reply (same VLAN 3)
[S4] ping 192.168.1.251     //Request time out (R1 is in VLAN 10)
<S4> reset arp all
<R1> reset arp all`)
    ]),
    P('p5', 'GE1/0/1 de S2 como hybrid', 'S2 GE1/0/1 as hybrid', [
      C('Hybrid para R1', 'Hybrid toward R1', `[S2] interface GE 1/0/1
[S2-GE1/0/1] port link-type hybrid
[S2-GE1/0/1] port hybrid pvid vlan 10
[S2-GE1/0/1] port hybrid untagged vlan 3 10
[S2-GE1/0/1] quit`),
      T('O ping de S4 para R1 ainda falha: a requisição ARP chega a R1 (sai sem tag da VLAN 3), mas a resposta de R1 entra com tag da VLAN 10 e não volta a S4 (VLAN 3). Em <code>display arp</code>, R1 já aprendeu o MAC de S4.',
        'The ping from S4 to R1 still fails: the ARP request reaches R1 (leaves VLAN 3 untagged), but R1’s reply gets the VLAN 10 tag and does not reach S4 (VLAN 3). In <code>display arp</code>, R1 has already learned S4’s MAC.')
    ]),
    P('p6', 'GE1/0/6 de S2 como hybrid', 'S2 GE1/0/6 as hybrid', [
      C('Hybrid para S4', 'Hybrid toward S4', `[S2] interface GE 1/0/6
[S2-GE1/0/6] port link-type hybrid
[S2-GE1/0/6] port hybrid pvid vlan 3
[S2-GE1/0/6] port hybrid untagged vlan 3 10
[S2-GE1/0/6] quit`)
    ]),
    P('p7', 'Consultar as VLANs', 'Check the VLANs', [
      C('Consulta', 'Check', `[S1] display vlan
[S2] display vlan
[S1] display mac-address
[S2] display mac-address`)
    ])
  ],
  verificacao: [
    C('Resultado esperado', 'Expected result', `<S4> ping 192.168.1.3       //Reply from 192.168.1.3
<S4> ping 192.168.1.251     //Reply from 192.168.1.251
<R1> ping 192.168.1.3       //Request time out`),
    T('Quiz do lab: para R1 e S3 se falarem, mude GE1/0/5 de S1 para hybrid e envie a VLAN 10 sem tag.', 'Lab quiz: for R1 and S3 to talk, change S1 GE1/0/5 to hybrid and send VLAN 10 untagged.')
  ],
  problemasComuns: [
    LI(null, null, [
      L('Esqueceu o <code>undo portswitch</code> em S3/S4: o IP não pode ser configurado numa interface L2.', 'Forgot <code>undo portswitch</code> on S3/S4: the IP cannot be set on an L2 interface.'),
      L('Trunk sem <code>allow-pass</code> para 3 e 10: nenhuma das VLANs passa entre S1 e S2.', 'Trunk without <code>allow-pass</code> for 3 and 10: neither VLAN crosses between S1 and S2.'),
      L('Ping falha por ARP antigo: limpe com <code>reset arp all</code> antes de testar.', 'Ping fails due to old ARP entries: clear them with <code>reset arp all</code> before testing.')
    ])
  ]
};

const lab03 = {
  id: 'lab03',
  titulo: L('Lab 3 — Configuração de spanning tree', 'Lab 3 — Spanning tree protocol configuration'),
  nivel: NIVEL.i, cap: 'cap06',
  objetivo: L('Ativar STP/RSTP, mudar o modo, controlar a eleição da ponte raiz com prioridades, controlar o papel das portas com o custo e configurar portas de borda.',
    'Enable STP/RSTP, change the mode, control root bridge election with priorities, control port roles with cost and configure edge ports.'),
  topologia: [
    T('Quatro switches ENSP-LSW (S1 a S4) com links redundantes, incluindo dois links entre S1 e S2. Pelos comandos, S4 usa GE1/0/1 e GE1/0/4, e S3 tem GE1/0/5 a GE1/0/10 ligadas só a terminais. Confira as ligações na figura 3-1 do Lab Guide.',
      'Four ENSP-LSW switches (S1 to S4) with redundant links, including two links between S1 and S2. From the commands, S4 uses GE1/0/1 and GE1/0/4, and S3 has GE1/0/5 to GE1/0/10 connected only to terminals. Check the links in figure 3-1 of the Lab Guide.'),
    A('O resultado do STP depende dos MACs dos switches, que mudam em cada ambiente: a raiz e as portas bloqueadas podem não ser as do guia.', 'The STP result depends on the switches’ MACs, which differ in each environment: the root and blocked ports may not match the guide.')
  ],
  passos: [
    P('p1', 'Ativar STP no modo STP', 'Enable STP in STP mode', [
      C('Todos os switches', 'All switches', `[S1] stp enable
[S1] stp mode stp
[S2] stp mode stp
[S3] stp mode stp
[S4] stp mode stp`),
      C('Consulta', 'Check', `[S1] display stp
[S1] display stp brief`),
      T('Por padrão o STP já está ativo e o modo é MSTP. Anote a raiz (“This bridge is the root”) e as portas ROOT, DESI e ALTE.', 'By default STP is already on and the mode is MSTP. Note the root (“This bridge is the root”) and the ROOT, DESI and ALTE ports.')
    ]),
    P('p2', 'S1 raiz, S2 raiz secundária', 'S1 root, S2 secondary root', [
      C('Prioridades', 'Priorities', `[S1] stp root primary
[S2] stp root secondary
[S1] display stp`),
      T('Com <code>stp root primary</code> a prioridade vira 0; com <code>secondary</code>, 4096 (não podem ser alteradas).', 'With <code>stp root primary</code> the priority becomes 0; with <code>secondary</code>, 4096 (they cannot be changed).')
    ]),
    P('p3', 'GE1/0/1 de S4 como porta raiz', 'S4 GE1/0/1 as root port', [
      C('Custo', 'Cost', `[S4] interface GE 1/0/4
[S4-GE1/0/4] stp cost 50000
[S4-GE1/0/4] quit
[S4] display stp brief
[S4] display stp`)
    ]),
    P('p4', 'Mudar para RSTP', 'Change to RSTP', [
      C('Todos os switches', 'All switches', `[S1] stp mode rstp
[S2] stp mode rstp
[S3] stp mode rstp
[S4] stp mode rstp`)
    ]),
    P('p5', 'Portas de borda em S3', 'Edge ports on S3', [
      C('Port group', 'Port group', `[S3] interface range GE 1/0/5 to GE 1/0/10
[S3-port-group] stp edged-port enable`),
      T('Se uma porta de borda receber BPDU, ela deixa de ser borda e o spanning tree é recalculado.', 'If an edge port receives a BPDU, it stops being an edge port and the spanning tree is recalculated.')
    ])
  ],
  verificacao: [
    C('Saídas esperadas', 'Expected output', `[S1] display stp
Mode :RSTP
CIST Bridge :0.xxxx-xxxx-xxxx
CIST Root/ERPC :0.xxxx-xxxx-xxxx / 0 (This bridge is the root)

[S4] display stp
CIST Root/ERPC :0.xxxx-xxxx-xxxx / 40000
CIST RootPortId :128.1 (GE1/0/1)`),
    LI(null, null, [
      L('Identifique a raiz e os papéis das portas no seu ambiente.', 'Identify the root and port roles in your environment.'),
      L('Desligue uma porta qualquer e confirme que o tráfego chega a todos os switches pelos links de backup.', 'Shut down any port and confirm traffic reaches all switches through the backup links.'),
      L('Quiz do lab: os dois links entre S1 e S2 não podem encaminhar ao mesmo tempo, senão há loop.', 'Lab quiz: the two links between S1 and S2 cannot forward at the same time, or there is a loop.')
    ])
  ],
  problemasComuns: [
    LI(null, null, [
      L('Raiz diferente do guia antes do passo 2: normal, depende dos MACs.', 'Root differs from the guide before step 2: normal, it depends on the MACs.'),
      L('Na configuração de referência os comandos aparecem como <code>stp instance 0 root primary</code> e <code>stp instance 0 cost 50000</code>: é a forma salva dos comandos digitados.', 'In the reference configuration the commands show as <code>stp instance 0 root primary</code> and <code>stp instance 0 cost 50000</code>: that is the saved form of the commands typed.'),
      L('Modo STP e RSTP misturados entre switches atrasam a convergência: mude todos.', 'Mixing STP and RSTP modes across switches slows convergence: change all of them.')
    ])
  ]
};

const lab04 = {
  id: 'lab04',
  titulo: L('Lab 4 — Agregação de links Ethernet', 'Lab 4 — Ethernet link aggregation'),
  nivel: NIVEL.i, cap: 'cap07',
  objetivo: L('Configurar agregação manual e LACP estático, escolher os links ativos com prioridades, definir limites de links ativos, preempção e modo de balanceamento.',
    'Configure manual and static LACP aggregation, choose active links with priorities, set active-link thresholds, preemption and load-balancing mode.'),
  topologia: [T('S1 e S2 (ENSP-LSW) ligados por três links: GE1/0/2, GE1/0/3 e GE1/0/4 em cada lado.', 'S1 and S2 (ENSP-LSW) connected by three links: GE1/0/2, GE1/0/3 and GE1/0/4 on each side.')],
  passos: [
    P('p1', 'Agregação manual', 'Manual aggregation', [
      C('S1 (interface por interface)', 'S1 (interface by interface)', `[S1] interface Eth-Trunk 1
[S1-Eth-Trunk1] mode manual load-balance
[S1-Eth-Trunk1] quit
[S1] interface GE 1/0/2
[S1-GE1/0/2] eth-trunk 1
[S1-GE1/0/2] quit
[S1] interface GE 1/0/3
[S1-GE1/0/3] eth-trunk 1
[S1-GE1/0/3] quit
[S1] interface GE 1/0/4
[S1-GE1/0/4] eth-trunk 1
[S1-GE1/0/4] quit`),
      C('S2 (em lote)', 'S2 (in batch)', `[S2] interface Eth-Trunk 1
[S2-Eth-Trunk1] trunkport GE 1/0/2 to 1/0/4
[S2-Eth-Trunk1] quit
[S1] display eth-trunk 1`),
      T('Working Mode Normal = manual; Static = LACP estático; Dynamic = LACP dinâmico.', 'Working Mode Normal = manual; Static = static LACP; Dynamic = dynamic LACP.')
    ]),
    P('p2', 'LACP estático', 'Static LACP', [
      C('S1 e S2', 'S1 and S2', `[S1] interface Eth-Trunk 1
[S1-Eth-Trunk1] undo trunkport GE 1/0/2 to 1/0/4
[S1-Eth-Trunk1] mode lacp-static
[S1-Eth-Trunk1] trunkport GE 1/0/2 to 1/0/4
[S1-Eth-Trunk1] quit
[S2] interface Eth-Trunk 1
[S2-Eth-Trunk1] undo trunkport GE 1/0/2 to 1/0/4
[S2-Eth-Trunk1] mode lacp-static
[S2-Eth-Trunk1] trunkport GE 1/0/2 to 1/0/4
[S2-Eth-Trunk1] quit`),
      T('Antes de mudar o modo, o Eth-Trunk precisa estar sem membros.', 'Before changing the mode, the Eth-Trunk must have no members.')
    ]),
    P('p3', 'Links ativos, limites e preempção', 'Active links, thresholds and preemption', [
      C('S1 como Actor', 'S1 as Actor', `[S1] lacp priority 100
[S1] interface GE 1/0/2
[S1-GE1/0/2] lacp priority 40000
[S1-GE1/0/2] quit
[S1] interface Eth-Trunk 1
[S1-Eth-Trunk1] lacp max active-linknumber 2
[S1-Eth-Trunk1] least active-linknumber 2
[S1-Eth-Trunk1] lacp preempt enable
[S1-Eth-Trunk1] quit`),
      C('Simular falhas', 'Simulate failures', `[S1] interface GE 1/0/4
[S1-GE1/0/4] shutdown
[S1-GE1/0/4] quit
[S1] display eth-trunk 1
[S1] interface GE 1/0/3
[S1-GE1/0/3] shutdown
[S1-GE1/0/3] quit
[S1] display eth-trunk 1`),
      T('Menor valor = maior prioridade (padrão 32768). Com GE1/0/4 desligada, GE1/0/2 assume. Com GE1/0/3 também desligada sobra 1 link ativo (&lt; 2) e o Eth-Trunk cai; GE1/0/2 fica Up mas Unselect.',
        'Lower value = higher priority (default 32768). With GE1/0/4 down, GE1/0/2 takes over. With GE1/0/3 also down only 1 active link is left (&lt; 2) and the Eth-Trunk goes down; GE1/0/2 stays Up but Unselect.')
    ]),
    P('p4', 'Modo de balanceamento', 'Load-balancing mode', [
      C('Religar e mudar para dst-ip', 'Re-enable and change to dst-ip', `[S1] interface GE 1/0/3
[S1-GE1/0/3] undo shutdown
[S1-GE1/0/3] quit
[S1] interface GE 1/0/4
[S1-GE1/0/4] undo shutdown
[S1-GE1/0/4] quit
[S1] display eth-trunk 1
[S1] interface Eth-Trunk 1
[S1-Eth-Trunk1] load-balance dst-ip
[S1-Eth-Trunk1] quit`),
      T('Espere uns 30 segundos antes de conferir: com a preempção, GE1/0/3 e GE1/0/4 voltam a ser ativas.', 'Wait about 30 seconds before checking: with preemption, GE1/0/3 and GE1/0/4 become active again.')
    ])
  ],
  verificacao: [
    C('Saída esperada (modo manual)', 'Expected output (manual mode)', `[S1] display eth-trunk 1
Eth-Trunk1's state information is:
Working Mode: Normal Hash Arithmetic: src-dst-ip
Operating Status: up Number of Up Ports in Trunk: 3`),
    T('Quiz do lab: <code>least active-linknumber</code> deve ser menor ou igual a <code>lacp max active-linknumber</code>.', 'Lab quiz: <code>least active-linknumber</code> must be less than or equal to <code>lacp max active-linknumber</code>.')
  ],
  problemasComuns: [
    LI(null, null, [
      L('Erro ao mudar o modo: ainda há interfaces membro (use <code>undo trunkport</code>).', 'Error changing the mode: there are still member interfaces (use <code>undo trunkport</code>).'),
      L('Só um lado no Eth-Trunk: o outro lado também precisa adicionar as interfaces.', 'Only one side in the Eth-Trunk: the other side must add the interfaces too.'),
      L('Uma interface só pode estar em um Eth-Trunk; um Eth-Trunk não pode ser membro de outro.', 'An interface can be in only one Eth-Trunk; an Eth-Trunk cannot be a member of another.')
    ])
  ]
};

const lab05 = {
  id: 'lab05',
  titulo: L('Lab 5 — Rotas diretas e comunicação entre VLANs', 'Lab 5 — Direct routes and inter-VLAN communication'),
  nivel: NIVEL.i, cap: 'cap09',
  objetivo: L('Usar subinterfaces de terminação dot1q e interfaces VLANIF para comunicação entre VLANs, e entender esse encaminhamento.',
    'Use dot1q termination sub-interfaces and VLANIF interfaces for inter-VLAN communication, and understand that forwarding.'),
  topologia: [
    { tipo: 'tabela', cabecalho: [L('Ligação', 'Link'), L('Uso', 'Use')], linhas: [
      ['R1 GE0/0/1 — S1 GE1/0/1', L('Trunk (VLANs 2 e 3) para as subinterfaces', 'Trunk (VLANs 2 and 3) for the sub-interfaces')],
      ['S1 GE1/0/5 — S3 GE1/0/1', L('VLAN 2; S3 = 192.168.2.1/24, gateway .254', 'VLAN 2; S3 = 192.168.2.1/24, gateway .254')],
      ['S1 GE1/0/6 — S4 GE1/0/1', L('VLAN 3; S4 = 192.168.3.1/24, gateway .254', 'VLAN 3; S4 = 192.168.3.1/24, gateway .254')]
    ]},
    T('R1 é ENSP-AR; S1, S3 e S4 são ENSP-LSW (S3 e S4 simulam terminais).', 'R1 is ENSP-AR; S1, S3 and S4 are ENSP-LSW (S3 and S4 simulate terminals).')
  ],
  passos: [
    P('p1', 'Terminais e VLANs', 'Terminals and VLANs', [
      C('S3 e S4', 'S3 and S4', `<S3> system-view
[S3] interface GE 1/0/1
[S3-GE1/0/1] undo port link-type
[S3-GE1/0/1] undo portswitch
[S3-GE1/0/1] ip address 192.168.2.1 24
[S3-GE1/0/1] quit
[S3] ip route-static 0.0.0.0 0 192.168.2.254
<S4> system-view
[S4] interface GE 1/0/1
[S4-GE1/0/1] undo port link-type
[S4-GE1/0/1] undo portswitch
[S4-GE1/0/1] ip address 192.168.3.1 24
[S4-GE1/0/1] quit
[S4] ip route-static 0.0.0.0 0 192.168.3.254`),
      C('S1', 'S1', `[S1] vlan batch 2 3
[S1] interface GE 1/0/5
[S1-GE1/0/5] port link-type access
[S1-GE1/0/5] port default vlan 2
[S1-GE1/0/5] quit
[S1] interface GE 1/0/6
[S1-GE1/0/6] port link-type access
[S1-GE1/0/6] port default vlan 3
[S1-GE1/0/6] quit`),
      T('A rota padrão em S3/S4 equivale a configurar o gateway do terminal.', 'The default route on S3/S4 is equivalent to configuring the terminal gateway.')
    ]),
    P('p2', 'Subinterfaces dot1q (router-on-a-stick)', 'Dot1q sub-interfaces (router-on-a-stick)', [
      C('S1 e R1', 'S1 and R1', `[S1] interface GE 1/0/1
[S1-GE1/0/1] port link-type trunk
[S1-GE1/0/1] port trunk allow-pass vlan 2 3
[S1-GE1/0/1] quit
[R1] interface GE 0/0/1.2
[R1-GE0/0/1.2] dot1q termination vid 2
[R1-GE0/0/1.2] ip address 192.168.2.254 24
[R1-GE0/0/1.2] quit
[R1] interface GE 0/0/1.3
[R1-GE0/0/1.3] dot1q termination vid 3
[R1-GE0/0/1.3] ip address 192.168.3.254 24
[R1-GE0/0/1.3] quit`),
      C('Teste', 'Test', `<S3> ping 192.168.3.1
<S3> tracert 192.168.3.1`),
      T('Recomenda-se usar o número da subinterface igual ao VLAN ID.', 'It is recommended to use a sub-interface number equal to the VLAN ID.')
    ]),
    P('p3', 'Interfaces VLANIF', 'VLANIF interfaces', [
      C('Remover a etapa anterior', 'Remove the previous step', `[S1] interface GE 1/0/1
[S1-GE1/0/1] undo port trunk allow-pass vlan 2 3
[S1-GE1/0/1] quit
[R1] undo interface GE 0/0/1.2
[R1] undo interface GE 0/0/1.3`),
      C('VLANIF em S1', 'VLANIF on S1', `[S1] interface Vlanif 2
[S1-Vlanif2] ip address 192.168.2.254 24
[S1-Vlanif2] quit
[S1] interface Vlanif 3
[S1-Vlanif3] ip address 192.168.3.254 24
[S1-Vlanif3] quit`),
      T('A VLANIF só pode ser criada depois que a VLAN existe.', 'The VLANIF can only be created after the VLAN exists.')
    ])
  ],
  verificacao: [
    C('Saída esperada', 'Expected output', `<S3> tracert 192.168.3.1
 1 192.168.2.254 ...
 2 192.168.3.1 ...`),
    T('Quiz do lab: uma VLANIF fica Up quando qualquer interface física que deixa passar aquela VLAN está Up.', 'Lab quiz: a VLANIF goes Up when any physical interface that allows that VLAN is Up.')
  ],
  problemasComuns: [
    LI(null, null, [
      L('Esqueceu a rota padrão em S3/S4: o ping para a outra VLAN não volta.', 'Forgot the default route on S3/S4: the ping to the other VLAN does not return.'),
      L('VLANIF Down: nenhuma interface Up permite aquela VLAN.', 'VLANIF Down: no Up interface allows that VLAN.'),
      L('Subinterface sem <code>dot1q termination vid</code>: o tráfego com tag não é terminado.', 'Sub-interface without <code>dot1q termination vid</code>: tagged traffic is not terminated.')
    ])
  ]
};

module.exports = { fontes, guias: [intro, lab01, lab02, lab03, lab04, lab05] };
