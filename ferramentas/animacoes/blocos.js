// Blocos novos dos resumos (ícones e animações). "depois" = índice do bloco existente após o qual
// o novo bloco entra (-1 = no início do tópico). Inserido por ferramentas/inserir-blocos.js.
module.exports = [
{ cap: 'cap01', topico: 'dispositivos', depois: -1,
  pt: { tipo: 'icones', itens: [
    ['pc', 'PC / terminal com fio', 'Computador do usuário, ligado por cabo ao switch de acesso.'],
    ['notebook', 'STA (terminal sem fio)', 'Notebook, celular ou outro terminal 802.11 que se conecta ao AP.'],
    ['servidor', 'Servidor', 'Oferece serviços e armazenamento; costuma ficar no data center.'],
    ['switch', 'Switch de acesso', 'Liga PCs e APs do andar à rede e encaminha quadros pelo MAC.'],
    ['core', 'Switch de núcleo (camada 3)', 'Centro do campus: interliga os switches de acesso, o data center e a saída.'],
    ['roteador', 'Roteador', 'Encaminha pacotes pelo IP de destino e liga o campus à WAN/Internet.'],
    ['firewall', 'Firewall', 'Fica na saída da rede e isola a rede interna da externa.'],
    ['ap', 'AP (ponto de acesso)', 'Dá o sinal sem fio aos terminais (Fat, Fit ou Cloud AP).'],
    ['wac', 'WAC', 'Controlador de acesso sem fio: gerencia e configura os Fit APs.'],
    ['nuvem', 'Internet / rede externa', 'Redes fora do campus, alcançadas pela saída (roteador e firewall).']
  ] },
  en: { tipo: 'icones', itens: [
    ['pc', 'PC / wired terminal', 'User computer, cabled to the access switch.'],
    ['notebook', 'STA (wireless terminal)', 'Laptop, phone or other 802.11 terminal that connects to the AP.'],
    ['servidor', 'Server', 'Provides services and storage; usually sits in the data center.'],
    ['switch', 'Access switch', 'Connects the floor\'s PCs and APs to the network and forwards frames by MAC.'],
    ['core', 'Core switch (layer 3)', 'Center of the campus: links the access switches, the data center and the egress.'],
    ['roteador', 'Router', 'Forwards packets by destination IP and connects the campus to the WAN/Internet.'],
    ['firewall', 'Firewall', 'Sits at the network egress and isolates the internal network from the external one.'],
    ['ap', 'AP (access point)', 'Provides the wireless signal to terminals (Fat, Fit or Cloud AP).'],
    ['wac', 'WAC', 'Wireless access controller: manages and configures the Fit APs.'],
    ['nuvem', 'Internet / external network', 'Networks outside the campus, reached through the egress (router and firewall).']
  ] } },

{ cap: 'cap01', topico: 'processo', depois: 1,
  pt: { tipo: 'animacao', id: 'a-campus', titulo: 'O percurso de um pacote, do PC a um site na Internet', passos: [
    'O PC (remetente) encapsula os dados: adiciona os cabeçalhos com os endereços de origem e de destino.',
    'O switch de acesso do andar lê o <strong>MAC de destino</strong> e encaminha o quadro em direção ao núcleo.',
    'O switch de núcleo (gateway do campus) desencapsula, lê o <strong>IP de destino</strong>, encapsula de novo e manda para a saída.',
    'Na saída, o <strong>firewall</strong> aplica as políticas de segurança entre a rede interna e a externa e deixa o pacote passar.',
    'O <strong>roteador</strong> de saída leva o pacote à Internet; cada roteador no caminho desencapsula, decide e encapsula de novo.',
    'O pacote chega ao servidor, que verifica, desencapsula e entrega os dados à aplicação.'
  ] },
  en: { tipo: 'animacao', id: 'a-campus', titulo: 'The journey of a packet, from a PC to a website on the Internet', passos: [
    'The PC (sender) encapsulates the data: it adds the headers with the source and destination addresses.',
    'The floor\'s access switch reads the <strong>destination MAC</strong> and forwards the frame toward the core.',
    'The core switch (campus gateway) decapsulates, reads the <strong>destination IP</strong>, encapsulates again and sends it to the egress.',
    'At the egress, the <strong>firewall</strong> applies the security policies between the internal and external networks and lets the packet through.',
    'The egress <strong>router</strong> takes the packet to the Internet; each router on the way decapsulates, decides and encapsulates again.',
    'The packet reaches the server, which checks it, decapsulates it and hands the data to the application.'
  ] } },

{ cap: 'cap02', topico: 'encapsulamento', depois: 1,
  pt: { tipo: 'animacao', id: 'a-encapsulamento', titulo: 'Encapsulamento e desencapsulamento no caminho', passos: [
    'O navegador gera os dados da aplicação (HTTP).',
    'O TCP acrescenta o seu cabeçalho, com as portas de origem e destino: a PDU vira <strong>segmento</strong>.',
    'O IP acrescenta o cabeçalho com os IPs de origem e destino: vira <strong>pacote</strong>.',
    'A Ethernet acrescenta o cabeçalho (MACs) e o trailer <strong>FCS</strong>: vira <strong>quadro</strong>, que a camada física envia como bits.',
    'O switch é de <strong>camada 2</strong>: olha só o cabeçalho Ethernet e encaminha (switching).',
    'O roteador é de <strong>camada 3</strong>: desencapsula até o cabeçalho IP para decidir a rota (roteamento).',
    'O roteador monta um <strong>cabeçalho Ethernet novo</strong> para o próximo trecho; IP, TCP e dados seguem iguais.',
    'No destino, os cabeçalhos saem camada por camada até os dados chegarem à aplicação.'
  ] },
  en: { tipo: 'animacao', id: 'a-encapsulamento', titulo: 'Encapsulation and decapsulation along the path', passos: [
    'The browser generates the application data (HTTP).',
    'TCP adds its header, with the source and destination ports: the PDU becomes a <strong>segment</strong>.',
    'IP adds the header with the source and destination IPs: it becomes a <strong>packet</strong>.',
    'Ethernet adds the header (MACs) and the <strong>FCS</strong> trailer: it becomes a <strong>frame</strong>, which the physical layer sends as bits.',
    'The switch works at <strong>layer 2</strong>: it only looks at the Ethernet header and forwards (switching).',
    'The router works at <strong>layer 3</strong>: it decapsulates up to the IP header to choose the route (routing).',
    'The router builds a <strong>new Ethernet header</strong> for the next hop; IP, TCP and data stay the same.',
    'At the destination, the headers are removed layer by layer until the data reaches the application.'
  ] } },

{ cap: 'cap04', topico: 'switch', depois: 2,
  pt: { tipo: 'animacao', id: 'a-mac', titulo: 'Como o switch aprende MACs, inunda e encaminha', passos: [
    'PC A envia um quadro para C. O switch <strong>aprende o MAC de origem</strong>: MAC A está na GE0/0/1.',
    'MAC C ainda não está na tabela (unicast desconhecido): o switch <strong>inunda</strong> por todas as portas, menos a de entrada. B descarta, pois o quadro não é para ele; C aceita.',
    'C responde para A. O switch aprende MAC C → GE0/0/3.',
    'MAC A já está na tabela: o quadro é <strong>encaminhado</strong> só pela GE0/0/1.',
    'B envia um <strong>broadcast</strong>: o switch aprende MAC B e inunda sem consultar a tabela.'
  ] },
  en: { tipo: 'animacao', id: 'a-mac', titulo: 'How the switch learns MACs, floods and forwards', passos: [
    'PC A sends a frame to C. The switch <strong>learns the source MAC</strong>: MAC A is on GE0/0/1.',
    'MAC C is not in the table yet (unknown unicast): the switch <strong>floods</strong> out of every port except the incoming one. B drops it, since the frame is not for it; C accepts it.',
    'C replies to A. The switch learns MAC C → GE0/0/3.',
    'MAC A is already in the table: the frame is <strong>forwarded</strong> only out of GE0/0/1.',
    'B sends a <strong>broadcast</strong>: the switch learns MAC B and floods without looking up the table.'
  ] } },

{ cap: 'cap04', topico: 'arp', depois: 1,
  pt: { tipo: 'animacao', id: 'a-arp', titulo: 'ARP: descobrindo o MAC a partir do IP', passos: [
    'O Host 1 quer enviar dados para 10.1.1.2, mas o seu cache ARP está vazio: falta o MAC de destino.',
    'Ele envia um <strong>ARP request em broadcast</strong> (DMAC FFFF-FFFF-FFFF). Todos recebem; só o Host 2, dono do IP, processa. O Host 3 descarta.',
    'O Host 2 responde com um <strong>ARP reply em unicast</strong> para o MAC 1. O Host 1 grava 10.1.1.2 → MAC 2 no cache.',
    'Com o MAC no cache, o Host 1 monta o quadro e envia os dados direto para o Host 2.'
  ] },
  en: { tipo: 'animacao', id: 'a-arp', titulo: 'ARP: finding the MAC from the IP', passos: [
    'Host 1 wants to send data to 10.1.1.2, but its ARP cache is empty: the destination MAC is missing.',
    'It sends an <strong>ARP request as a broadcast</strong> (DMAC FFFF-FFFF-FFFF). Everyone receives it; only Host 2, which owns the IP, processes it. Host 3 drops it.',
    'Host 2 answers with an <strong>ARP reply as a unicast</strong> to MAC 1. Host 1 stores 10.1.1.2 → MAC 2 in its cache.',
    'With the MAC in the cache, Host 1 builds the frame and sends the data straight to Host 2.'
  ] } },

{ cap: 'cap05', topico: 'interfaces', depois: 2,
  pt: { tipo: 'animacao', id: 'a-vlan-trunk', titulo: 'Access e trunk: onde a tag entra e sai', passos: [
    'O PC1 não entende tags e envia um quadro <strong>sem tag</strong>.',
    'A porta <strong>access</strong> do SW1 (PVID 10) aceita o quadro e adiciona a <strong>tag da VLAN 10</strong>.',
    'No <strong>trunk</strong>, a VLAN 10 está na lista permitida e é diferente do PVID (1): o quadro sai <strong>com tag</strong>.',
    'A porta access do SW2 (PVID 10) <strong>remove a tag</strong> e entrega ao PC3: tudo sai sem tag numa access.',
    'O mesmo vale para a VLAN 20: tag 20 na entrada, tag 20 no trunk, sem tag até o PC4. O trunk leva várias VLANs no mesmo cabo.',
    'Um broadcast do PC1 fica <strong>só na VLAN 10</strong>: chega ao PC3, mas não ao PC2 nem ao PC4. A VLAN separa os domínios de broadcast.'
  ] },
  en: { tipo: 'animacao', id: 'a-vlan-trunk', titulo: 'Access and trunk: where the tag is added and removed', passos: [
    'PC1 does not understand tags and sends an <strong>untagged</strong> frame.',
    'SW1\'s <strong>access</strong> port (PVID 10) accepts the frame and adds the <strong>VLAN 10 tag</strong>.',
    'On the <strong>trunk</strong>, VLAN 10 is in the allowed list and differs from the PVID (1): the frame leaves <strong>tagged</strong>.',
    'SW2\'s access port (PVID 10) <strong>removes the tag</strong> and delivers to PC3: everything leaves an access port untagged.',
    'The same goes for VLAN 20: tag 20 on entry, tag 20 on the trunk, untagged to PC4. The trunk carries several VLANs on one cable.',
    'A broadcast from PC1 stays <strong>in VLAN 10 only</strong>: it reaches PC3, but not PC2 or PC4. The VLAN separates the broadcast domains.'
  ] } },

{ cap: 'cap05', topico: 'interfaces', depois: 3,
  pt: { tipo: 'animacao', id: 'a-hybrid', titulo: 'Hybrid: hosts de VLANs diferentes acessam o mesmo servidor (exemplo do material)', passos: [
    'Host 1 → servidor. A GE1/0/1 do SW1 (PVID 10) põe a tag 10; a GE1/0/3 tem a 10 como <strong>tagged</strong> e mantém a tag; a GE1/0/1 do SW2 tem a 10 como <strong>untagged</strong>, tira a tag e entrega.',
    'Resposta do servidor: a GE1/0/1 do SW2 (PVID 100) põe a tag 100; o link entre os switches leva a tag; a GE1/0/1 do SW1 tem a 100 como untagged e entrega ao Host 1 sem tag.',
    'Host 2 → servidor funciona do mesmo jeito com a VLAN 20. O servidor recebe sem tag quadros das VLANs 10, 20 e 100: um trunk só tiraria a tag da VLAN do PVID.',
    'Host 1 → Host 2: o quadro está na VLAN 10, mas a GE1/0/2 só tem 20 e 100 nas suas listas. O quadro é <strong>descartado</strong>: os departamentos não se falam na camada 2.'
  ] },
  en: { tipo: 'animacao', id: 'a-hybrid', titulo: 'Hybrid: hosts in different VLANs reach the same server (example from the material)', passos: [
    'Host 1 → server. SW1 GE1/0/1 (PVID 10) adds tag 10; GE1/0/3 has 10 as <strong>tagged</strong> and keeps the tag; SW2 GE1/0/1 has 10 as <strong>untagged</strong>, removes the tag and delivers.',
    'Server reply: SW2 GE1/0/1 (PVID 100) adds tag 100; the link between the switches carries the tag; SW1 GE1/0/1 has 100 as untagged and delivers to Host 1 untagged.',
    'Host 2 → server works the same way with VLAN 20. The server receives untagged frames from VLANs 10, 20 and 100: a trunk would only remove the tag of the PVID VLAN.',
    'Host 1 → Host 2: the frame is in VLAN 10, but GE1/0/2 only has 20 and 100 in its lists. The frame is <strong>discarded</strong>: the departments cannot talk at layer 2.'
  ] } },

{ cap: 'cap06', topico: 'loops', depois: 3,
  pt: { tipo: 'animacao', id: 'a-stp', titulo: 'Loop de camada 2 e como o STP resolve', passos: [
    'Três switches em anel e <strong>sem STP</strong>. O PC envia um broadcast e o SW2 inunda para o SW1 e o SW3.',
    'Cada switch inunda de novo e as cópias giram no anel sem parar: <strong>tempestade de broadcast</strong> e MAC flapping. O quadro Ethernet não tem TTL para morrer.',
    '<strong>Com STP</strong>: o SW1, com o menor BID, vira ponte raiz e, supondo que o SW2 tenha BID menor que o SW3, a porta do SW3 no link SW2–SW3 é <strong>bloqueada</strong>. A topologia vira uma árvore.',
    'O mesmo broadcast agora chega a todos uma vez só: a cópia que vai pelo link SW2–SW3 para na porta bloqueada.',
    'Se o link SW1–SW3 falha, o STP percebe a mudança e <strong>reativa a porta bloqueada</strong>: o SW3 volta a ser alcançado pelo SW2.'
  ] },
  en: { tipo: 'animacao', id: 'a-stp', titulo: 'Layer 2 loop and how STP solves it', passos: [
    'Three switches in a ring and <strong>no STP</strong>. The PC sends a broadcast and SW2 floods it to SW1 and SW3.',
    'Each switch floods again and the copies circle the ring forever: a <strong>broadcast storm</strong> and MAC flapping. The Ethernet frame has no TTL to expire.',
    '<strong>With STP</strong>: SW1, with the lowest BID, becomes the root bridge and, assuming SW2 has a lower BID than SW3, SW3\'s port on the SW2–SW3 link is <strong>blocked</strong>. The topology becomes a tree.',
    'The same broadcast now reaches everyone only once: the copy that goes over the SW2–SW3 link stops at the blocked port.',
    'If the SW1–SW3 link fails, STP detects the change and <strong>reactivates the blocked port</strong>: SW3 is reached through SW2 again.'
  ] } },

{ cap: 'cap07', topico: 'balanceamento', depois: 1,
  pt: { tipo: 'animacao', id: 'a-ethtrunk', titulo: 'Eth-Trunk: balanceamento por fluxo e backup', passos: [
    'Três links físicos entre SW1 e SW2 formam o <strong>Eth-Trunk 1</strong>, uma única interface lógica. O STP não bloqueia nenhum deles.',
    'Balanceamento <strong>por fluxo</strong>: cada fluxo (F1, F2, F3) segue sempre pelo mesmo link membro, o que mantém os pacotes em ordem.',
    'Um link membro falha: o fluxo F3 passa para um link que sobrou e o Eth-Trunk continua no ar, com menos banda.'
  ] },
  en: { tipo: 'animacao', id: 'a-ethtrunk', titulo: 'Eth-Trunk: per-flow load balancing and backup', passos: [
    'Three physical links between SW1 and SW2 form <strong>Eth-Trunk 1</strong>, a single logical interface. STP blocks none of them.',
    '<strong>Per-flow</strong> load balancing: each flow (F1, F2, F3) always uses the same member link, which keeps packets in order.',
    'A member link fails: flow F3 moves to a remaining link and the Eth-Trunk stays up, with less bandwidth.'
  ] } },

{ cap: 'cap08', topico: 'dhcp', depois: 3,
  pt: { tipo: 'animacao', id: 'a-dhcp', titulo: 'DHCP: DISCOVER, OFFER, REQUEST e ACK', passos: [
    'O cliente ainda não tem IP e envia <strong>DISCOVER em broadcast</strong> (destino 255.255.255.255). O switch inunda e o servidor recebe.',
    'O servidor responde com <strong>OFFER</strong>, oferecendo um IP do pool (aqui 192.168.1.1) e as configurações.',
    'O cliente aceita a primeira oferta e envia <strong>REQUEST em broadcast</strong>.',
    'O servidor confirma com <strong>ACK</strong> e o cliente passa a usar o IP.',
    'Em <strong>50% do lease</strong>, o cliente pede a renovação com REQUEST em <strong>unicast</strong>; o ACK renova o lease.'
  ] },
  en: { tipo: 'animacao', id: 'a-dhcp', titulo: 'DHCP: DISCOVER, OFFER, REQUEST and ACK', passos: [
    'The client has no IP yet and sends a <strong>broadcast DISCOVER</strong> (destination 255.255.255.255). The switch floods it and the server receives it.',
    'The server answers with an <strong>OFFER</strong>, offering an IP from the pool (here 192.168.1.1) and the settings.',
    'The client accepts the first offer and sends a <strong>broadcast REQUEST</strong>.',
    'The server confirms with an <strong>ACK</strong> and the client starts using the IP.',
    'At <strong>50% of the lease</strong>, the client asks for renewal with a <strong>unicast</strong> REQUEST; the ACK renews the lease.'
  ] } },

{ cap: 'cap09', topico: 'encaminhamento', depois: 0,
  pt: { tipo: 'animacao', id: 'a-roteamento', titulo: 'Encaminhamento salto a salto: o IP fica, o MAC muda', passos: [
    'O destino está em outra rede, então o PC1 envia ao <strong>gateway</strong>: MAC de destino = MAC do R1; os IPs são os dos PCs.',
    'O R1 vê que o MAC é seu, desencapsula e consulta a tabela de rotas: 192.168.2.0/24 tem próximo salto 10.0.12.2.',
    'O R1 descobre o MAC do próximo salto e <strong>reescreve só o cabeçalho de camada 2</strong>. Os IPs continuam iguais.',
    'O R2 tem uma rota <strong>direta</strong> para 192.168.2.0/24: troca os MACs de novo e entrega ao PC2.'
  ] },
  en: { tipo: 'animacao', id: 'a-roteamento', titulo: 'Hop-by-hop forwarding: the IP stays, the MAC changes', passos: [
    'The destination is in another network, so PC1 sends to the <strong>gateway</strong>: destination MAC = R1\'s MAC; the IPs are the PCs\' addresses.',
    'R1 sees the MAC is its own, decapsulates and looks up the routing table: 192.168.2.0/24 has next hop 10.0.12.2.',
    'R1 finds the next hop\'s MAC and <strong>rewrites only the layer 2 header</strong>. The IPs stay the same.',
    'R2 has a <strong>direct</strong> route to 192.168.2.0/24: it swaps the MACs again and delivers to PC2.'
  ] } },

{ cap: 'cap10', topico: 'adjacencia', depois: 0,
  pt: { tipo: 'animacao', id: 'a-ospf', titulo: 'Formação da adjacência OSPF, estado por estado', passos: [
    'O R1 envia um Hello sem vizinhos conhecidos. Ao recebê-lo, o R2 passa de Down para <strong>Init</strong>.',
    'O R2 responde com um Hello que lista 1.1.1.1; o R1 vê o próprio router ID e vai para <strong>2-Way</strong>. O R1 faz o mesmo e os dois viram vizinhos.',
    '<strong>ExStart</strong>: DDs vazios negociam mestre e escravo. Vence o maior router ID: o R2 é o mestre.',
    '<strong>Exchange</strong>: os DDs levam o resumo de cada LSDB.',
    '<strong>Loading</strong>: o R1 pede com LSR os LSAs que faltam, o R2 envia no LSU e o R1 confirma com LSAck.',
    '<strong>Full</strong>: as LSDBs estão sincronizadas e a adjacência está formada.'
  ] },
  en: { tipo: 'animacao', id: 'a-ospf', titulo: 'OSPF adjacency, state by state', passos: [
    'R1 sends a Hello with no known neighbors. On receiving it, R2 moves from Down to <strong>Init</strong>.',
    'R2 answers with a Hello listing 1.1.1.1; R1 sees its own router ID and goes to <strong>2-Way</strong>. R1 does the same and both become neighbors.',
    '<strong>ExStart</strong>: empty DDs negotiate master and slave. The higher router ID wins: R2 is the master.',
    '<strong>Exchange</strong>: the DDs carry the summary of each LSDB.',
    '<strong>Loading</strong>: R1 requests the missing LSAs with an LSR, R2 sends them in an LSU and R1 confirms with an LSAck.',
    '<strong>Full</strong>: the LSDBs are synchronized and the adjacency is formed.'
  ] } },

{ cap: 'cap14', topico: 'tcp-conexao', depois: 2,
  pt: { tipo: 'animacao', id: 'a-tcp', titulo: 'TCP: three-way handshake, dados e four-way handshake', passos: [
    'PC1 abre a conexão com <strong>SYN = 1</strong> e Seq = a (aleatório).',
    'PC2 responde com <strong>SYN = 1 e ACK = 1</strong>, Seq = b e Ack = a + 1.',
    'PC1 confirma com <strong>ACK = 1</strong>, Seq = a + 1 e Ack = b + 1. A conexão está estabelecida.',
    'PC1 envia 12 bytes com Seq = a + 1; PC2 confirma com <strong>Ack = a + 13</strong> (Seq recebido + tamanho dos dados).',
    'Encerramento: PC1 envia <strong>FIN</strong> e PC2 confirma com ACK. O sentido PC1 → PC2 está fechado.',
    'Quando termina de enviar, PC2 manda o seu <strong>FIN</strong> e PC1 confirma com ACK. Quatro mensagens, porque o TCP é full-duplex.'
  ] },
  en: { tipo: 'animacao', id: 'a-tcp', titulo: 'TCP: three-way handshake, data and four-way handshake', passos: [
    'PC1 opens the connection with <strong>SYN = 1</strong> and Seq = a (random).',
    'PC2 answers with <strong>SYN = 1 and ACK = 1</strong>, Seq = b and Ack = a + 1.',
    'PC1 confirms with <strong>ACK = 1</strong>, Seq = a + 1 and Ack = b + 1. The connection is established.',
    'PC1 sends 12 bytes with Seq = a + 1; PC2 acknowledges with <strong>Ack = a + 13</strong> (received Seq + data length).',
    'Closing: PC1 sends <strong>FIN</strong> and PC2 acknowledges with ACK. The PC1 → PC2 direction is closed.',
    'When it is done sending, PC2 sends its own <strong>FIN</strong> and PC1 acknowledges with ACK. Four messages, because TCP is full-duplex.'
  ] } },

{ cap: 'cap15', topico: 'origem', depois: 1,
  pt: { tipo: 'animacao', id: 'a-nat', titulo: 'NAPT passo a passo (exemplo do material)', passos: [
    'O PC1 acessa o servidor web: origem 192.168.1.1:1025, destino 200.1.2.3:80.',
    'O dispositivo NAT confere as políticas (o tráfego precisa de NAT de origem), escolhe um IP público do pool por <strong>round-robin</strong> (122.1.2.3), atribui uma porta nova e cria a <strong>entrada de sessão</strong>.',
    'O pacote sai para a Internet com origem <strong>122.1.2.3:2048</strong>.',
    'A resposta do servidor volta para 122.1.2.3:2048 e o NAT encontra a entrada na tabela de sessões.',
    'O NAT devolve o destino ao IP e à porta originais (192.168.1.1:1025) e entrega ao PC1.'
  ] },
  en: { tipo: 'animacao', id: 'a-nat', titulo: 'NAPT step by step (example from the material)', passos: [
    'PC1 accesses the web server: source 192.168.1.1:1025, destination 200.1.2.3:80.',
    'The NAT device checks the policies (the traffic needs source NAT), picks a public IP from the pool by <strong>round-robin</strong> (122.1.2.3), assigns a new port and creates the <strong>session entry</strong>.',
    'The packet goes out to the Internet with source <strong>122.1.2.3:2048</strong>.',
    'The server\'s reply comes back to 122.1.2.3:2048 and the NAT device finds the entry in the session table.',
    'The NAT device restores the original destination IP and port (192.168.1.1:1025) and delivers to PC1.'
  ] } },

{ cap: 'cap19', topico: 'encaminhamento', depois: 1,
  pt: { tipo: 'animacao', id: 'a-capwap', titulo: 'Encaminhamento direto x por túnel (CAPWAP)', passos: [
    'Nos dois modos, o AP e o WAC trocam mensagens de <strong>controle</strong> e configuração pelo túnel de controle CAPWAP.',
    '<strong>Encaminhamento direto</strong>: o AP manda os dados do usuário direto para a rede, sem passar pelo WAC.',
    '<strong>Encaminhamento por túnel</strong>: o AP encapsula os dados no túnel de dados CAPWAP até o WAC, que os encaminha para a rede (controle centralizado).'
  ] },
  en: { tipo: 'animacao', id: 'a-capwap', titulo: 'Direct versus tunnel forwarding (CAPWAP)', passos: [
    'In both modes, the AP and the WAC exchange <strong>control</strong> and configuration messages over the CAPWAP control tunnel.',
    '<strong>Direct forwarding</strong>: the AP sends user data straight to the network, without going through the WAC.',
    '<strong>Tunnel forwarding</strong>: the AP encapsulates the data in the CAPWAP data tunnel to the WAC, which forwards it to the network (centralized control).'
  ] } }
];
