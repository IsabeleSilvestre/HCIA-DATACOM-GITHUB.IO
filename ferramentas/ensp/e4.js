// eNSP Pro — labs 14 a 17
const T = (pt, en) => ({ tipo: 'texto', html: L(pt, en) });
const A = (pt, en) => ({ tipo: 'alerta', html: L(pt, en) });
const C = (tpt, ten, codigo) => ({ tipo: 'codigo', titulo: L(tpt, ten), codigo });
const LI = (tpt, ten, itens, ordenada) => ({ tipo: 'lista', ...(tpt ? { titulo: L(tpt, ten) } : {}), itens, ...(ordenada ? { ordenada: true } : {}) });
const P = (id, pt, en, blocos) => ({ id, titulo: L(pt, en), blocos });
const NIVEL = { b: L('Básico', 'Basic'), i: L('Intermediário', 'Intermediate'), a: L('Avançado', 'Advanced') };
const LIG = (cab, linhas) => ({ tipo: 'tabela', cabecalho: [L('Ligação', 'Link'), cab || L('Rede / uso', 'Network / use')], linhas });

const STA_LIGAR = (ssid) => [
  T('Clique duas vezes no terminal ativado; na janela, selecione <strong>IPv4</strong>, <strong>DHCP</strong> e clique em <strong>Apply</strong>. Depois arraste-o para a área de cobertura do AP1 e, na CLI do terminal, procure e associe o SSID (passos do Lab Guide; os nomes da janela podem variar: a confirmar na sua versão).',
    'Double-click the activated terminal; in the dialog select <strong>IPv4</strong>, <strong>DHCP</strong> and click <strong>Apply</strong>. Then drag it into AP1’s coverage area and, in the terminal CLI, scan for and associate with the SSID (Lab Guide steps; dialog names may vary: to be confirmed in your version).'),
  C('CLI do terminal', 'Terminal CLI', `PC> wnmcli device wifi list --rescan yes
PC> wnmcli device wifi connect ${ssid}
Connect is done
PC> ifconfig`)
];

const CAMPUS_TOPO = (extra) => LIG(L('Uso', 'Use'), [
  ['Core1 GE1/0/1 — R1 GE0/0/2', L('VLAN 10, 192.168.10.0/30 (Core1 .1, R1 .2)', 'VLAN 10, 192.168.10.0/30 (Core1 .1, R1 .2)')],
  ['Core1 GE1/0/2 — WAC1 GE0/0/2', L('VLAN 11, 192.168.11.0/30 (Core1 .1, WAC1 .2)', 'VLAN 11, 192.168.11.0/30 (Core1 .1, WAC1 .2)')],
  ['Core1 GE1/0/5 — ACC1 GE1/0/2', L('Trunk (VLANs 3 e 100' + (extra ? ', 2' : '') + ')', 'Trunk (VLANs 3 and 100' + (extra ? ', 2' : '') + ')')],
  ['Core1 GE1/0/6 — ACC2 GE1/0/2', L('Trunk (VLAN 101' + (extra ? ', 2' : '') + ')', 'Trunk (VLAN 101' + (extra ? ', 2' : '') + ')')],
  ['ACC1 GE1/0/4 — AP1', L('Trunk, PVID 3 (gerência do AP), VLAN 100', 'Trunk, PVID 3 (AP management), VLAN 100')],
  [L('Loopbacks', 'Loopbacks'), 'Core1 10.0.1.1 · R1 10.0.2.2 · WAC1 10.0.3.3']
]);

const lab14 = {
  id: 'lab14',
  titulo: L('Lab 14 — Rede WAC + Fit AP', 'Lab 14 — WAC + Fit AP networking'),
  nivel: NIVEL.a, cap: 'cap19',
  objetivo: L('Configurar a rede cabeada, colocar o AP1 online no WAC1 (grupo de AP, domínio regulatório, origem CAPWAP, autenticação por MAC) e publicar o SSID HCIA-WLAN com encaminhamento direto.',
    'Configure the wired network, bring AP1 online on WAC1 (AP group, regulatory domain, CAPWAP source, MAC authentication) and publish the HCIA-WLAN SSID with direct forwarding.'),
  topologia: [
    LIG(null, [
      ['WAC1 GE0/0/1 — S3 GE1/0/1', L('Trunk VLAN 100 (gerência)', 'Trunk VLAN 100 (management)')],
      ['S3 GE1/0/4 — AP1', L('Trunk PVID 100, VLANs 100 e 101', 'Trunk PVID 100, VLANs 100 and 101')]
    ]),
    { tipo: 'tabela', cabecalho: [L('Item', 'Item'), L('Valor', 'Value')], linhas: [
      [L('VLAN de gerência do AP1', 'AP1 management VLAN'), '100 (192.168.100.0/24; WAC1 VLANIF100 .254)'],
      [L('VLAN de serviço das STAs', 'STA service VLAN'), '101 (192.168.101.0/24; gateway .254)'],
      [L('Grupo de AP / domínio', 'AP group / domain'), 'ap-group1 / default (CN)'],
      [L('SSID / segurança / VAP', 'SSID / security / VAP'), L('HCIA-WLAN / aberta / HCIA-WLAN', 'HCIA-WLAN / open / HCIA-WLAN')]
    ]},
    T('WAC1 é ENSP-AC, S3 é ENSP-LSW e AP1 é ENSP-AP; WAC1 e AP1 estão na mesma rede de camada 2. Ligações deduzidas dos comandos.', 'WAC1 is ENSP-AC, S3 is ENSP-LSW and AP1 is ENSP-AP; WAC1 and AP1 are on the same Layer 2 network. Links deduced from the commands.'),
    A('Divergências do Lab Guide: o texto e o plano dizem que o <strong>WAC1</strong> é o servidor DHCP, mas os comandos configuram o DHCP em <strong>S3</strong> (VLANIF 100 e 101). O plano também diz política “open” e cita a senha HCIA-Datacom, que não é usada. Siga os comandos.',
      'Lab Guide discrepancies: the text and plan say <strong>WAC1</strong> is the DHCP server, but the commands configure DHCP on <strong>S3</strong> (VLANIF 100 and 101). The plan also says “open” policy and mentions the password HCIA-Datacom, which is not used. Follow the commands.')
  ],
  passos: [
    P('p1', 'Nomes dos dispositivos', 'Device names', [T('Configure <code>sysname</code> WAC1 e S3.', 'Set <code>sysname</code> WAC1 and S3.')]),
    P('p2', 'Rede cabeada e DHCP', 'Wired network and DHCP', [
      C('VLANs', 'VLANs', `[WAC1] vlan batch 100 101
[WAC1] interface GE 0/0/1
[WAC1-GE0/0/1] port link-type trunk
[WAC1-GE0/0/1] port trunk allow-pass vlan 100
[WAC1-GE0/0/1] quit
[S3] vlan batch 100 101
[S3] interface GE 1/0/1
[S3-GE1/0/1] port link-type trunk
[S3-GE1/0/1] port trunk allow-pass vlan 100
[S3-GE1/0/1] quit
[S3] interface GE 1/0/4
[S3-GE1/0/4] port link-type trunk
[S3-GE1/0/4] port trunk allow-pass vlan 100 101
[S3-GE1/0/4] port trunk pvid vlan 100
[S3-GE1/0/4] quit`),
      C('IPs e DHCP', 'IPs and DHCP', `[WAC1] interface Vlanif 100
[WAC1-Vlanif100] ip address 192.168.100.254 24
[WAC1-Vlanif100] quit
[S3] interface Vlanif 100
[S3-Vlanif100] ip address 192.168.100.1 24
[S3-Vlanif100] quit
[S3] interface Vlanif 101
[S3-Vlanif101] ip address 192.168.101.254 24
[S3-Vlanif101] quit
[S3] dhcp enable
[S3] interface Vlanif 100
[S3-Vlanif100] dhcp select interface
[S3-Vlanif100] dhcp server excluded-ip-address 192.168.100.254
[S3-Vlanif100] quit
[S3] interface Vlanif 101
[S3-Vlanif101] dhcp select interface
[S3-Vlanif101] quit`),
      T('O IP do WAC1 (.254) é excluído do pool para não ser entregue ao AP.', 'WAC1’s IP (.254) is excluded from the pool so it is not handed to the AP.')
    ]),
    P('p3', 'Colocar o AP1 online', 'Bring AP1 online', [
      C('Grupo, domínio regulatório e CAPWAP', 'Group, regulatory domain and CAPWAP', `[WAC1] wlan
[WAC1-wlan] ap-group name ap-group1
[WAC1-wlan-ap-group-ap-group1] quit
[WAC1-wlan] regulatory-domain-profile name default
[WAC1-wlan-regulate-domain-default] country-code cn
[WAC1-wlan-regulate-domain-default] quit
[WAC1-wlan] ap-group name ap-group1
[WAC1-wlan-ap-group-ap-group1] regulatory-domain-profile default
[WAC1-wlan-ap-group-ap-group1] quit
[WAC1-wlan] quit
[WAC1] capwap source interface Vlanif 100
Set the DTLS PSK(...): Huawei@123
Confirm PSK: Huawei@123`),
      C('MAC do AP e importação', 'AP MAC and import', `[S3] display lldp neighbor interface GE 1/0/4
[WAC1] wlan
[WAC1-wlan] ap auth-mode mac-auth
[WAC1-wlan] ap-id 1 ap-mac fa27-e678-0030
[WAC1-wlan-ap-1] ap-name AP1
[WAC1-wlan-ap-1] ap-group ap-group1
[WAC1-wlan-ap-1] quit
[WAC1-wlan] quit
[WAC1] display ap all`),
      A('Troque <code>fa27-e678-0030</code> pelo Chassis ID que o <code>display lldp neighbor</code> mostrar no seu S3. Espere alguns minutos até o AP ficar <code>nor</code>.', 'Replace <code>fa27-e678-0030</code> with the Chassis ID that <code>display lldp neighbor</code> shows on your S3. Wait a few minutes until the AP is <code>nor</code>.')
    ]),
    P('p4', 'Serviço WLAN', 'WLAN service', [
      C('Perfis', 'Profiles', `[WAC1] wlan
[WAC1-wlan] security-profile name HCIA-WLAN
[WAC1-wlan-sec-prof-HCIA-WLAN] security open
[WAC1-wlan-sec-prof-HCIA-WLAN] quit
[WAC1-wlan] ssid-profile name HCIA-WLAN
[WAC1-wlan-ssid-prof-HCIA-WLAN] ssid HCIA-WLAN
[WAC1-wlan-ssid-prof-HCIA-WLAN] quit
[WAC1-wlan] vap-profile name HCIA-WLAN
[WAC1-wlan-vap-prof-HCIA-WLAN] forward-mode direct-forward
[WAC1-wlan-vap-prof-HCIA-WLAN] service-vlan vlan-id 101
[WAC1-wlan-vap-prof-HCIA-WLAN] security-profile HCIA-WLAN
[WAC1-wlan-vap-prof-HCIA-WLAN] ssid-profile HCIA-WLAN
[WAC1-wlan-vap-prof-HCIA-WLAN] quit
[WAC1-wlan] ap-group name ap-group1
[WAC1-wlan-ap-group-ap-group1] vap-profile HCIA-WLAN wlan 1 radio 0
[WAC1-wlan-ap-group-ap-group1] radio 0
[WAC1-wlan-ap-group-ap-group1-radio-0] calibrate auto-channel-select disable
[WAC1-wlan-ap-group-ap-group1-radio-0] quit
[WAC1-wlan-ap-group-ap-group1] quit
[WAC1-wlan] quit
[WAC1] display vap all`)
    ]),
    P('p5', 'Conectar uma STA', 'Connect a STA', [...STA_LIGAR('HCIA-WLAN'), C('Teste', 'Test', `PC> ping 192.168.101.254
[WAC1] display station all`)])
  ],
  verificacao: [
    C('Saídas esperadas', 'Expected output', `[WAC1] display ap all
nor : normal [1]
[WAC1] display vap all
Total: 1
PC> ping 192.168.101.254
64 bytes from 192.168.101.254: icmp_seq=1 ttl=255 ...`),
    T('Quiz do lab: para o AP1 transmitir um SSID de visitantes, crie um perfil SSID com o nome desejado, crie um perfil VAP, associe o SSID a ele e vincule o VAP ao grupo de AP.', 'Lab quiz: for AP1 to broadcast a guest SSID, create an SSID profile with the desired name, create a VAP profile, associate the SSID with it and bind the VAP to the AP group.'),
    A('A saída de <code>ifconfig</code> da STA saiu desalinhada no Lab Guide (rótulos e valores trocados); confira o IP 192.168.101.x na sua tela.', 'The STA <code>ifconfig</code> output came out misaligned in the Lab Guide (labels and values swapped); check the 192.168.101.x IP on your screen.')
  ],
  problemasComuns: [LI(null, null, [
    L('AP em <code>unauth</code>: o MAC do <code>ap-id</code> não é o do seu AP.', 'AP in <code>unauth</code>: the <code>ap-id</code> MAC is not your AP’s.'),
    L('AP sem IP: falta DHCP na VLANIF 100 ou a PVID 100 na porta do AP.', 'AP without an IP: DHCP on VLANIF 100 or PVID 100 on the AP port is missing.'),
    L('STA sem IP: a VLAN 101 não passa na porta do AP ou falta DHCP na VLANIF 101.', 'STA without an IP: VLAN 101 is not allowed on the AP port or DHCP on VLANIF 101 is missing.'),
    L('SSID não aparece: o VAP não foi vinculado ao grupo/rádio.', 'SSID not visible: the VAP was not bound to the group/radio.')
  ])]
};

const lab15 = {
  id: 'lab15',
  titulo: L('Lab 15 — Programação e automação de redes (omitido)', 'Lab 15 — Network programming and automation (omitted)'),
  nivel: NIVEL.a, cap: 'cap21',
  objetivo: L('Este lab não pode ser feito no eNSP Pro. O Lab Guide manda usar o HCIA-Datacom V2.0 Lab Guide da versão com equipamentos reais.',
    'This lab cannot be done in eNSP Pro. The Lab Guide says to use the real-device version of the HCIA-Datacom V2.0 Lab Guide.'),
  topologia: [],
  passos: [
    P('p1', 'Estudar a teoria', 'Study the theory', [
      T('Revise o capítulo 21 (Python, Paramiko e o exemplo de automação) e, se tiver equipamento real, siga a versão do Lab Guide para dispositivos reais.', 'Review chapter 21 (Python, Paramiko and the automation example) and, if you have real equipment, follow the real-device version of the Lab Guide.'),
      A('Nenhum passo de simulador foi incluído aqui para não inventar procedimento fora do material.', 'No simulator steps are included here to avoid inventing a procedure outside the material.')
    ])
  ],
  verificacao: [],
  problemasComuns: []
};

const lab16 = {
  id: 'lab16',
  titulo: L('Lab 16 — Troubleshooting de rede', 'Lab 16 — Network troubleshooting'),
  nivel: NIVEL.a, cap: 'cap22',
  objetivo: L('Importar uma configuração com falhas e resolver quatro problemas típicos: terminal cabeado sem IP, falha de conectividade L3, AP que não fica online e STA que não vê o SSID.',
    'Import a faulty configuration and fix four typical problems: wired terminal without an IP, L3 connectivity failure, AP not going online and STA not seeing the SSID.'),
  topologia: [
    T('R1 (ENSP-AR), Core1, ACC1 e ACC2 (ENSP-LSW), WAC1 (ENSP-AC), AP1 (ENSP-AP) e uma STA. Core1 é núcleo, gateway e servidor DHCP; a VLANIF 101 de ACC2 simula o terminal cabeado; OSPF em Core1, WAC1 e R1; WAC1 e AP1 em rede L3, encaminhamento direto.',
      'R1 (ENSP-AR), Core1, ACC1 and ACC2 (ENSP-LSW), WAC1 (ENSP-AC), AP1 (ENSP-AP) and a STA. Core1 is core, gateway and DHCP server; ACC2 VLANIF 101 simulates the wired terminal; OSPF on Core1, WAC1 and R1; WAC1 and AP1 on an L3 network, direct forwarding.'),
    CAMPUS_TOPO(false),
    { tipo: 'tabela', cabecalho: ['VLAN', L('Uso', 'Use')], linhas: [
      ['3', L('Gerência dos APs (192.168.3.0/24)', 'AP management (192.168.3.0/24)')],
      ['10 / 11', L('Interconexão Core1–R1 / Core1–WAC1', 'Core1–R1 / Core1–WAC1 interconnection')],
      ['100', L('Serviço das STAs (192.168.100.0/24); SSID HCIA-Guest', 'STA service (192.168.100.0/24); SSID HCIA-Guest')],
      ['101', L('Serviço cabeado (192.168.101.0/24)', 'Wired service (192.168.101.0/24)')]
    ]},
    A('A tabela de IPs do Lab Guide saiu embaralhada na extração; a topologia acima foi montada com a pré-configuração e o LLDP do lab 17, que usa a mesma rede.', 'The Lab Guide IP table came out scrambled in extraction; the topology above was built from the pre-configuration and from lab 17 LLDP, which uses the same network.')
  ],
  passos: [
    P('p1', 'Importar a pré-configuração', 'Import the pre-configuration', [
      T('Cole cada bloco na visão de sistema do dispositivo correspondente.', 'Paste each block in the system view of the matching device.'),
      C('R1', 'R1', `sysname R1
interface GE0/0/2
 ip address 192.168.10.2 255.255.255.252
interface LoopBack0
 ip address 10.0.2.2 255.255.255.255
ospf 1 router-id 10.0.2.2
 area 0.0.0.0
  network 192.168.10.2 0.0.0.0
lldp enable`),
      C('WAC1', 'WAC1', `sysname WAC1
vlan batch 11 100
interface Vlanif11
 ip address 192.168.11.2 255.255.255.252
interface GE0/0/2
 port link-type access
 port default vlan 11
interface LoopBack0
 ip address 10.0.3.3 255.255.255.255
ospf 1 router-id 10.0.3.3
 area 0.0.0.0
  network 10.0.3.3 0.0.0.0
  network 192.168.11.2 0.0.0.0
wlan
 security-profile name HCIA-WLAN
  security open
 ssid-profile name HCIA-WLAN
  ssid HCIA-Guest
 vap-profile name HCIA-WLAN
  service-vlan vlan-id 100
  security-profile HCIA-WLAN
 regulatory-domain-profile name default
 ap-group name ap-group1
  radio 0
   vap-profile HCIA-WLAN wlan 1
   calibrate auto-channel-select disable
capwap source interface vlanif 11
Huawei@123
Huawei@123
admin
Huawei@123
Huawei@123
Huawei@123
Huawei@123`),
      A('Depois de <code>capwap source interface vlanif 11</code> o Lab Guide lista só respostas (Huawei@123, admin...) sem mostrar as perguntas. Responda aos prompts que aparecerem com esses valores, na ordem (a confirmar na sua versão).', 'After <code>capwap source interface vlanif 11</code> the Lab Guide only lists answers (Huawei@123, admin...) without showing the questions. Answer the prompts that appear with these values, in order (to be confirmed in your version).'),
      C('Core1', 'Core1', `sysname Core1
dhcp enable
vlan batch 3 10 to 11 100 to 101
interface Vlanif3
 ip address 192.168.3.254 255.255.255.0
 dhcp select interface
 dhcp server gateway-list 192.168.3.254
 dhcp server option 43 sub-option 2 ip-address 192.168.11.2
interface Vlanif10
 ip address 192.168.10.1 255.255.255.252
interface Vlanif11
 ip address 192.168.11.1 255.255.255.252
interface Vlanif100
 ip address 192.168.100.254 255.255.255.0
 dhcp select interface
 dhcp server gateway-list 192.168.100.254
interface Vlanif101
 shutdown
 ip address 192.168.101.254 255.255.255.0
 dhcp select interface
 dhcp server gateway-list 192.168.101.254
interface GE1/0/1
 port link-type access
 port default vlan 10
interface GE1/0/2
 port link-type access
 port default vlan 11
interface GE1/0/5
 port link-type trunk
 undo port trunk allow-pass vlan 1
 port trunk allow-pass vlan 3 100
interface GE1/0/6
 port link-type trunk
 port trunk allow-pass vlan 101
interface LoopBack0
 ip address 10.0.1.1 255.255.255.255
ospf 1 router-id 10.0.1.1
 area 0.0.0.0
  network 10.0.1.1 0.0.0.0
  network 192.168.3.0 0.0.0.255
  network 192.168.10.1 0.0.0.0
  network 192.168.11.1 0.0.0.0
  network 192.168.100.0 0.0.0.255
  network 192.168.101.0 0.0.0.255`),
      C('ACC1', 'ACC1', `sysname ACC1
dhcp enable
dhcp snooping enable
vlan batch 3 100
interface GE1/0/2
 port link-type trunk
 undo port trunk allow-pass vlan 1
 port trunk allow-pass vlan 3 100
 dhcp snooping enable
 dhcp snooping trusted
interface GE1/0/4
 port link-type trunk
 port trunk pvid vlan 3
 undo port trunk allow-pass vlan 1
 port trunk allow-pass vlan 3 100
 dhcp snooping enable`),
      C('ACC2', 'ACC2', `sysname ACC2
vlan batch 101
interface Vlanif101
 ip address dhcp-alloc
interface GE1/0/2
 port link-type trunk
 undo port trunk allow-pass vlan 1
 port trunk allow-pass vlan 101`),
      T('As falhas estão de propósito na pré-configuração: não corrija antes dos passos seguintes.', 'The faults are in the pre-configuration on purpose: do not fix them before the next steps.')
    ]),
    P('p2', 'Falha 1: terminal cabeado sem IP', 'Fault 1: wired terminal without an IP', [
      C('Diagnóstico', 'Diagnosis', `[ACC2] ping 192.168.101.254
[ACC2] display interface brief | include up
[ACC2] display vlan
[Core1] display vlan
[ACC2] interface Vlanif 101
[ACC2-Vlanif101] display this
[ACC2-Vlanif101] quit
[Core1] display ip pool interface Vlanif101
[Core1] display interface Vlanif 101`),
      T('Roteiro do Lab Guide: link físico OK → VLAN 101 permitida → cliente DHCP OK → pool OK mas nada alocado → VLANIF 101 de Core1 em <strong>Administratively DOWN</strong> (há um <code>shutdown</code>).', 'Lab Guide path: physical link OK → VLAN 101 allowed → DHCP client OK → pool OK but nothing allocated → Core1 VLANIF 101 is <strong>Administratively DOWN</strong> (there is a <code>shutdown</code>).'),
      C('Correção', 'Fix', `[Core1] interface Vlanif 101
[Core1-Vlanif101] undo shutdown
[Core1-Vlanif101] quit
[ACC2] display ip interface Vlanif 101
[ACC2] ping -a 192.168.101.43 192.168.101.254`),
      A('Use no <code>ping -a</code> o IP que a VLANIF 101 de ACC2 recebeu (o guia mostra 192.168.101.43).', 'In <code>ping -a</code> use the IP that ACC2 VLANIF 101 received (the guide shows 192.168.101.43).')
    ]),
    P('p3', 'Falha 2: conectividade L3', 'Fault 2: L3 connectivity', [
      C('Diagnóstico', 'Diagnosis', `[Core1] ping 10.0.2.2
[Core1] display interface brief | include up
[Core1] display ip interface brief
[R1] display ip interface brief
[Core1] display ip routing-table
[R1] display ip routing-table
[R1] ospf 1
[R1-ospf-1] display this`),
      T('O vizinho OSPF está normal, mas R1 não anuncia a LoopBack0: falta o <code>network</code> dela.', 'The OSPF neighbor is fine, but R1 does not advertise LoopBack0: its <code>network</code> statement is missing.'),
      C('Correção', 'Fix', `[R1-ospf-1] area 0
[R1-ospf-1-area-0.0.0.0] network 10.0.2.2 0.0.0.0
[R1-ospf-1-area-0.0.0.0] quit
[R1-ospf-1] quit
[Core1] display ip routing-table
[Core1] ping 10.0.2.2`)
    ]),
    P('p4', 'Falha 3: AP1 não fica online', 'Fault 3: AP1 does not go online', [
      C('Diagnóstico', 'Diagnosis', `[WAC1] display ap all
[WAC1] display ap online-fail-record all`),
      T('O AP aparece como <code>unauth</code> e o motivo é “The AP is not in the MAC whitelist”.', 'The AP shows as <code>unauth</code> and the reason is “The AP is not in the MAC whitelist”.'),
      C('Correção', 'Fix', `[WAC1] wlan
[WAC1-wlan] ap-id 1 ap-mac fa53-fa95-0060
[WAC1-wlan-ap-1] ap-name AP1
[WAC1-wlan-ap-1] ap-group ap-group1
[WAC1-wlan-ap-1] quit
[WAC1-wlan] quit
[WAC1] display ap all`),
      A('Use o MAC do seu AP1 (aparece em <code>display ap all</code>).', 'Use your AP1’s MAC (shown in <code>display ap all</code>).')
    ]),
    P('p5', 'Falha 4: STA não vê o SSID', 'Fault 4: STA does not see the SSID', [
      ...STA_LIGAR('HCIA-Guest').slice(0, 1),
      C('Diagnóstico', 'Diagnosis', `PC> wnmcli device wifi list --rescan yes
[WAC1] display vap all
[WAC1] wlan
[WAC1-wlan] display this`),
      T('A STA só vê “HUAWEI-WLAN”: o perfil SSID HCIA-WLAN existe, mas não está vinculado ao perfil VAP.', 'The STA only sees “HUAWEI-WLAN”: the HCIA-WLAN SSID profile exists but is not bound to the VAP profile.'),
      C('Correção', 'Fix', `[WAC1-wlan] vap-profile name HCIA-WLAN
[WAC1-wlan-vap-prof-HCIA-WLAN] ssid-profile HCIA-WLAN
[WAC1-wlan-vap-prof-HCIA-WLAN] quit
[WAC1-wlan] quit
[WAC1] display vap all`)
    ])
  ],
  verificacao: [
    C('Testes finais', 'Final tests', `PC> wnmcli device wifi connect HCIA-Guest
PC> ping 192.168.100.254
PC> ping 10.0.3.3
[WAC1] display station all
[Core1] display ip pool interface Vlanif100 used
[ACC2] ping 10.0.2.2
[Core1] display ip pool interface Vlanif101 used`),
    LI(null, null, [
      L('Quiz do lab: para testar conectividade usam-se <code>ping</code> (alcance) e <code>tracert</code> (caminho salto a salto).', 'Lab quiz: connectivity is tested with <code>ping</code> (reachability) and <code>tracert</code> (hop-by-hop path).'),
      L('Quiz do lab: causas de AP offline: hardware (dispositivo, conexão, energia) ou software (DHCP, interconexão, autenticação de AP, listas branca/negra, versão incompatível, licenças insuficientes no WAC).', 'Lab quiz: causes of an offline AP: hardware (device, connection, power) or software (DHCP, interworking, AP authentication, white/black lists, mismatched version, insufficient WAC licenses).')
    ])
  ],
  problemasComuns: [LI(null, null, [
    L('Pré-configuração colada na visão errada: cole na visão de sistema (<code>system-view</code>).', 'Pre-configuration pasted in the wrong view: paste it in the system view (<code>system-view</code>).'),
    L('Siga a ordem: L2 → DHCP → L3 → WLAN. Falhas de baixo impedem testar as de cima.', 'Follow the order: L2 → DHCP → L3 → WLAN. Lower faults prevent testing upper ones.')
  ])]
};

const lab17 = {
  id: 'lab17',
  titulo: L('Lab 17 — Implantação de rede de campus', 'Lab 17 — Campus network deployment'),
  nivel: NIVEL.a, cap: 'cap23',
  objetivo: L('Montar um campus pequeno completo: VLANs, STP, IPs, DHCP e DHCP snooping, OSPF, WLAN, NAT de saída só para usuários cabeados, STelnet para gerência e backup da configuração por FTP.',
    'Build a complete small campus: VLANs, STP, IPs, DHCP and DHCP snooping, OSPF, WLAN, egress NAT for wired users only, STelnet for management and configuration backup via FTP.'),
  topologia: [
    T('Mesma rede do lab 16 mais R2 (ENSP-AR) simulando a Internet. Core1 é a ponte raiz; PC1 é o terminal sem fio; a VLANIF 101 de ACC2 simula o terminal cabeado.', 'Same network as lab 16 plus R2 (ENSP-AR) simulating the Internet. Core1 is the root bridge; PC1 is the wireless terminal; ACC2 VLANIF 101 simulates the wired terminal.'),
    CAMPUS_TOPO(true),
    LIG(null, [
      ['R1 GE0/0/1 — R2 GE0/0/1', L('“Pública” 1.2.3.0/24 (R1 .4, R2 .100)', '“Public” 1.2.3.0/24 (R1 .4, R2 .100)')],
      ['ACC2 GE1/0/4', L('Access VLAN 101 (terminal cabeado)', 'Access VLAN 101 (wired terminal)')],
      [L('Gerência VLAN 2', 'Management VLAN 2'), 'Core1 .254 · ACC1 192.168.2.1 · ACC2 192.168.2.2']
    ]),
    T('Ligações conferidas com o <code>display lldp neighbor brief</code> de Core1 no Lab Guide.', 'Links checked against Core1’s <code>display lldp neighbor brief</code> in the Lab Guide.'),
    A('As tabelas de VLANs e de IPs do Lab Guide saíram desalinhadas na extração (por exemplo, VLAN 10 aparece como “gerência dos APs”). Os valores acima seguem os comandos: VLAN 2 = gerência dos switches, 3 = gerência dos APs, 10 = Core1–R1, 11 = Core1–WAC1, 100 = STAs, 101 = cabeados.',
      'The Lab Guide VLAN and IP tables came out misaligned in extraction (for example, VLAN 10 appears as “AP management”). The values above follow the commands: VLAN 2 = switch management, 3 = AP management, 10 = Core1–R1, 11 = Core1–WAC1, 100 = STAs, 101 = wired.')
  ],
  passos: [
    P('p1', 'Nomes e LLDP', 'Names and LLDP', [C('Conferir vizinhos', 'Check neighbors', `[R1] lldp enable
[Core1] display lldp neighbor brief`)]),
    P('p2', 'VLANs por interface', 'Interface-based VLANs', [C('Core1, ACC1, ACC2, WAC1', 'Core1, ACC1, ACC2, WAC1', `[Core1] vlan batch 2 to 3 10 to 11 100 to 101
[Core1] interface GE 1/0/1
[Core1-GE1/0/1] port link-type access
[Core1-GE1/0/1] port default vlan 10
[Core1-GE1/0/1] quit
[Core1] interface GE 1/0/2
[Core1-GE1/0/2] port link-type access
[Core1-GE1/0/2] port default vlan 11
[Core1-GE1/0/2] quit
[Core1] interface GE 1/0/5
[Core1-GE1/0/5] port link-type trunk
[Core1-GE1/0/5] port trunk allow-pass vlan 2 3 100
[Core1-GE1/0/5] undo port trunk allow-pass vlan 1
[Core1-GE1/0/5] quit
[Core1] interface GE 1/0/6
[Core1-GE1/0/6] port link-type trunk
[Core1-GE1/0/6] port trunk allow-pass vlan 2 101
[Core1-GE1/0/6] undo port trunk allow-pass vlan 1
[Core1-GE1/0/6] quit
[ACC1] vlan batch 2 to 3 100
[ACC1] interface GE 1/0/2
[ACC1-GE1/0/2] port link-type trunk
[ACC1-GE1/0/2] port trunk allow-pass vlan 2 3 100
[ACC1-GE1/0/2] undo port trunk allow-pass vlan 1
[ACC1-GE1/0/2] quit
[ACC1] interface GE 1/0/4
[ACC1-GE1/0/4] port link-type trunk
[ACC1-GE1/0/4] port trunk allow-pass vlan 3 100
[ACC1-GE1/0/4] port trunk pvid vlan 3
[ACC1-GE1/0/4] undo port trunk allow-pass vlan 1
[ACC1-GE1/0/4] quit
[ACC2] vlan batch 2 101
[ACC2] interface GE 1/0/2
[ACC2-GE1/0/2] port link-type trunk
[ACC2-GE1/0/2] port trunk allow-pass vlan 2 101
[ACC2-GE1/0/2] undo port trunk allow-pass vlan 1
[ACC2-GE1/0/2] quit
[ACC2] interface GE 1/0/4
[ACC2-GE1/0/4] port link-type access
[ACC2-GE1/0/4] port default vlan 101
[ACC2-GE1/0/4] quit
[WAC1] vlan batch 11 100
[WAC1] interface GE 0/0/2
[WAC1-GE0/0/2] port link-type access
[WAC1-GE0/0/2] port default vlan 11
[WAC1-GE0/0/2] quit`),
      T('Com encaminhamento direto e WAC off-path, as interfaces do WAC1 não precisam permitir a VLAN 100.', 'With direct forwarding and an off-path WAC, WAC1’s interfaces do not need to allow VLAN 100.')]),
    P('p3', 'STP com Core1 raiz', 'STP with Core1 as root', [C('Core1, ACC1, ACC2', 'Core1, ACC1, ACC2', `[Core1] stp enable
[ACC1] stp enable
[ACC2] stp enable
[Core1] stp mode stp
[ACC1] stp mode stp
[ACC2] stp mode stp
[Core1] stp root primary
[Core1] display stp brief`)]),
    P('p4', 'Endereços IP', 'IP addresses', [C('Gerência, interconexão, serviço e loopbacks', 'Management, interconnection, service and loopbacks', `[Core1] interface Vlanif 2
[Core1-Vlanif2] ip address 192.168.2.254 24
[Core1-Vlanif2] quit
[Core1] interface Vlanif 3
[Core1-Vlanif3] ip address 192.168.3.254 24
[Core1-Vlanif3] quit
[ACC1] interface Vlanif 2
[ACC1-Vlanif2] ip address 192.168.2.1 24
[ACC1-Vlanif2] quit
[ACC2] interface Vlanif 2
[ACC2-Vlanif2] ip address 192.168.2.2 24
[ACC2-Vlanif2] quit
[Core1] interface Vlanif 10
[Core1-Vlanif10] ip address 192.168.10.1 30
[Core1-Vlanif10] quit
[Core1] interface Vlanif 11
[Core1-Vlanif11] ip address 192.168.11.1 30
[Core1-Vlanif11] quit
[R1] interface GE0/0/2
[R1-GE0/0/2] ip address 192.168.10.2 30
[R1-GE0/0/2] quit
[WAC1] interface Vlanif 11
[WAC1-Vlanif11] ip address 192.168.11.2 30
[WAC1-Vlanif11] quit
[Core1] interface Vlanif 100
[Core1-Vlanif100] ip address 192.168.100.254 24
[Core1-Vlanif100] quit
[Core1] interface Vlanif 101
[Core1-Vlanif101] ip address 192.168.101.254 24
[Core1-Vlanif101] quit
[Core1] interface LoopBack 0
[Core1-LoopBack0] ip address 10.0.1.1 32
[Core1-LoopBack0] quit
[R1] interface LoopBack 0
[R1-LoopBack0] ip address 10.0.2.2 32
[R1-LoopBack0] quit
[WAC1] interface LoopBack 0
[WAC1-LoopBack0] ip address 10.0.3.3 32
[WAC1-LoopBack0] quit
[Core1] ping 192.168.10.2
[Core1] ping 192.168.11.2
[Core1] ping 192.168.2.1
[Core1] ping 192.168.2.2`)]),
    P('p5', 'DHCP e DHCP snooping', 'DHCP and DHCP snooping', [
      C('Core1 (servidor)', 'Core1 (server)', `[Core1] dhcp enable
[Core1] interface Vlanif 3
[Core1-Vlanif3] dhcp select interface
[Core1-Vlanif3] dhcp server gateway-list 192.168.3.254
[Core1-Vlanif3] dhcp server option 43 sub-option 2 ip-address 192.168.11.2
[Core1-Vlanif3] quit
[Core1] interface Vlanif 100
[Core1-Vlanif100] dhcp select interface
[Core1-Vlanif100] dhcp server gateway-list 192.168.100.254
[Core1-Vlanif100] quit
[Core1] interface Vlanif 101
[Core1-Vlanif101] dhcp select interface
[Core1-Vlanif101] dhcp server gateway-list 192.168.101.254
[Core1-Vlanif101] quit`),
      T('A opção 43 informa ao AP o IP do WAC (192.168.11.2), que está em outra rede.', 'Option 43 tells the AP the WAC IP (192.168.11.2), which is on another network.'),
      C('ACC1 e ACC2 (snooping)', 'ACC1 and ACC2 (snooping)', `[ACC1] dhcp enable
[ACC1] dhcp snooping enable
[ACC1] interface GE 1/0/2
[ACC1-GE1/0/2] dhcp snooping enable
[ACC1-GE1/0/2] dhcp snooping trusted
[ACC1-GE1/0/2] quit
[ACC1] interface GE 1/0/4
[ACC1-GE1/0/4] dhcp snooping enable
[ACC1-GE1/0/4] quit
[ACC2] dhcp enable
[ACC2] dhcp snooping enable
[ACC2] interface GE 1/0/2
[ACC2-GE1/0/2] dhcp snooping enable
[ACC2-GE1/0/2] dhcp snooping trusted
[ACC2-GE1/0/2] quit
[ACC2] interface GE 1/0/4
[ACC2-GE1/0/4] dhcp snooping enable
[ACC2-GE1/0/4] quit`),
      A('Nota do Lab Guide: a versão atual do eNSP Pro não repassa DHCP entre cliente e servidor através de um switch; por isso o DHCP snooping é configurado no switch intermediário.', 'Lab Guide note: the current eNSP Pro version does not pass DHCP between client and server through a switch; that is why DHCP snooping is configured on the transit switch.'),
      C('Terminal cabeado e testes', 'Wired terminal and tests', `[ACC1] display lldp neighbor interface GE 1/0/4
[ACC2] interface Vlanif 101
[ACC2-Vlanif101] ip address dhcp-alloc
[ACC2-Vlanif101] quit
[ACC2] display ip interface Vlanif 101
[ACC2] ping -a 192.168.101.192 192.168.101.254`)
    ]),
    P('p6', 'OSPF', 'OSPF', [C('Core1, R1, WAC1', 'Core1, R1, WAC1', `[Core1] ospf 1 router-id 10.0.1.1
[Core1-ospf-1] area 0
[Core1-ospf-1-area-0.0.0.0] network 192.168.10.1 0.0.0.0
[Core1-ospf-1-area-0.0.0.0] network 192.168.11.1 0.0.0.0
[Core1-ospf-1-area-0.0.0.0] network 192.168.3.0 0.0.0.255
[Core1-ospf-1-area-0.0.0.0] network 192.168.100.0 0.0.0.255
[Core1-ospf-1-area-0.0.0.0] network 192.168.101.0 0.0.0.255
[Core1-ospf-1-area-0.0.0.0] network 10.0.1.1 0.0.0.0
[Core1-ospf-1-area-0.0.0.0] quit
[Core1-ospf-1] quit
[R1] ospf 1 router-id 10.0.2.2
[R1-ospf-1] area 0
[R1-ospf-1-area-0.0.0.0] network 192.168.10.2 0.0.0.0
[R1-ospf-1-area-0.0.0.0] network 10.0.2.2 0.0.0.0
[R1-ospf-1-area-0.0.0.0] quit
[R1-ospf-1] quit
[WAC1] ospf 1 router-id 10.0.3.3
[WAC1-ospf-1] area 0
[WAC1-ospf-1-area-0.0.0.0] network 192.168.11.2 0.0.0.0
[WAC1-ospf-1-area-0.0.0.0] network 10.0.3.3 0.0.0.0
[WAC1-ospf-1-area-0.0.0.0] quit
[WAC1-ospf-1] quit
[Core1] display ospf peer
[ACC2] ping -a 192.168.101.192 10.0.2.2
[WAC1] ping 192.168.3.203`),
      A('192.168.101.192 (ACC2) e 192.168.3.203 (AP1) são IPs obtidos por DHCP no ambiente do guia: use os do seu.', '192.168.101.192 (ACC2) and 192.168.3.203 (AP1) are DHCP-assigned IPs in the guide’s environment: use yours.')]),
    P('p7', 'Serviço WLAN', 'WLAN service', [
      C('AP online', 'AP online', `[WAC1] wlan
[WAC1-wlan] regulatory-domain-profile name default
[WAC1-wlan-regulate-domain-default] country-code cn
[WAC1-wlan-regulate-domain-default] quit
[WAC1-wlan] ap-group name ap-group1
[WAC1-wlan-ap-group-ap-group1] regulatory-domain-profile default
[WAC1-wlan-ap-group-ap-group1] quit
[WAC1-wlan] quit
[WAC1] capwap source interface vlanif 11
[WAC1] wlan
[WAC1-wlan] ap auth-mode mac-auth
[WAC1-wlan] ap-id 1 ap-mac fa53-fa95-0060
[WAC1-wlan-ap-1] ap-name AP1
[WAC1-wlan-ap-1] ap-group ap-group1
[WAC1-wlan-ap-1] quit
[WAC1-wlan] quit
[WAC1] display ap all`),
      C('SSID HCIA-Guest', 'SSID HCIA-Guest', `[WAC1] wlan
[WAC1-wlan] security-profile name HCIA-WLAN
[WAC1-wlan-sec-prof-HCIA-WLAN] security open
[WAC1-wlan-sec-prof-HCIA-WLAN] quit
[WAC1-wlan] ssid-profile name HCIA-WLAN
[WAC1-wlan-ssid-prof-HCIA-WLAN] ssid HCIA-Guest
[WAC1-wlan-ssid-prof-HCIA-WLAN] quit
[WAC1-wlan] vap-profile name HCIA-WLAN
[WAC1-wlan-vap-prof-HCIA-WLAN] forward-mode direct-forward
[WAC1-wlan-vap-prof-HCIA-WLAN] service-vlan vlan-id 100
[WAC1-wlan-vap-prof-HCIA-WLAN] security-profile HCIA-WLAN
[WAC1-wlan-vap-prof-HCIA-WLAN] ssid-profile HCIA-WLAN
[WAC1-wlan-vap-prof-HCIA-WLAN] quit
[WAC1-wlan] ap-group name ap-group1
[WAC1-wlan-ap-group-ap-group1] vap-profile HCIA-WLAN wlan 1 radio 0
[WAC1-wlan-ap-group-ap-group1] radio 0
[WAC1-wlan-ap-group-ap-group1-radio-0] calibrate auto-channel-select disable
[WAC1-wlan-ap-group-ap-group1-radio-0] quit
[WAC1-wlan-ap-group-ap-group1] quit
[WAC1-wlan] quit
[WAC1] display vap all`),
      A('Use o MAC do AP1 que o <code>display lldp neighbor interface GE 1/0/4</code> de ACC1 mostrar. O <code>capwap source</code> pode pedir a PSK do DTLS, como no lab 14.', 'Use the AP1 MAC shown by ACC1 <code>display lldp neighbor interface GE 1/0/4</code>. <code>capwap source</code> may ask for the DTLS PSK, as in lab 14.')
    ]),
    P('p8', 'NAT de saída', 'Egress NAT', [C('R1 e R2', 'R1 and R2', `[R1] interface GE 0/0/1
[R1-GE0/0/1] ip address 1.2.3.4 24
[R1-GE0/0/1] quit
[R2] interface GE 0/0/1
[R2-GE0/0/1] ip address 1.2.3.100 24
[R2-GE0/0/1] quit
[R1] nat-policy
[R1-policy-nat] rule name policy_nat1
[R1-policy-nat-rule-policy_nat1] source-address 192.168.101.0 24
[R1-policy-nat-rule-policy_nat1] action source-nat easy-ip
[R1-policy-nat-rule-policy_nat1] quit
[R1-policy-nat] quit
[R1] interface GE 0/0/1
[R1-GE0/0/1] nat enable
[R1-GE0/0/1] quit
[R1] ospf 1
[R1-ospf-1] default-route-advertise always
[R1-ospf-1] quit
[ACC2] ping -a 192.168.101.192 1.2.3.100
[R1] display session all verbose`),
      T('Só a rede cabeada (192.168.101.0/24) é traduzida; a rota padrão anunciada por R1 leva o tráfego interno até a saída.', 'Only the wired network (192.168.101.0/24) is translated; the default route advertised by R1 brings internal traffic to the egress.')]),
    P('p9', 'STelnet para ACC1 e ACC2', 'STelnet to ACC1 and ACC2', [
      C('Servidores (ACC1; repita em ACC2 com admin2)', 'Servers (ACC1; repeat on ACC2 with admin2)', `[ACC1] user-interface vty 0 4
[ACC1-ui-vty0-4] authentication-mode aaa
[ACC1-ui-vty0-4] protocol inbound ssh
[ACC1-ui-vty0-4] user privilege level 3
[ACC1-ui-vty0-4] quit
[ACC1] aaa
[ACC1-aaa] local-user admin1 password
Please enter new password: Huawei@123
Please confirm new password: Huawei@123
[ACC1-aaa] local-user admin1 service-type ssh
[ACC1-aaa] local-user admin1 privilege level 3
[ACC1-aaa] quit
[ACC1] ssh user admin1
[ACC1] ssh user admin1 authentication-type password
[ACC1] stelnet server enable
[ACC1] ssh server-source all-interface
[ACC1] ssh user admin1 service-type stelnet
[ACC1] ssh server port 1025`),
      C('Cliente Core1', 'Client Core1', `[Core1] ssh client first-time enable
[Core1] quit
<Core1> stelnet 192.168.2.1 1025
[ACC1] display users
<ACC1> quit
<Core1> stelnet 192.168.2.2 1025
[ACC2] display users
<ACC2> quit`),
      T('O servidor SSH usa a porta 1025, por isso ela vai no comando <code>stelnet</code>.', 'The SSH server uses port 1025, so it goes in the <code>stelnet</code> command.')
    ]),
    P('p10', 'Backup por FTP', 'FTP backup', [
      C('Servidor WAC1', 'Server WAC1', `<Core1> save test1.cfg
<Core1> dir
<WAC1> install feature-software WEAKEA
<WAC1> system-view
[WAC1] ftp server enable
[WAC1] ftp server source all-interface
[WAC1] aaa
[WAC1-aaa] local-user admin3 password
[WAC1-aaa] local-user admin3 privilege level 3
[WAC1-aaa] local-user admin3 service-type ftp
[WAC1-aaa] local-user admin3 ftp-directory flash:/
[WAC1-aaa] quit
[WAC1] acl number 2001
[WAC1-acl4-basic-2001] rule 5 permit source 192.168.11.1 0
[WAC1-acl4-basic-2001] rule 10 deny
[WAC1-acl4-basic-2001] quit
[WAC1] ftp server acl 2001`),
      C('Cliente Core1', 'Client Core1', `<Core1> install feature-software WEAKEA
<Core1> ftp 192.168.11.2
[ftp] ascii
[ftp] put test1.cfg
[ftp] quit
<WAC1> dir`),
      T('A ACL 2001 só deixa o IP de Core1 (192.168.11.1) acessar o FTP do WAC1. A senha de admin3 é Huawei@123.', 'ACL 2001 only lets Core1’s IP (192.168.11.1) reach WAC1’s FTP. The admin3 password is Huawei@123.')
    ]),
    P('p11', 'Testar com o PC1 sem fio', 'Test with wireless PC1', [...STA_LIGAR('HCIA-Guest'), C('Teste', 'Test', `PC> ping 192.168.100.254
[WAC1] display station all`)])
  ],
  verificacao: [
    C('Resultados esperados', 'Expected results', `[WAC1] display ap all          //AP1 nor
PC> ping 192.168.100.254      //PC1 reaches its gateway
[ACC2] ping -a 192.168.101.x 1.2.3.100   //wired user reaches the public network
<Core1> stelnet 192.168.2.1 1025         //<ACC1>
<WAC1> dir                    //test1.cfg`),
    T('Quiz do lab: com encaminhamento em túnel, o tráfego sem fio vai do AP1 ao WAC1 pelo túnel CAPWAP; então GE0/0/2 do WAC1 e GE1/0/2 do Core1 precisariam permitir a VLAN 100.', 'Lab quiz: with tunnel forwarding, wireless traffic goes from AP1 to WAC1 through the CAPWAP tunnel; so WAC1 GE0/0/2 and Core1 GE1/0/2 would need to allow VLAN 100.')
  ],
  problemasComuns: [LI(null, null, [
    L('AP ou terminal sem IP: confira o DHCP snooping no switch de acesso (exigido pelo eNSP Pro) e a interface confiável no uplink.', 'AP or terminal without an IP: check DHCP snooping on the access switch (required by eNSP Pro) and the trusted uplink interface.'),
    L('PC1 sem Internet é o esperado: só a rede 192.168.101.0/24 passa pelo NAT.', 'PC1 without Internet is expected: only 192.168.101.0/24 goes through NAT.'),
    L('<code>stelnet</code> sem a porta 1025 falha, porque o servidor não escuta mais na 22.', '<code>stelnet</code> without port 1025 fails, because the server no longer listens on 22.'),
    L('FTP recusado em WAC1: o IP de origem do Core1 não é 192.168.11.1 (ACL 2001) ou falta WEAKEA.', 'FTP refused on WAC1: Core1’s source IP is not 192.168.11.1 (ACL 2001) or WEAKEA is missing.')
  ])]
};

module.exports = { guias: [lab14, lab15, lab16, lab17] };
