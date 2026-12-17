// eNSP Pro — labs 10 a 13
const T = (pt, en) => ({ tipo: 'texto', html: L(pt, en) });
const A = (pt, en) => ({ tipo: 'alerta', html: L(pt, en) });
const C = (tpt, ten, codigo) => ({ tipo: 'codigo', titulo: L(tpt, ten), codigo });
const LI = (tpt, ten, itens, ordenada) => ({ tipo: 'lista', ...(tpt ? { titulo: L(tpt, ten) } : {}), itens, ...(ordenada ? { ordenada: true } : {}) });
const P = (id, pt, en, blocos) => ({ id, titulo: L(pt, en), blocos });
const NIVEL = { b: L('Básico', 'Basic'), i: L('Intermediário', 'Intermediate'), a: L('Avançado', 'Advanced') };
const LIG = (cab, linhas) => ({ tipo: 'tabela', cabecalho: [L('Ligação', 'Link'), cab || L('Rede / uso', 'Network / use')], linhas });
const WEAKEA = A('Telnet e FTP são “algoritmos fracos” no YunShan OS: instale antes o pacote <code>install feature-software WEAKEA</code> (na visão de usuário) no servidor e no cliente.',
  'Telnet and FTP are “weak algorithms” on YunShan OS: first install the <code>install feature-software WEAKEA</code> package (in the user view) on both server and client.');

const lab10 = {
  id: 'lab10',
  titulo: L('Lab 10 — Configuração de ACL', 'Lab 10 — ACL configuration'),
  nivel: NIVEL.i, cap: 'cap12',
  objetivo: L('Usar uma ACL avançada com uma traffic policy (MQC) para permitir que a LoopBack0 de S1 pingue S2 e impedir que a LoopBack1 faça o mesmo.',
    'Use an advanced ACL with a traffic policy (MQC) so that S1 LoopBack0 can ping S2 while LoopBack1 cannot.'),
  topologia: [LIG(null, [
    ['S1 GE1/0/1 — R1 GE0/0/1', '10.0.12.0/24 (S1 .1, R1 .2)'],
    ['R1 GE0/0/2 — S2 GE1/0/1', '10.0.23.0/24 (R1 .2, S2 .3)'],
    ['S1 LoopBack0 / LoopBack1', '10.0.1.1/32 / 10.1.1.1/32']
  ]), T('R1 é ENSP-AR; S1 e S2 são ENSP-LSW. Todos em OSPF área 0.', 'R1 is ENSP-AR; S1 and S2 are ENSP-LSW. All in OSPF area 0.')],
  passos: [
    P('p1', 'Endereços IP', 'IP addresses', [C('R1, S1, S2', 'R1, S1, S2', `[R1] interface GE 0/0/1
[R1-GE0/0/1] ip address 10.0.12.2 24
[R1-GE0/0/1] quit
[R1] interface GE 0/0/2
[R1-GE0/0/2] ip address 10.0.23.2 24
[R1-GE0/0/2] quit
[S1] interface GE 1/0/1
[S1-GE1/0/1] undo portswitch
[S1-GE1/0/1] ip address 10.0.12.1 24
[S1-GE1/0/1] quit
[S1] interface LoopBack 0
[S1-LoopBack0] ip address 10.0.1.1 32
[S1-LoopBack0] quit
[S1] interface LoopBack 1
[S1-LoopBack1] ip address 10.1.1.1 32
[S1-LoopBack1] quit
[S2] interface GE 1/0/1
[S2-GE1/0/1] undo portswitch
[S2-GE1/0/1] ip address 10.0.23.3 24
[S2-GE1/0/1] quit`)]),
    P('p2', 'OSPF para conectividade', 'OSPF for connectivity', [C('Área 0', 'Area 0', `[R1] ospf
[R1-ospf-1] area 0
[R1-ospf-1-area-0.0.0.0] network 10.0.12.2 0.0.0.0
[R1-ospf-1-area-0.0.0.0] network 10.0.23.2 0.0.0.0
[R1-ospf-1-area-0.0.0.0] quit
[R1-ospf-1] quit
[S1] ospf
[S1-ospf-1] area 0
[S1-ospf-1-area-0.0.0.0] network 10.0.12.1 0.0.0.0
[S1-ospf-1-area-0.0.0.0] network 10.0.1.1 0.0.0.0
[S1-ospf-1-area-0.0.0.0] network 10.1.1.1 0.0.0.0
[S1-ospf-1-area-0.0.0.0] quit
[S1-ospf-1] quit
[S2] ospf
[S2-ospf-1] area 0
[S2-ospf-1-area-0.0.0.0] network 10.0.23.3 0.0.0.0
[S2-ospf-1-area-0.0.0.0] quit
[S2-ospf-1] quit
[S1] ping -a 10.0.1.1 10.0.23.3
[S1] ping -a 10.1.1.1 10.0.23.3`), T('Os dois pings devem funcionar antes da ACL.', 'Both pings should work before the ACL.')]),
    P('p3', 'ACL e traffic policy', 'ACL and traffic policy', [C('R1', 'R1', `[R1] acl 3000
[R1-acl4-advance-3000] rule deny ip source 10.1.1.1 0.0.0.0
[R1-acl4-advance-3000] rule permit ip
[R1-acl4-advance-3000] quit
[R1] traffic classifier test
[R1-classifier-test] if-match acl 3000
[R1-classifier-test] quit
[R1] traffic behavior test
[R1-behavior-test] permit
[R1-behavior-test] quit
[R1] traffic policy test
[R1-trafficpolicy-test] classifier test behavior test
[R1-trafficpolicy-test] quit`)]),
    P('p4', 'Aplicar na interface', 'Apply on the interface', [C('Saída de GE0/0/2', 'GE0/0/2 outbound', `[R1] interface GE 0/0/2
[R1-GE0/0/2] traffic-policy test outbound
[R1-GE0/0/2] quit
[S1] ping -a 10.0.1.1 10.0.23.3
[S1] ping -a 10.1.1.1 10.0.23.3`)])
  ],
  verificacao: [
    C('Resultado esperado', 'Expected result', `[S1] ping -a 10.0.1.1 10.0.23.3     //Reply from 10.0.23.3
[S1] ping -a 10.1.1.1 10.0.23.3     //Request time out`),
    T('Quiz do lab: outra opção é aplicar a traffic policy na entrada (inbound) de GE0/0/1 de R1.', 'Lab quiz: another option is to apply the traffic policy inbound on R1 GE0/0/1.')
  ],
  problemasComuns: [LI(null, null, [
    L('Os dois pings falham: faltou o <code>rule permit ip</code> depois do deny.', 'Both pings fail: the <code>rule permit ip</code> after the deny is missing.'),
    L('Nada é bloqueado: policy aplicada na interface ou direção errada.', 'Nothing is blocked: policy applied on the wrong interface or direction.'),
    L('Ping sem <code>-a</code> usa o IP da interface física como origem e não testa a ACL.', 'A ping without <code>-a</code> uses the physical interface IP as source and does not test the ACL.')
  ])]
};

const lab11 = {
  id: 'lab11',
  titulo: L('Lab 11 — Gerência de arquivos (FTP)', 'Lab 11 — File management (FTP)'),
  nivel: NIVEL.i, cap: 'cap14',
  objetivo: L('Ativar o servidor FTP em R1, criar um usuário FTP local e, a partir de S1, baixar, apagar e enviar arquivos de configuração.',
    'Enable the FTP server on R1, create a local FTP user and, from S1, download, delete and upload configuration files.'),
  topologia: [LIG(null, [['S1 GE1/0/1 (VLAN 2, Vlanif2 10.0.12.1/24) — R1 GE0/0/1 (10.0.12.2/24)', L('S1 = cliente FTP; R1 = servidor FTP', 'S1 = FTP client; R1 = FTP server')]]),
    T('R1 é ENSP-AR e S1 é ENSP-LSW. Para os comandos de arquivos (<code>save</code>, <code>dir</code>), veja também o capítulo 3.', 'R1 is ENSP-AR and S1 is ENSP-LSW. For file commands (<code>save</code>, <code>dir</code>), see chapter 3 as well.')],
  passos: [
    P('p1', 'Configuração básica e arquivos de teste', 'Basic configuration and test files', [C('R1 e S1', 'R1 and S1', `[R1] interface GE 0/0/1
[R1-GE0/0/1] ip address 10.0.12.2 24
[R1-GE0/0/1] quit
[S1] vlan 2
[S1-vlan2] quit
[S1] interface GE 1/0/1
[S1-GE1/0/1] port link-type access
[S1-GE1/0/1] port default vlan 2
[S1-GE1/0/1] quit
[S1] interface Vlanif 2
[S1-Vlanif2] ip address 10.0.12.1 24
[S1-Vlanif2] quit
<S1> save test1.cfg
<R1> save test2.cfg
<S1> dir
<R1> dir`)]),
    P('p2', 'Servidor FTP em R1', 'FTP server on R1', [WEAKEA, C('R1', 'R1', `<R1> install feature-software WEAKEA
<R1> system-view
[R1] ftp server enable
[R1] ftp server source all-interface
Warning: FTP server source configuration will take effect in the next login. Continue? [Y/N]: y`)]),
    P('p3', 'Usuário FTP local', 'Local FTP user', [C('AAA em R1', 'AAA on R1', `[R1] aaa
[R1-aaa] local-user ftp-client password irreversible-cipher Huawei@123
[R1-aaa] local-user ftp-client service-type ftp
[R1-aaa] local-user ftp-client privilege level 3
[R1-aaa] local-user ftp-client ftp-directory flash:/
[R1-aaa] quit`),
      T('O diretório FTP precisa ser um caminho absoluto (ex.: <code>flash:/</code>); sem ele o usuário não consegue entrar.', 'The FTP directory must be an absolute path (e.g. <code>flash:/</code>); without it the user cannot log in.')]),
    P('p4', 'Login a partir de S1', 'Log in from S1', [C('S1', 'S1', `<S1> install feature-software WEAKEA
<S1> ftp 10.0.12.2
User(10.0.12.2:(none)): ftp-client
Enter password: Huawei@123
230 User logged in.`),
      A('Ao criar o usuário, R1 avisa que a senha inicial deve ser trocada no login, mas a saída de login do Lab Guide não mostra essa troca. Se o seu dispositivo pedir, defina uma nova senha.', 'When the user is created, R1 warns that the initial password must be changed at login, but the Lab Guide login output shows no change. If your device asks, set a new password.')]),
    P('p5', 'Operações de arquivo', 'File operations', [C('Sessão FTP', 'FTP session', `[ftp] ascii
[ftp] get test2.cfg
[ftp] delete test2.cfg
[ftp] put test1.cfg
[ftp] bye`),
      T('ASCII para arquivos de texto (como o .cfg; é o padrão); binário para software, imagens e compactados.', 'ASCII for text files (such as .cfg; it is the default); binary for software, images and archives.')])
  ],
  verificacao: [
    C('Saída esperada', 'Expected output', `<S1> dir | include test
 test1.cfg
 test2.cfg
<R1> dir | include test
 test1.cfg`),
    T('Quiz do lab: por padrão o FTP funciona no modo ativo.', 'Lab quiz: by default FTP works in active mode.')
  ],
  problemasComuns: [LI(null, null, [
    L('<code>ftp</code> recusado: falta o pacote WEAKEA no cliente ou no servidor.', '<code>ftp</code> rejected: the WEAKEA package is missing on the client or server.'),
    L('Login negado: falta <code>service-type ftp</code> ou <code>ftp-directory</code>.', 'Login denied: <code>service-type ftp</code> or <code>ftp-directory</code> is missing.'),
    L('<code>ftp server source</code> só vale no próximo login.', '<code>ftp server source</code> only takes effect at the next login.')
  ])]
};

const lab12 = {
  id: 'lab12',
  titulo: L('Lab 12 — Login remoto (Telnet e STelnet)', 'Lab 12 — Remote login (Telnet and STelnet)'),
  nivel: NIVEL.i, cap: 'cap14',
  objetivo: L('Configurar AAA local com esquemas e domínio, criar usuários locais e acessar R1 a partir de S1 por Telnet e STelnet (SSH).',
    'Configure local AAA with schemes and a domain, create local users and access R1 from S1 via Telnet and STelnet (SSH).'),
  topologia: [LIG(null, [['S1 GE1/0/1 (10.0.12.1/24) — R1 GE0/0/1 (10.0.12.2/24)', L('S1 = cliente; R1 = dispositivo gerenciado', 'S1 = client; R1 = managed device')]]),
    T('R1 é ENSP-AR e S1 é ENSP-LSW. A parte de AAA (esquemas e domínios) é teoria do capítulo 13.', 'R1 is ENSP-AR and S1 is ENSP-LSW. The AAA part (schemes and domains) is chapter 13 theory.')],
  passos: [
    P('p1', 'IPs de interconexão', 'Interconnection IPs', [C('R1 e S1', 'R1 and S1', `[R1] interface GE 0/0/1
[R1-GE0/0/1] ip address 10.0.12.2 24
[R1-GE0/0/1] quit
[S1] interface GE 1/0/1
[S1-GE1/0/1] undo portswitch
[S1-GE1/0/1] ip address 10.0.12.1 24
[S1-GE1/0/1] quit`)]),
    P('p2', 'Esquemas AAA', 'AAA schemes', [C('R1', 'R1', `[R1] aaa
[R1-aaa] authentication-scheme datacom
[R1-aaa-authen-datacom] authentication-mode local
[R1-aaa-authen-datacom] quit
[R1-aaa] authorization-scheme datacom
[R1-aaa-author-datacom] authorization-mode local
[R1-aaa-author-datacom] quit`), T('O servidor AAA local autentica e autoriza, mas não contabiliza.', 'The local AAA server authenticates and authorizes, but does not do accounting.')]),
    P('p3', 'Domínio', 'Domain', [C('R1', 'R1', `[R1-aaa] domain datacom
[R1-aaa-domain-datacom] authentication-scheme datacom
[R1-aaa-domain-datacom] authorization-scheme datacom
[R1-aaa-domain-datacom] quit`)]),
    P('p4', 'Usuário local Telnet', 'Local Telnet user', [C('R1', 'R1', `[R1-aaa] local-user hcia@datacom password irreversible-cipher Huawei@123
[R1-aaa] local-user hcia@datacom service-type telnet
[R1-aaa] local-user hcia@datacom privilege level 3
[R1-aaa] return`), T('Em <code>hcia@datacom</code>, o que vem antes do @ é o usuário e depois é o domínio.', 'In <code>hcia@datacom</code>, what comes before @ is the user name and after it is the domain.')]),
    P('p5', 'Servidor Telnet', 'Telnet server', [WEAKEA, C('R1', 'R1', `<R1> install feature-software WEAKEA
<R1> system-view
[R1] telnet server enable
[R1] telnet server-source all-interface
[R1] user-interface vty 0 4
[R1-ui-vty0-4] authentication-mode aaa
[R1-ui-vty0-4] protocol inbound telnet
[R1-ui-vty0-4] quit`)]),
    P('p6', 'Testar o Telnet', 'Test Telnet', [C('S1', 'S1', `<S1> install feature-software WEAKEA
<S1> telnet 10.0.12.2
<R1> display users`), T('No primeiro login é obrigatório trocar a senha.', 'On first login you must change the password.')]),
    P('p7', 'Servidor STelnet', 'STelnet server', [C('R1', 'R1', `[R1] ssh user sshclient@datacom
[R1] ssh user sshclient@datacom authentication-type password
[R1] ssh user sshclient@datacom service-type stelnet
[R1] aaa
[R1-aaa] local-user sshclient@datacom password irreversible-cipher Huawei@123
[R1-aaa] local-user sshclient@datacom privilege level 3
[R1-aaa] local-user sshclient@datacom service-type ssh
[R1-aaa] quit
[R1] ssh server-source all-interface
[R1] stelnet server enable
[R1] user-interface vty 5 10
[R1-ui-vty5-10] authentication-mode aaa
[R1-ui-vty5-10] protocol inbound ssh
[R1-ui-vty5-10] quit`),
      T('Com autenticação por senha, o usuário SSH precisa de um usuário local AAA com o mesmo nome.', 'With password authentication, the SSH user needs a local AAA user with the same name.'),
      A('O passo usa <code>user-interface vty 5 10</code>, mas a configuração de referência mostra <code>vty 5 20</code>. As duas funcionam para o lab; o intervalo VTY vai de 0 a 20.', 'The step uses <code>user-interface vty 5 10</code>, but the reference configuration shows <code>vty 5 20</code>. Both work for the lab; the VTY range is 0 to 20.')]),
    P('p8', 'Testar o STelnet', 'Test STelnet', [C('S1', 'S1', `[S1] ssh client first-time enable
[S1] stelnet 10.0.12.2
<R1> display users`)]),
    P('p9', 'Gerência de usuários AAA', 'AAA user management', [C('R1', 'R1', `[R1] display aaa configuration
[R1] display vty ip-block all
[R1] display ssh server ip-block all
[R1] display local-user username hcia@datacom`),
      T('Padrões mostrados: delimitador @, até 512 usuários locais, 3 falhas seguidas bloqueiam a conta por 5 minutos. Desbloqueio: <code>activate vty ip-block ip-address</code> / <code>activate ssh server ip-block ip-address</code>.', 'Defaults shown: @ delimiter, up to 512 local users, 3 consecutive failures lock the account for 5 minutes. Unlock: <code>activate vty ip-block ip-address</code> / <code>activate ssh server ip-block ip-address</code>.')])
  ],
  verificacao: [
    C('Saída esperada', 'Expected output', `<S1> telnet 10.0.12.2
Connected to 10.0.12.2 ...
<R1>
[S1] stelnet 10.0.12.2
The server's key fingerprint is ssh-rsa 3072 ...
<R1>`),
    T('Quiz do lab: o STelnet é mais seguro porque usa SSH, com transmissão cifrada e autenticação por chave e senha; o Telnet envia conta, senha e comandos em texto claro.', 'Lab quiz: STelnet is more secure because it uses SSH, with encrypted transmission and key and password authentication; Telnet sends account, password and commands in plaintext.')
  ],
  problemasComuns: [LI(null, null, [
    L('Telnet recusado: falta WEAKEA, <code>telnet server enable</code> ou <code>protocol inbound telnet</code>.', 'Telnet refused: WEAKEA, <code>telnet server enable</code> or <code>protocol inbound telnet</code> is missing.'),
    L('Login negado: usuário sem <code>service-type</code> correto (telnet ou ssh) ou VTY sem <code>authentication-mode aaa</code>.', 'Login denied: user without the right <code>service-type</code> (telnet or ssh) or VTY without <code>authentication-mode aaa</code>.'),
    L('STelnet falha na primeira vez: falta <code>ssh client first-time enable</code> em S1.', 'STelnet fails the first time: <code>ssh client first-time enable</code> is missing on S1.'),
    L('IP bloqueado após 3 erros de senha: espere 5 minutos ou use <code>activate ... ip-block</code>.', 'IP locked after 3 wrong passwords: wait 5 minutes or use <code>activate ... ip-block</code>.')
  ])]
};

const lab13 = {
  id: 'lab13',
  titulo: L('Lab 13 — Configuração de NAT', 'Lab 13 — NAT configuration'),
  nivel: NIVEL.i, cap: 'cap15',
  objetivo: L('Configurar NAPT com pool de endereços, Easy IP e NAT Server para publicar o Telnet de um cliente interno.',
    'Configure NAPT with an address pool, Easy IP and NAT Server to publish an internal client’s Telnet.'),
  topologia: [LIG(null, [
    ['S1 GE1/0/1 — R1 GE0/0/1', L('Intranet 192.168.1.0/24 (S1 .1, R1 .254)', 'Intranet 192.168.1.0/24 (S1 .1, R1 .254)')],
    ['R1 GE0/0/2 — S2 GE1/0/1', L('“Pública” 100.0.23.0/24 (R1 .2, S2 .3)', '“Public” 100.0.23.0/24 (R1 .2, S2 .3)')]
  ]), T('S1 (ENSP-LSW) simula o cliente interno, R1 (ENSP-AR) é gateway e roteador de saída, S2 (ENSP-LSW) simula a rede pública. Pool público: 100.1.23.1 a 100.1.23.254.', 'S1 (ENSP-LSW) simulates the internal client, R1 (ENSP-AR) is gateway and egress router, S2 (ENSP-LSW) simulates the public network. Public pool: 100.1.23.1 to 100.1.23.254.')],
  passos: [
    P('p1', 'IPs e rotas', 'IPs and routes', [C('S1, R1, S2', 'S1, R1, S2', `[S1] interface GE 1/0/1
[S1-GE1/0/1] undo portswitch
[S1-GE1/0/1] ip address 192.168.1.1 24
[S1-GE1/0/1] quit
[S1] ip route-static 0.0.0.0 0 192.168.1.254
[R1] interface GE 0/0/1
[R1-GE0/0/1] ip address 192.168.1.254 24
[R1-GE0/0/1] quit
[R1] interface GE 0/0/2
[R1-GE0/0/2] ip address 100.0.23.2 24
[R1-GE0/0/2] quit
[R1] ip route-static 0.0.0.0 0 100.0.23.3
[S2] interface GE 1/0/1
[S2-GE1/0/1] undo portswitch
[S2-GE1/0/1] ip address 100.0.23.3 24
[S2-GE1/0/1] quit`)]),
    P('p2', 'Telnet em S1 (para o teste do NAT Server)', 'Telnet on S1 (for the NAT Server test)', [C('S1', 'S1', `<S1> install feature-software WEAKEA
<S1> system-view
[S1] telnet server enable
[S1] telnet server-source all-interface
[S1] aaa
[S1-aaa] local-user hcia-datacom password irreversible-cipher Huawei@123
[S1-aaa] local-user hcia-datacom service-type telnet
[S1-aaa] local-user hcia-datacom privilege level 3
[S1-aaa] quit
[S1] user-interface vty 0 4
[S1-ui-vty0-4] authentication-mode aaa
[S1-ui-vty0-4] protocol inbound telnet
[S1-ui-vty0-4] quit`)]),
    P('p3', 'NAPT', 'NAPT', [C('R1 e S2', 'R1 and S2', `[R1] nat address-group test 1
[R1-address-group-test] section 1 100.1.23.1 100.1.23.254
[R1-address-group-test] mode pat
[R1-address-group-test] quit
[R1] nat-policy
[R1-policy-nat] rule name test
[R1-policy-nat-rule-test] source-address range 192.168.1.1 192.168.1.254
[R1-policy-nat-rule-test] action source-nat address-group test
[R1-policy-nat-rule-test] quit
[R1-policy-nat] quit
[R1] interface GE 0/0/2
[R1-GE0/0/2] nat enable
[R1-GE0/0/2] quit
[S2] ip route-static 100.1.23.0 24 100.0.23.2
[S1] ping -c 1000 100.0.23.3
[R1] display session all verbose`),
      T('Use o ping longo (<code>-c 1000</code>) para ver a sessão enquanto ela existe. O modo padrão do pool é PAT (NAPT).', 'Use the long ping (<code>-c 1000</code>) to see the session while it exists. The pool’s default mode is PAT (NAPT).')]),
    P('p4', 'Easy IP', 'Easy IP', [C('R1', 'R1', `[R1] nat-policy
[R1-policy-nat] rule name test
[R1-policy-nat-rule-test] action source-nat easy-ip
[R1-policy-nat-rule-test] quit
[R1-policy-nat] quit
[S1] ping -c 1000 100.0.23.3
[R1] display session all verbose`), T('Agora a origem é traduzida para o IP da interface de saída (100.0.23.2).', 'Now the source is translated to the outbound interface IP (100.0.23.2).')]),
    P('p5', 'NAT Server', 'NAT Server', [C('R1 e teste em S2', 'R1 and test on S2', `[R1] nat server for_telnet protocol tcp global 100.0.23.2 telnet inside 192.168.1.1 telnet
<S2> install feature-software WEAKEA
<S2> telnet 100.0.23.2
[R1] display session all verbose`)])
  ],
  verificacao: [
    C('Saída esperada (NAT Server)', 'Expected output (NAT Server)', `<S2> telnet 100.0.23.2
Connected to 100.0.23.2 ...
<S1>
[R1] display session all verbose
Protocol : 6 (TCP)
DestAddr Port VPN : 100.0.23.2 23`),
    T('Quiz do lab: no NAT Server, a porta de destino antes da tradução não precisa ser igual à de depois.', 'Lab quiz: with NAT Server, the destination port before translation does not have to match the one after.')
  ],
  problemasComuns: [LI(null, null, [
    L('Ping de S1 sem resposta no NAPT: falta em S2 a rota para 100.1.23.0/24.', 'S1 ping unanswered with NAPT: S2 lacks the route to 100.1.23.0/24.'),
    L('Nada é traduzido: falta <code>nat enable</code> em GE0/0/2.', 'Nothing is translated: <code>nat enable</code> is missing on GE0/0/2.'),
    L('Telnet de S2 cai na própria R1 ou é recusado: confira o <code>nat server</code> e o Telnet/usuário em S1.', 'Telnet from S2 lands on R1 itself or is refused: check the <code>nat server</code> and Telnet/user on S1.')
  ])]
};

module.exports = { guias: [lab10, lab11, lab12, lab13] };
