// eNSP Pro — labs 6 a 9
const T = (pt, en) => ({ tipo: 'texto', html: L(pt, en) });
const A = (pt, en) => ({ tipo: 'alerta', html: L(pt, en) });
const C = (tpt, ten, codigo) => ({ tipo: 'codigo', titulo: L(tpt, ten), codigo });
const LI = (tpt, ten, itens, ordenada) => ({ tipo: 'lista', ...(tpt ? { titulo: L(tpt, ten) } : {}), itens, ...(ordenada ? { ordenada: true } : {}) });
const P = (id, pt, en, blocos) => ({ id, titulo: L(pt, en), blocos });
const NIVEL = { b: L('Básico', 'Basic'), i: L('Intermediário', 'Intermediate'), a: L('Avançado', 'Advanced') };
const LIG = (cab, linhas) => ({ tipo: 'tabela', cabecalho: [L('Ligação', 'Link'), cab || L('Rede / uso', 'Network / use')], linhas });

const TRIANGULO = LIG(null, [
  ['R1 GE0/0/1 — S1 GE1/0/1', '10.0.12.0/24 (R1 .2, S1 .1)'],
  ['R1 GE0/0/2 — S2 GE1/0/1', '10.0.23.0/24 (R1 .2, S2 .3)'],
  ['S1 GE1/0/2 — S2 GE1/0/2', '10.0.13.0/24 (S1 .1, S2 .3)'],
  ['LoopBack0', 'R1 10.0.2.2/32 · S1 10.0.1.1/32 · S2 10.0.3.3/32']
]);
const PREPARO = C('S1 e S2: interfaces em L3', 'S1 and S2: interfaces in L3', `[S1] interface GE 1/0/1
[S1-GE1/0/1] undo portswitch
[S1-GE1/0/1] quit
[S1] interface GE 1/0/2
[S1-GE1/0/2] undo portswitch
[S1-GE1/0/2] quit
[S2] interface GE 1/0/1
[S2-GE1/0/1] undo portswitch
[S2-GE1/0/1] quit
[S2] interface GE 1/0/2
[S2-GE1/0/2] undo portswitch
[S2-GE1/0/2] quit`);
const IPS = C('Endereços físicos', 'Physical addresses', `[R1] interface GE0/0/1
[R1-GE0/0/1] ip address 10.0.12.2 24
[R1-GE0/0/1] quit
[R1] interface GE0/0/2
[R1-GE0/0/2] ip address 10.0.23.2 24
[R1-GE0/0/2] quit
[S1] interface GE1/0/1
[S1-GE1/0/1] ip address 10.0.12.1 24
[S1-GE1/0/1] quit
[S1] interface GE1/0/2
[S1-GE1/0/2] ip address 10.0.13.1 24
[S1-GE1/0/2] quit
[S2] interface GE1/0/1
[S2-GE1/0/1] ip address 10.0.23.3 24
[S2-GE1/0/1] quit
[S2] interface GE1/0/2
[S2-GE1/0/2] ip address 10.0.13.3 24
[S2-GE1/0/2] quit`);
const LOOP = C('Loopbacks', 'Loopbacks', `[R1] interface LoopBack0
[R1-LoopBack0] ip address 10.0.2.2 32
[R1-LoopBack0] quit
[S1] interface LoopBack0
[S1-LoopBack0] ip address 10.0.1.1 32
[S1-LoopBack0] quit
[S2] interface LoopBack0
[S2-LoopBack0] ip address 10.0.3.3 32
[S2-LoopBack0] quit`);
const ALERTA_TABELA = A('A tabela de IPs físicos do Lab Guide saiu desalinhada (por exemplo, “S1 GE0/0/2 10.0.23.2/24”). Siga os comandos, que estão consistentes com a configuração de referência: a topologia acima foi montada a partir deles.',
  'The Lab Guide physical IP table came out misaligned (for example, “S1 GE0/0/2 10.0.23.2/24”). Follow the commands, which match the reference configuration: the topology above was built from them.');

const lab06 = {
  id: 'lab06',
  titulo: L('Lab 6 — Rotas estáticas', 'Lab 6 — Static routes'),
  nivel: NIVEL.i, cap: 'cap09',
  objetivo: L('Configurar IPv4 e loopbacks, entender as rotas diretas, configurar rotas estáticas, rota flutuante (backup) e rota padrão.',
    'Configure IPv4 and loopbacks, understand direct routes, configure static routes, a floating (backup) route and a default route.'),
  topologia: [T('R1 (ENSP-AR), S1 e S2 (ENSP-LSW) em triângulo; cada um é gateway da sua rede, simulada pela LoopBack0.', 'R1 (ENSP-AR), S1 and S2 (ENSP-LSW) in a triangle; each is the gateway of its network, simulated by LoopBack0.'), TRIANGULO, ALERTA_TABELA],
  passos: [
    P('p1', 'Nomes e interfaces L3', 'Names and L3 interfaces', [T('Configure os nomes R1, S1 e S2.', 'Set the names R1, S1 and S2.'), PREPARO]),
    P('p2', 'Estado inicial', 'Initial state', [C('R1', 'R1', `[R1] display ip interface brief
[R1] display ip routing-table`)]),
    P('p3', 'IPs físicos e rotas diretas', 'Physical IPs and direct routes', [IPS, C('Teste', 'Test', `[R1] ping 10.0.12.1
[R1] ping 10.0.23.3
[R1] display ip routing-table`),
      T('Cada interface gera 3 rotas diretas: a da rede, uma rota de host (/32) para o próprio IP e uma para o broadcast da rede.', 'Each interface creates 3 direct routes: the network, a host route (/32) to its own IP and one to the network broadcast address.')]),
    P('p4', 'Loopbacks', 'Loopbacks', [LOOP, C('Teste (falha: ainda sem rota)', 'Test (fails: no route yet)', `[R1] ping -a 10.0.2.2 10.0.1.1`),
      T('A loopback serve como endereço de gerência, router ID e aumenta a confiabilidade; aqui ela simula clientes.', 'The loopback serves as management address and router ID and improves reliability; here it simulates clients.')]),
    P('p5', 'Rotas estáticas', 'Static routes', [C('Rotas', 'Routes', `[R1] ip route-static 10.0.1.1 32 10.0.12.1
[R1] ip route-static 10.0.3.3 32 10.0.23.3
[S1] ip route-static 10.0.2.2 32 10.0.12.2
[S1] ip route-static 10.0.3.3 32 10.0.13.3
[S2] ip route-static 10.0.1.1 32 10.0.13.1
[S2] ip route-static 10.0.2.2 32 10.0.23.2
[R1] ping -a 10.0.2.2 10.0.1.1`),
      T('O ping só funciona depois que S1 também tem a rota de volta para 10.0.2.2.', 'The ping only works after S1 also has the return route to 10.0.2.2.')]),
    P('p6', 'Rota de backup via S2', 'Backup route via S2', [C('Rota flutuante', 'Floating route', `[R1] ip route-static 10.0.1.1 32 10.0.23.3 preference 100
[S1] ip route-static 10.0.2.2 32 10.0.13.3 preference 100
[R1] display ip routing-table
[R1] interface GE0/0/1
[R1-GE0/0/1] shutdown
[R1-GE0/0/1] quit
[R1] display ip routing-table
[R1] tracert -a 10.0.2.2 10.0.1.1`)]),
    P('p7', 'Rota padrão', 'Default route', [C('Trocar pelas rotas padrão', 'Replace with a default route', `[R1] interface GE0/0/1
[R1-GE0/0/1] undo shutdown
[R1-GE0/0/1] quit
[R1] undo ip route-static 10.0.1.1 255.255.255.255 10.0.12.1
[R1] undo ip route-static 10.0.1.1 255.255.255.255 10.0.23.3
[R1] ip route-static 0.0.0.0 0 10.0.12.1
[R1] ping -a 10.0.2.2 10.0.1.1`)])
  ],
  verificacao: [
    C('Saída esperada com GE0/0/1 desligada', 'Expected output with GE0/0/1 down', `[R1] tracert -a 10.0.2.2 10.0.1.1
 1 10.0.23.3 ...
 2 10.0.1.1 ...`),
    T('Quiz do lab: uma rota estática só entra na tabela se o próximo salto for alcançável e se ela for o melhor caminho para o destino.', 'Lab quiz: a static route is installed only if the next hop is reachable and it is the best path to the destination.')
  ],
  problemasComuns: [LI(null, null, [
    L('Ping de loopback sem <code>-a</code>: a origem vira o IP da interface física, que o destino pode não saber alcançar.', 'Loopback ping without <code>-a</code>: the source becomes the physical interface IP, which the destination may not know how to reach.'),
    L('Falta a rota de volta: toda rota estática precisa da rota inversa no outro lado.', 'Missing return route: every static route needs the reverse route on the other side.'),
    L('A rota de backup não aparece na tabela enquanto a principal (preferência 60) estiver ativa: é o esperado.', 'The backup route does not appear in the table while the main one (preference 60) is active: that is expected.')
  ])]
};

const lab07 = {
  id: 'lab07',
  titulo: L('Lab 7 — Autoconfiguração de endereços IP (DHCP)', 'Lab 7 — IP address autoconfiguration (DHCP)'),
  nivel: NIVEL.i, cap: 'cap08',
  objetivo: L('Configurar um pool global de DHCP, alocar IP fixo por MAC, configurar clientes DHCP e um DHCP relay.',
    'Configure a DHCP global address pool, allocate a fixed IP by MAC, configure DHCP clients and a DHCP relay.'),
  topologia: [LIG(L('Papel', 'Role'), [
    ['S1 GE1/0/1 — R1 GE0/0/1', L('S1 = cliente DHCP; R1 GE0/0/1 = relay (192.168.1.254/24)', 'S1 = DHCP client; R1 GE0/0/1 = relay (192.168.1.254/24)')],
    ['R1 GE0/0/2 — S2 GE1/0/1', L('R1 GE0/0/2 = cliente DHCP; S2 = servidor (10.0.12.254/24)', 'R1 GE0/0/2 = DHCP client; S2 = server (10.0.12.254/24)')]
  ]), T('R1 é ENSP-AR; S1 e S2 são ENSP-LSW. Ligações deduzidas dos comandos.', 'R1 is ENSP-AR; S1 and S2 are ENSP-LSW. Links deduced from the commands.')],
  passos: [
    P('p1', 'Preparação', 'Preparation', [C('MEth e IP do servidor', 'MEth and server IP', `[R1] interface MEth0/0/0
[R1-MEth0/0/0] undo ip address
[R1-MEth0/0/0] quit
[S2] interface GE 1/0/1
[S2-GE1/0/1] undo portswitch
[S2-GE1/0/1] ip address 10.0.12.254 24
[S2-GE1/0/1] quit`),
      T('A configuração padrão da interface de gerência MEth conflita com este lab, por isso é removida.', 'The default settings of the MEth management interface conflict with this lab, so they are removed.')]),
    P('p2', 'Ativar DHCP', 'Enable DHCP', [C('Todos', 'All', `[S2] dhcp enable
[S1] dhcp enable
[R1] dhcp enable`)]),
    P('p3', 'Pools de endereços', 'Address pools', [C('Pool para R1', 'Pool for R1', `[S2] ip pool for_r1
[S2-ip-pool-for_r1] network 10.0.12.0 mask 24
[S2-ip-pool-for_r1] dns-list 10.0.12.254
[S2-ip-pool-for_r1] gateway-list 10.0.12.254
[S2-ip-pool-for_r1] lease day 2 hour 2
[S2-ip-pool-for_r1] quit`),
      C('MAC de S1 e pool com IP fixo', 'S1 MAC and pool with fixed IP', `[S1] interface GE 1/0/1
[S1-GE1/0/1] undo portswitch
[S1-GE1/0/1] quit
[S1] display interface GE 1/0/1
[S2] ip pool for_s1
[S2-ip-pool-for_s1] network 192.168.1.0 mask 24
[S2-ip-pool-for_s1] gateway-list 192.168.1.254
[S2-ip-pool-for_s1] static-bind ip-address 192.168.1.253 mac-address fa28-5ddf-0022
[S2-ip-pool-for_s1] quit`),
      A('Troque <code>fa28-5ddf-0022</code> pelo MAC de GE1/0/1 de S1 no seu ambiente (veja em <code>display interface</code>).', 'Replace <code>fa28-5ddf-0022</code> with the MAC of S1 GE1/0/1 in your environment (see <code>display interface</code>).')]),
    P('p4', 'Servidor na interface', 'Server on the interface', [C('S2', 'S2', `[S2] interface GE 1/0/1
[S2-GE1/0/1] dhcp select global
[S2-GE1/0/1] quit`)]),
    P('p5', 'Clientes DHCP', 'DHCP clients', [C('R1 e S1', 'R1 and S1', `[R1] interface GE 0/0/2
[R1-GE0/0/2] ip address dhcp-alloc
[R1-GE0/0/2] quit
[S1] interface GE 1/0/1
[S1-GE1/0/1] ip address dhcp-alloc
[S1-GE1/0/1] quit`),
      C('Conferir', 'Check', `[R1] display ip interface GE 0/0/2
[R1] display dhcp client interface GE 0/0/2
[R1] display ip routing-table
[S2] display ip pool name for_r1 used`),
      T('R1 recebe IP e uma rota padrão (pelo gateway-list). S1 ainda não recebe: está em outra rede, sem relay.', 'R1 gets an IP and a default route (from gateway-list). S1 does not yet: it is on another network, without a relay.')]),
    P('p6', 'DHCP relay', 'DHCP relay', [C('R1 relay e rota no servidor', 'R1 relay and route on the server', `[R1] interface GE 0/0/1
[R1-GE0/0/1] ip address 192.168.1.254 24
[R1-GE0/0/1] dhcp select relay
[R1-GE0/0/1] dhcp relay server-ip 10.0.12.254
[R1-GE0/0/1] quit
[S2] ip route-static 192.168.1.0 24 10.0.12.105`),
      A('O próximo salto é o IP que GE0/0/2 de R1 recebeu por DHCP: use o seu. O próprio Lab Guide mostra 10.0.12.105 no passo e 10.0.12.226 na configuração de referência.', 'The next hop is the IP that R1 GE0/0/2 got via DHCP: use yours. The Lab Guide itself shows 10.0.12.105 in the step and 10.0.12.226 in the reference configuration.')])
  ],
  verificacao: [
    C('Saídas esperadas', 'Expected output', `[R1] display dhcp client interface GE 0/0/2
Current machine state : Bound
[S1] display ip interface GE 1/0/1     //192.168.1.253
[S1] ping 10.0.12.254`),
    LI(null, null, [
      L('Quiz do lab: pool de interface só entrega IPs da rede da própria interface; pool global entrega da mesma rede ou de outras (com relay).', 'Lab quiz: an interface pool only assigns IPs from the interface’s own network; a global pool assigns from the same or other networks (with relay).'),
      L('Quiz do lab: sem relay, o servidor escolhe o pool da rede da interface que recebeu o pedido; com relay, o pool da rede do endereço do relay.', 'Lab quiz: without relay, the server picks the pool on the receiving interface’s network; with relay, the pool on the relay address’s network.')
    ])
  ],
  problemasComuns: [LI(null, null, [
    L('Esqueceu o <code>dhcp enable</code>: nenhum comando de DHCP tem efeito.', 'Forgot <code>dhcp enable</code>: no DHCP command takes effect.'),
    L('S1 recebe IP diferente de .253: o MAC do <code>static-bind</code> não é o do seu S1.', 'S1 gets an IP other than .253: the <code>static-bind</code> MAC is not your S1’s.'),
    L('Relay sem resposta: falta a rota no servidor para 192.168.1.0/24.', 'Relay without reply: the server lacks the route to 192.168.1.0/24.')
  ])]
};

const lab08 = {
  id: 'lab08',
  titulo: L('Lab 8 — Configuração de OSPF', 'Lab 8 — OSPF configuration'),
  nivel: NIVEL.i, cap: 'cap10',
  objetivo: L('Criar o processo OSPF e ativá-lo nas interfaces, definir router ID, configurar autenticação, anunciar rota padrão e controlar a escolha de caminho pelo custo.',
    'Create the OSPF process and enable it on interfaces, set the router ID, configure authentication, advertise a default route and control path selection with cost.'),
  topologia: [T('Mesma topologia em triângulo do lab 6 (R1 ENSP-AR, S1 e S2 ENSP-LSW), tudo na área 0.', 'Same triangle topology as lab 6 (R1 ENSP-AR, S1 and S2 ENSP-LSW), all in area 0.'), TRIANGULO, ALERTA_TABELA],
  passos: [
    P('p1', 'Interfaces, IPs e loopbacks', 'Interfaces, IPs and loopbacks', [PREPARO, IPS, LOOP]),
    P('p2', 'OSPF básico', 'Basic OSPF', [C('Área 0', 'Area 0', `[R1] ospf 1
[R1-ospf-1] area 0
[R1-ospf-1-area-0.0.0.0] network 10.0.12.2 0.0.0.255
[R1-ospf-1-area-0.0.0.0] network 10.0.23.2 0.0.0.255
[R1-ospf-1-area-0.0.0.0] network 10.0.2.2 0.0.0.0
[R1-ospf-1-area-0.0.0.0] quit
[R1-ospf-1] quit
[S1] ospf
[S1-ospf-1] area 0
[S1-ospf-1-area-0.0.0.0] network 10.0.12.1 0.0.0.0
[S1-ospf-1-area-0.0.0.0] network 10.0.13.1 0.0.0.0
[S1-ospf-1-area-0.0.0.0] network 10.0.1.1 0.0.0.0
[S1-ospf-1-area-0.0.0.0] quit
[S1-ospf-1] quit
[S2] ospf
[S2-ospf-1] area 0
[S2-ospf-1-area-0.0.0.0] network 10.0.13.3 0.0.0.0
[S2-ospf-1-area-0.0.0.0] network 10.0.23.3 0.0.0.0
[S2-ospf-1-area-0.0.0.0] network 10.0.3.3 0.0.0.0
[S2-ospf-1-area-0.0.0.0] quit
[S2-ospf-1] quit
[R1] display ospf peer`),
      T('Na máscara curinga, 1 = bit ignorado e 0 = bit que deve casar. Com curinga 0.0.0.0, só a interface com aquele IP exato entra no OSPF.', 'In the wildcard mask, 1 = ignored bit and 0 = bit that must match. With wildcard 0.0.0.0, only the interface with that exact IP joins OSPF.')]),
    P('p3', 'Router ID pelas loopbacks', 'Router ID from the loopbacks', [C('Router ID', 'Router ID', `[R1] ospf 1 router-id 10.0.2.2
Warning: The operation will cause reset OSPF. Continue? [Y/N] : y
[R1-ospf-1] quit
[S1] ospf 1 router-id 10.0.1.1
[S1-ospf-1] quit
[S2] ospf 1 router-id 10.0.3.3
[S2-ospf-1] quit
[R1] display ospf peer
[R1] display ip routing-table protocol ospf`)]),
    P('p4', 'Autenticação', 'Authentication', [C('Interface (R1, S1) e área (S2)', 'Interface (R1, S1) and area (S2)', `[R1] interface GE0/0/1
[R1-GE0/0/1] ospf authentication-mode hmac-sha256 1 cipher HCIA-Datacom
[R1-GE0/0/1] quit
[R1] interface GE 0/0/2
[R1-GE0/0/2] ospf authentication-mode hmac-sha256 1 cipher HCIA-Datacom
[R1-GE0/0/2] quit
[R1] display ospf peer brief
[S1] interface GE 1/0/1
[S1-GE1/0/1] ospf authentication-mode hmac-sha256 1 cipher HCIA-Datacom
[S1-GE1/0/1] quit
[S1] interface GE 1/0/2
[S1-GE1/0/2] ospf authentication-mode hmac-sha256 1 cipher HCIA-Datacom
[S1-GE1/0/2] quit
[S2] ospf
[S2-ospf-1] area 0
[S2-ospf-1-area-0.0.0.0] authentication-mode hmac-sha256 1 cipher HCIA-Datacom
[S2-ospf-1-area-0.0.0.0] quit
[S2-ospf-1] quit
[S2] display ospf peer brief`),
      T('Logo depois de configurar só R1 as adjacências caem (o outro lado ainda não autentica). A senha aparece cifrada em <code>display this</code>.', 'Right after configuring only R1 the adjacencies drop (the other side does not authenticate yet). The password shows encrypted in <code>display this</code>.')]),
    P('p5', 'Anunciar rota padrão', 'Advertise a default route', [C('R1 como saída', 'R1 as egress', `[R1] ospf
[R1-ospf-1] default-route-advertise always
[R1-ospf-1] quit
[S1] display ip routing-table
[S2] display ip routing-table`),
      T('Sem <code>always</code>, R1 só anunciaria se já tivesse uma rota padrão ativa (que aqui não existe).', 'Without <code>always</code>, R1 would only advertise if it already had an active default route (it does not here).')]),
    P('p6', 'Controlar o caminho pelo custo', 'Control the path with cost', [C('R1 → S1 → S2', 'R1 → S1 → S2', `[R1] interface GE 0/0/2
[R1-GE0/0/2] ospf cost 10
[R1-GE0/0/2] quit
[R1] display ip routing-table
[R1] tracert -a 10.0.2.2 10.0.3.3`)])
  ],
  verificacao: [
    C('Saídas esperadas', 'Expected output', `[R1] display ospf peer
OSPF Process 1 with Router ID 10.0.2.2
Router ID: 10.0.1.1 Address : 10.0.12.1
State : Full

[R1] tracert -a 10.0.2.2 10.0.3.3
 1 10.0.12.1 ...
 2 10.0.3.3 ...`),
    LI(null, null, [
      L('Teste o ping entre as interfaces e desligue uma interface para ver a tabela mudar.', 'Test ping between interfaces and shut down an interface to see the table change.'),
      L('Quiz do lab: a resposta de S2 volta direto S2 → R1, pois o custo é somado nas interfaces de saída e o caminho direto de S2 tem o menor custo.', 'Lab quiz: S2’s reply goes straight S2 → R1, because cost is summed on outbound interfaces and S2’s direct path has the lowest cost.')
    ])
  ],
  problemasComuns: [LI(null, null, [
    L('Router ID não muda: é preciso confirmar o reset do processo OSPF (Y).', 'Router ID does not change: you must confirm the OSPF process reset (Y).'),
    L('Vizinho preso fora de Full: autenticação diferente nos dois lados (modo, key ID ou senha).', 'Neighbor stuck below Full: different authentication on each side (mode, key ID or password).'),
    L('Interface fora do OSPF: o IP não está coberto pelo <code>network</code> e curinga.', 'Interface not in OSPF: its IP is not covered by the <code>network</code> and wildcard.')
  ])]
};

const lab09 = {
  id: 'lab09',
  titulo: L('Lab 9 — Configuração de endereços IPv6', 'Lab 9 — IPv6 address configuration'),
  nivel: NIVEL.i, cap: 'cap11',
  objetivo: L('Ativar IPv6, gerar link-local, configurar endereços estáticos, autoconfiguração stateless (RA) e rotas estáticas IPv6.',
    'Enable IPv6, generate link-local addresses, configure static addresses, stateless autoconfiguration (RA) and IPv6 static routes.'),
  topologia: [LIG(null, [
    ['S1 GE1/0/1 — R1 GE0/0/1', L('2000:12::/64 (R1 ::2; S1 por SLAAC)', '2000:12::/64 (R1 ::2; S1 via SLAAC)')],
    ['R1 GE0/0/2 — S2 GE1/0/1', '2000:23::/64 (R1 ::1, S2 ::2)'],
    ['S2 LoopBack0', '2000::2/128']
  ]), T('R1 é ENSP-AR; S1 e S2 são ENSP-LSW. Ligações deduzidas dos comandos.', 'R1 is ENSP-AR; S1 and S2 are ENSP-LSW. Links deduced from the commands.')],
  passos: [
    P('p1', 'Ativar IPv6 nas interfaces', 'Enable IPv6 on interfaces', [C('S1, R1, S2', 'S1, R1, S2', `[S1] interface GE 1/0/1
[S1-GE1/0/1] undo portswitch
[S1-GE1/0/1] ipv6 enable
[S1-GE1/0/1] quit
[R1] interface GE 0/0/1
[R1-GE0/0/1] ipv6 enable
[R1-GE0/0/1] quit
[R1] interface GE 0/0/2
[R1-GE0/0/2] ipv6 enable
[R1-GE0/0/2] quit
[S2] interface GE 1/0/1
[S2-GE1/0/1] undo portswitch
[S2-GE1/0/1] ipv6 enable
[S2-GE1/0/1] quit`)]),
    P('p2', 'Link-local', 'Link-local', [C('Gerar e testar', 'Generate and test', `[S1] interface GE 1/0/1
[S1-GE1/0/1] ipv6 address auto link-local
[S1-GE1/0/1] quit
[R1] interface GE 0/0/1
[R1-GE0/0/1] ipv6 address auto link-local
[R1-GE0/0/1] quit
[R1] interface GE 0/0/2
[R1-GE0/0/2] ipv6 address auto link-local
[R1-GE0/0/2] quit
[S2] interface GE 1/0/1
[S2-GE1/0/1] ipv6 address auto link-local
[S2-GE1/0/1] quit
[R1] display ipv6 interface GE 0/0/1
[S1] ping ipv6 FE80::FA98:FDFF:FEFF:11 -i GE 1/0/1`),
      A('Use o link-local de R1 que aparece no seu <code>display ipv6 interface</code>; o do guia é só exemplo.', 'Use R1’s link-local shown in your <code>display ipv6 interface</code>; the guide’s value is only an example.')]),
    P('p3', 'Endereços estáticos', 'Static addresses', [C('R1 e S2', 'R1 and S2', `[R1] interface GE 0/0/1
[R1-GE0/0/1] ipv6 address 2000:12::2 64
[R1-GE0/0/1] quit
[R1] interface GE 0/0/2
[R1-GE0/0/2] ipv6 address 2000:23::1 64
[R1-GE0/0/2] quit
[S2] interface GE 1/0/1
[S2-GE1/0/1] ipv6 address 2000:23::2 64
[S2-GE1/0/1] quit
[S2] interface LoopBack 0
[S2-LoopBack0] ipv6 enable
[S2-LoopBack0] ipv6 address 2000::2 128
[S2-LoopBack0] quit
[R1] ping ipv6 2000:23::2
[R1] display ipv6 neighbors GE 0/0/2`)]),
    P('p4', 'Autoconfiguração stateless em S1', 'Stateless autoconfiguration on S1', [C('S1 e RA em R1', 'S1 and RA on R1', `[S1] interface GE 1/0/1
[S1-GE1/0/1] ipv6 address auto global default
[S1-GE1/0/1] quit
[R1] interface GE 0/0/1
[R1-GE0/0/1] ipv6 nd ra halt disable
[R1-GE0/0/1] ipv6 nd ra prefix 2000:12::/64 3600 1200
[R1-GE0/0/1] quit
[S1] display ipv6 interface GE 1/0/1
[S1] display ipv6 routing-table`),
      T('<code>ipv6 nd ra halt disable</code> faz R1 enviar RAs; S1 monta o endereço global com o prefixo anunciado. O ping de S1 para 2000::2 ainda falha (falta rota em R1 e S2).', '<code>ipv6 nd ra halt disable</code> makes R1 send RAs; S1 builds its global address from the advertised prefix. The ping from S1 to 2000::2 still fails (R1 and S2 lack routes).')]),
    P('p5', 'Rotas estáticas IPv6', 'IPv6 static routes', [C('R1 e S2', 'R1 and S2', `[R1] ipv6 route-static 2000::2 128 2000:23::2
[S2] ipv6 route-static 2000:12:: 64 2000:23::1
[S1] ping ipv6 2000::2`)])
  ],
  verificacao: [
    C('Saída esperada', 'Expected output', `[S1] ping ipv6 2000::2
 bytes=56 Sequence=1 hop limit=62 ...`),
    T('Quiz do lab: ao pingar um link-local é preciso indicar a interface de origem (<code>-i</code>), porque todas as interfaces estão em FE80::/10 e a tabela de rotas não define a saída.', 'Lab quiz: when pinging a link-local address you must give the source interface (<code>-i</code>), because all interfaces are in FE80::/10 and the routing table cannot pick the outbound one.')
  ],
  problemasComuns: [LI(null, null, [
    L('Ping link-local sem <code>-i</code>: falha.', 'Link-local ping without <code>-i</code>: fails.'),
    L('S1 sem endereço global: R1 não está enviando RA (falta <code>ipv6 nd ra halt disable</code>).', 'S1 without a global address: R1 is not sending RAs (missing <code>ipv6 nd ra halt disable</code>).'),
    L('Comando IPv6 recusado: falta <code>ipv6 enable</code> na interface.', 'IPv6 command rejected: <code>ipv6 enable</code> is missing on the interface.')
  ])]
};

module.exports = { guias: [lab06, lab07, lab08, lab09] };
