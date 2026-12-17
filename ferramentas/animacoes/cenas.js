/* @inicio:cenas */
// Cenas das animações dos resumos. Cada passo pode ter:
//   pacotes: [{ rota: [nós ou {x,y}], cab: [[texto, classe]...], atraso, dur, dy, off, some }]
//   marcas:  [{ no, t: 'x' | 'ok' | 'nota', v: texto, dx, dy, cls, fim }]   (fim = aparece quando o pacote chega)
//   links:   { 'a-b': 'bloq' | 'falha' | 'ativo' | 'tunel' | 'alerta' }       paineis: [{ titulo, cols, linhas, novo }]
//   foco:    [nós em destaque]
// O número de passos tem de ser igual ao número de legendas do bloco "animacao" (validar.js confere).
const cDados = [{ pt: 'Dados', en: 'Data' }, 'dados'];
const cEth = ['ETH', 'eth'], cIp = ['IP', 'ip'], cTcp = ['TCP', 'l4'];
const parado = (no, cab, extra) => Object.assign({ rota: [no], cab, dy: -42, dur: 600 }, extra || {});
const tabMac = (linhas, novo) => ({ titulo: { pt: 'Tabela MAC do SW1', en: 'SW1 MAC table' }, cols: ['MAC', 'Interface'], linhas, novo });

Object.assign(ANIMACOES, {
  // ---------------------------------------------------------------- cap01: percurso no campus
  'a-campus': {
    w: 680, h: 290,
    zonas: [{ x: 230, y: 40, w: 330, h: 125, r: { pt: 'Sala de equipamentos', en: 'Equipment room' }, cls: 'z1' }],
    nos: {
      nb: { ic: 'notebook', x: 50, y: 70, r: 'STA' },
      ap: { ic: 'ap', x: 150, y: 70, r: 'AP' },
      pc: { ic: 'pc', x: 50, y: 215, r: 'PC' },
      acc: { ic: 'switch', x: 150, y: 215, r: { pt: 'Switch de acesso', en: 'Access switch' } },
      core: { ic: 'core', x: 290, y: 110, r: { pt: 'Switch de núcleo', en: 'Core switch' } },
      fw: { ic: 'firewall', x: 400, y: 110, r: 'Firewall' },
      rt: { ic: 'roteador', x: 505, y: 110, r: { pt: 'Roteador', en: 'Router' } },
      net: { ic: 'nuvem', x: 615, y: 110, r: 'Internet', tam: 54 },
      srv: { ic: 'servidor', x: 615, y: 225, r: { pt: 'Servidor web', en: 'Web server' } }
    },
    links: [['nb', 'ap', { cls: 'sem-fio' }], ['ap', 'acc'], ['pc', 'acc'], ['acc', 'core'], ['core', 'fw'], ['fw', 'rt'], ['rt', 'net'], ['net', 'srv']],
    passos: [
      { pacotes: [parado('pc', [cEth, cIp, cDados])], foco: ['pc'] },
      { pacotes: [{ rota: ['pc', 'acc'], cab: [cEth, cIp, cDados] }], foco: ['acc'] },
      { pacotes: [{ rota: ['acc', 'core'], cab: [cEth, cIp, cDados] }], foco: ['core'] },
      { pacotes: [{ rota: ['core', 'fw'], cab: [cEth, cIp, cDados] }], marcas: [{ no: 'fw', t: 'ok', fim: true }], foco: ['fw'] },
      { pacotes: [{ rota: ['fw', 'rt', 'net'], cab: [cEth, cIp, cDados] }], foco: ['rt', 'net'] },
      { pacotes: [{ rota: ['net', 'srv'], cab: [cEth, cIp, cDados], dy: -18 }], marcas: [{ no: 'srv', t: 'ok', fim: true }], foco: ['srv'] }
    ]
  },

  // ---------------------------------------------------------------- cap02: encapsulamento
  'a-encapsulamento': {
    w: 680, h: 230,
    nos: {
      pc: { ic: 'pc', x: 75, y: 150, r: { pt: 'PC (origem)', en: 'PC (source)' } },
      sw: { ic: 'switch', x: 260, y: 150, r: 'Switch' },
      rt: { ic: 'roteador', x: 430, y: 150, r: { pt: 'Roteador', en: 'Router' } },
      srv: { ic: 'servidor', x: 605, y: 150, r: { pt: 'Servidor (destino)', en: 'Server (destination)' } }
    },
    links: [['pc', 'sw'], ['sw', 'rt'], ['rt', 'srv']],
    passos: [
      { pacotes: [parado('pc', [[{ pt: 'Dados HTTP', en: 'HTTP data' }, 'dados']], { dx: 0 })], marcas: [{ no: 'pc', t: 'nota', v: { pt: 'Aplicação', en: 'Application' }, dx: 0, dy: -72, cls: 'camada' }] },
      { pacotes: [parado('pc', [cTcp, cDados])], marcas: [{ no: 'pc', t: 'nota', v: { pt: 'Transporte: segmento', en: 'Transport: segment' }, dx: 0, dy: -72, cls: 'camada' }] },
      { pacotes: [parado('pc', [cIp, cTcp, cDados])], marcas: [{ no: 'pc', t: 'nota', v: { pt: 'Rede: pacote', en: 'Network: packet' }, dx: 0, dy: -72, cls: 'camada' }] },
      { pacotes: [parado('pc', [cEth, cIp, cTcp, cDados, ['FCS', 'eth']])], marcas: [{ no: 'pc', t: 'nota', v: { pt: 'Enlace: quadro', en: 'Data link: frame' }, dx: 0, dy: -72, cls: 'camada' }] },
      { pacotes: [{ rota: ['pc', 'sw'], cab: [cEth, cIp, cTcp, cDados, ['FCS', 'eth']] }], marcas: [{ no: 'sw', t: 'nota', v: { pt: 'lê até a camada 2', en: 'reads up to layer 2' }, dx: 0, dy: -72, cls: 'camada', fim: true }] },
      { pacotes: [{ rota: ['sw', 'rt'], cab: [cEth, cIp, cTcp, cDados, ['FCS', 'eth']] }], marcas: [{ no: 'rt', t: 'nota', v: { pt: 'lê até a camada 3', en: 'reads up to layer 3' }, dx: 0, dy: -72, cls: 'camada', fim: true }] },
      { pacotes: [{ rota: ['rt', 'srv'], cab: [[{ pt: 'ETH novo', en: 'new ETH' }, 'eth2'], cIp, cTcp, cDados, ['FCS', 'eth2']] }] },
      { pacotes: [parado('srv', [[{ pt: 'Dados HTTP', en: 'HTTP data' }, 'dados']])], marcas: [{ no: 'srv', t: 'nota', v: { pt: 'entregue à aplicação', en: 'delivered to the app' }, dx: 0, dy: -72, cls: 'camada' }] }
    ]
  },

  // ---------------------------------------------------------------- cap04: aprendizado de MAC
  'a-mac': {
    w: 680, h: 300,
    nos: {
      sw: { ic: 'switch', x: 340, y: 60, r: 'SW1', rdx: 46, rdy: -40 },
      a: { ic: 'pc', x: 110, y: 225, r: 'PC A', s: 'MAC A' },
      b: { ic: 'pc', x: 340, y: 225, r: 'PC B', s: 'MAC B' },
      c: { ic: 'pc', x: 570, y: 225, r: 'PC C', s: 'MAC C' }
    },
    links: [['sw', 'a', { r: 'GE0/0/1', rdx: -30 }], ['sw', 'b', { r: 'GE0/0/2', rdx: 34 }], ['sw', 'c', { r: 'GE0/0/3', rdx: 30 }]],
    passos: [
      { pacotes: [{ rota: ['a', 'sw'], cab: [['SMAC A', 'eth'], ['DMAC C', 'eth'], cDados] }], paineis: [tabMac([['MAC A', 'GE0/0/1']], [0])] },
      { pacotes: [{ rota: ['sw', 'b'], cab: [['DMAC C', 'eth'], cDados] }, { rota: ['sw', 'c'], cab: [['DMAC C', 'eth'], cDados] }],
        marcas: [{ no: 'b', t: 'x', fim: true }, { no: 'c', t: 'ok', fim: true }], paineis: [tabMac([['MAC A', 'GE0/0/1']])] },
      { pacotes: [{ rota: ['c', 'sw'], cab: [['SMAC C', 'eth'], ['DMAC A', 'eth'], cDados] }], paineis: [tabMac([['MAC A', 'GE0/0/1'], ['MAC C', 'GE0/0/3']], [1])] },
      { pacotes: [{ rota: ['sw', 'a'], cab: [['DMAC A', 'eth'], cDados] }], marcas: [{ no: 'a', t: 'ok', fim: true }], paineis: [tabMac([['MAC A', 'GE0/0/1'], ['MAC C', 'GE0/0/3']], [0])] },
      { pacotes: [{ rota: ['b', 'sw'], cab: [['DMAC FFFF-FFFF-FFFF', 'eth']], dur: 1000 },
                  { rota: ['sw', 'a'], cab: [['DMAC FFFF-FFFF-FFFF', 'eth']], atraso: 1000 }, { rota: ['sw', 'c'], cab: [['DMAC FFFF-FFFF-FFFF', 'eth']], atraso: 1000 }],
        paineis: [tabMac([['MAC A', 'GE0/0/1'], ['MAC C', 'GE0/0/3'], ['MAC B', 'GE0/0/2']], [2])] }
    ]
  },

  // ---------------------------------------------------------------- cap04: ARP
  'a-arp': {
    w: 680, h: 300,
    nos: {
      sw: { ic: 'switch', x: 340, y: 60, r: 'Switch', rdx: 50, rdy: -40 },
      h1: { ic: 'pc', x: 110, y: 225, r: 'Host 1', s: '10.1.1.1 · MAC 1' },
      h2: { ic: 'pc', x: 340, y: 225, r: 'Host 2', s: '10.1.1.2 · MAC 2' },
      h3: { ic: 'pc', x: 570, y: 225, r: 'Host 3', s: '10.1.1.3 · MAC 3' }
    },
    links: [['sw', 'h1'], ['sw', 'h2'], ['sw', 'h3']],
    passos: [
      { marcas: [{ no: 'h1', t: 'nota', v: { pt: 'MAC de 10.1.1.2?', en: 'MAC of 10.1.1.2?' }, dx: 0, dy: -46 }],
        paineis: [{ titulo: { pt: 'Cache ARP do Host 1', en: 'Host 1 ARP cache' }, cols: ['IP', 'MAC'], linhas: [] }] },
      { pacotes: [{ rota: ['h1', 'sw'], cab: [['ARP request', 'ctl'], ['DMAC FFFF-FFFF-FFFF', 'eth']], dur: 1100 },
                  { rota: ['sw', 'h2'], cab: [['ARP request', 'ctl']], atraso: 1100 }, { rota: ['sw', 'h3'], cab: [['ARP request', 'ctl']], atraso: 1100 }],
        marcas: [{ no: 'h3', t: 'x', fim: true }, { no: 'h2', t: 'ok', fim: true }],
        paineis: [{ titulo: { pt: 'Cache ARP do Host 1', en: 'Host 1 ARP cache' }, cols: ['IP', 'MAC'], linhas: [] }] },
      { pacotes: [{ rota: ['h2', 'sw', 'h1'], cab: [['ARP reply', 'ctl'], ['DMAC 1', 'eth']] }],
        paineis: [{ titulo: { pt: 'Cache ARP do Host 1', en: 'Host 1 ARP cache' }, cols: ['IP', 'MAC'], linhas: [['10.1.1.2', 'MAC 2']], novo: [0] }] },
      { pacotes: [{ rota: ['h1', 'sw', 'h2'], cab: [['DMAC 2', 'eth'], cIp, cDados] }], marcas: [{ no: 'h2', t: 'ok', fim: true }],
        paineis: [{ titulo: { pt: 'Cache ARP do Host 1', en: 'Host 1 ARP cache' }, cols: ['IP', 'MAC'], linhas: [['10.1.1.2', 'MAC 2']] }] }
    ]
  },

  // ---------------------------------------------------------------- cap05: access e trunk
  'a-vlan-trunk': {
    w: 680, h: 300,
    nos: {
      pc1: { ic: 'pc', x: 60, y: 75, r: 'PC1', s: 'VLAN 10' },
      pc2: { ic: 'pc', x: 60, y: 225, r: 'PC2', s: 'VLAN 20' },
      sw1: { ic: 'switch', x: 235, y: 150, r: 'SW1' },
      sw2: { ic: 'switch', x: 445, y: 150, r: 'SW2' },
      pc3: { ic: 'pc', x: 620, y: 75, r: 'PC3', s: 'VLAN 10' },
      pc4: { ic: 'pc', x: 620, y: 225, r: 'PC4', s: 'VLAN 20' }
    },
    links: [['pc1', 'sw1', { r: 'Access 10', rdy: -10 }], ['pc2', 'sw1', { r: 'Access 20', rdy: 18 }], ['sw1', 'sw2', { r: { pt: 'Trunk (permite 10, 20)', en: 'Trunk (allows 10, 20)' }, rdy: 28, cls: 'trunk' }],
            ['sw2', 'pc3', { r: 'Access 10', rdy: -10 }], ['sw2', 'pc4', { r: 'Access 20', rdy: 18 }]],
    passos: [
      { pacotes: [{ rota: ['pc1', 'sw1'], cab: [cEth, cDados] }] },
      { pacotes: [parado('sw1', [cEth, ['VLAN 10', 'tag'], cDados])] },
      { pacotes: [{ rota: ['sw1', 'sw2'], cab: [cEth, ['VLAN 10', 'tag'], cDados] }] },
      { pacotes: [{ rota: ['sw2', 'pc3'], cab: [cEth, cDados] }], marcas: [{ no: 'pc3', t: 'ok', fim: true }] },
      { pacotes: [{ rota: ['pc2', 'sw1'], cab: [cEth, cDados], dur: 900, some: true }, { rota: ['sw1', 'sw2'], cab: [cEth, ['VLAN 20', 'tag2'], cDados], atraso: 900, dur: 1100, some: true },
                  { rota: ['sw2', 'pc4'], cab: [cEth, cDados], atraso: 2000, dur: 900 }], marcas: [{ no: 'pc4', t: 'ok', fim: true }] },
      { pacotes: [{ rota: ['pc1', 'sw1'], cab: [['Broadcast', 'eth']], dur: 900, some: true }, { rota: ['sw1', 'sw2'], cab: [['Broadcast', 'eth'], ['VLAN 10', 'tag']], atraso: 900, dur: 1100, some: true },
                  { rota: ['sw2', 'pc3'], cab: [['Broadcast', 'eth']], atraso: 2000, dur: 900 }],
        marcas: [{ no: 'pc3', t: 'ok', fim: true }, { no: 'pc2', t: 'x', fim: true }, { no: 'pc4', t: 'x', fim: true }] }
    ]
  },

  // ---------------------------------------------------------------- cap05: hybrid (exemplo do material)
  'a-hybrid': {
    w: 680, h: 300,
    nos: {
      h1: { ic: 'pc', x: 60, y: 75, r: 'Host 1', s: 'VLAN 10' },
      h2: { ic: 'pc', x: 60, y: 225, r: 'Host 2', s: 'VLAN 20' },
      sw1: { ic: 'switch', x: 245, y: 150, r: 'SW1' },
      sw2: { ic: 'switch', x: 445, y: 150, r: 'SW2' },
      srv: { ic: 'servidor', x: 620, y: 150, r: { pt: 'Servidor', en: 'Server' }, s: 'VLAN 100' }
    },
    links: [['h1', 'sw1', { r: 'GE1/0/1', rdy: -10 }], ['h2', 'sw1', { r: 'GE1/0/2', rdy: 18 }], ['sw1', 'sw2', { r: 'GE1/0/3', rdy: 28, cls: 'trunk' }], ['sw2', 'srv', { r: 'GE1/0/1', rdy: 28 }]],
    passos: (() => {
      const cfg = novo => ({ titulo: { pt: 'Interfaces hybrid', en: 'Hybrid interfaces' }, cols: ['Interface', 'PVID', 'Untagged', 'Tagged'],
        linhas: [['SW1 GE1/0/1', '10', '10, 100', '–'], ['SW1 GE1/0/2', '20', '20, 100', '–'], ['SW1 GE1/0/3', '1', '–', '10, 20, 100'],
                 ['SW2 GE1/0/3', '1', '–', '10, 20, 100'], ['SW2 GE1/0/1', '100', '10, 20, 100', '–']], novo });
      return [
        { pacotes: [{ rota: ['h1', 'sw1'], cab: [cEth, cDados], dur: 900, some: true }, { rota: ['sw1', 'sw2'], cab: [cEth, ['VLAN 10', 'tag'], cDados], atraso: 900, dur: 1100, some: true },
                    { rota: ['sw2', 'srv'], cab: [cEth, cDados], atraso: 2000, dur: 900 }], marcas: [{ no: 'srv', t: 'ok', fim: true }], paineis: [cfg([0, 2, 3, 4])] },
        { pacotes: [{ rota: ['srv', 'sw2'], cab: [cEth, cDados], dur: 900, some: true }, { rota: ['sw2', 'sw1'], cab: [cEth, ['VLAN 100', 'tag3'], cDados], atraso: 900, dur: 1100, some: true },
                    { rota: ['sw1', 'h1'], cab: [cEth, cDados], atraso: 2000, dur: 900 }], marcas: [{ no: 'h1', t: 'ok', fim: true }], paineis: [cfg([4, 3, 2, 0])] },
        { pacotes: [{ rota: ['h2', 'sw1'], cab: [cEth, cDados], dur: 900, some: true }, { rota: ['sw1', 'sw2'], cab: [cEth, ['VLAN 20', 'tag2'], cDados], atraso: 900, dur: 1100, some: true },
                    { rota: ['sw2', 'srv'], cab: [cEth, cDados], atraso: 2000, dur: 900 }], marcas: [{ no: 'srv', t: 'ok', fim: true }], paineis: [cfg([1, 2, 3, 4])] },
        { pacotes: [{ rota: ['h1', 'sw1'], cab: [cEth, ['VLAN 10', 'tag'], cDados], dur: 1100 }, { rota: ['sw1', { x: 170, y: 186 }], cab: [['VLAN 10', 'tag']], atraso: 1100, dur: 700, some: true }],
          marcas: [{ no: 'sw1', t: 'x', dx: -60, dy: 40, fim: true }, { no: 'h2', t: 'nota', v: { pt: 'não recebe', en: 'not received' }, dx: 0, dy: -44, fim: true }], paineis: [cfg([0, 1])] }
      ];
    })()
  },

  // ---------------------------------------------------------------- cap06: loop e STP
  'a-stp': {
    w: 680, h: 300,
    nos: {
      sw1: { ic: 'switch', x: 360, y: 60, r: 'SW1', rdx: 50, rdy: -40 },
      sw2: { ic: 'switch', x: 220, y: 215, r: 'SW2' },
      sw3: { ic: 'switch', x: 500, y: 215, r: 'SW3' },
      pc: { ic: 'pc', x: 70, y: 215, r: 'PC' }
    },
    links: [['pc', 'sw2'], ['sw1', 'sw2'], ['sw1', 'sw3'], ['sw2', 'sw3']],
    passos: (() => {
      const bc = [['Broadcast', 'alerta']];
      const volta = (atraso, rota) => ({ rota, cab: bc, atraso, dur: 1400, some: true });
      return [
        { pacotes: [{ rota: ['pc', 'sw2'], cab: bc, dur: 900, some: true }, { rota: ['sw2', 'sw1'], cab: bc, atraso: 900, dur: 1000 }, { rota: ['sw2', 'sw3'], cab: bc, atraso: 900, dur: 1000 }] },
        { pacotes: [volta(0, ['sw1', 'sw3', 'sw2', 'sw1']), volta(0, ['sw3', 'sw1', 'sw2', 'sw3']), volta(500, ['sw2', 'sw1', 'sw3', 'sw2']), volta(500, ['sw2', 'sw3', 'sw1', 'sw2']),
                    volta(1000, ['sw1', 'sw2', 'sw3', 'sw1']), volta(1000, ['sw3', 'sw2', 'sw1', 'sw3'])],
          links: { 'sw1-sw2': 'alerta', 'sw1-sw3': 'alerta', 'sw2-sw3': 'alerta' },
          marcas: [{ no: 'sw2', t: 'nota', v: 'MAC flapping', dx: 0, dy: 62, cls: 'alerta' }, { no: 'sw1', t: 'nota', v: { pt: 'tempestade de broadcast', en: 'broadcast storm' }, dx: -110, dy: 0, cls: 'alerta' }] },
        { links: { 'sw2-sw3': 'bloq' },
          marcas: [{ no: 'sw1', t: 'nota', v: { pt: 'ponte raiz', en: 'root bridge' }, dx: -95, dy: 0 }, { no: 'sw3', t: 'x', dx: -45, dy: -10 },
                   { no: 'sw3', t: 'nota', v: { pt: 'porta bloqueada', en: 'blocked port' }, dx: -70, dy: 36 }] },
        { pacotes: [{ rota: ['pc', 'sw2'], cab: bc, dur: 900, some: true }, { rota: ['sw2', 'sw1'], cab: bc, atraso: 900, dur: 1000, some: true },
                    { rota: ['sw1', 'sw3'], cab: bc, atraso: 1900, dur: 1000 }, { rota: ['sw2', { x: 440, y: 215 }], cab: bc, atraso: 900, dur: 1100, some: true }],
          links: { 'sw2-sw3': 'bloq' }, marcas: [{ no: 'sw3', t: 'x', dx: -45, dy: -10 }, { no: 'sw3', t: 'ok', fim: true }] },
        { pacotes: [{ rota: ['pc', 'sw2', 'sw3'], cab: [cEth, cDados] }], links: { 'sw1-sw3': 'falha', 'sw2-sw3': 'ativo' },
          marcas: [{ no: 'sw3', t: 'nota', v: { pt: 'porta reativada', en: 'port reactivated' }, dx: -70, dy: 36 }, { no: 'sw3', t: 'ok', fim: true }] }
      ];
    })()
  },

  // ---------------------------------------------------------------- cap07: Eth-Trunk
  'a-ethtrunk': {
    w: 680, h: 290,
    zonas: [{ x: 250, y: 100, w: 180, h: 90, r: 'Eth-Trunk 1', cls: 'z2' }],
    nos: {
      pa: { ic: 'pc', x: 55, y: 55, r: 'PC1' }, pb: { ic: 'pc', x: 55, y: 150, r: 'PC2' }, pc: { ic: 'pc', x: 55, y: 245, r: 'PC3', rdy: -4 },
      sw1: { ic: 'switch', x: 200, y: 150, r: 'SW1' }, sw2: { ic: 'switch', x: 480, y: 150, r: 'SW2' },
      srv: { ic: 'servidor', x: 625, y: 150, r: { pt: 'Servidor', en: 'Server' } }
    },
    links: [['pa', 'sw1'], ['pb', 'sw1'], ['pc', 'sw1'], ['sw1', 'sw2', { off: -16 }], ['sw1', 'sw2'], ['sw1', 'sw2', { off: 16 }], ['sw2', 'srv']],
    passos: (() => {
      const fl = (de, n, off, atraso) => [{ rota: [de, 'sw1'], cab: [[`F${n}`, 'f' + n]], atraso, dur: 800, some: true },
                                          { rota: ['sw1', 'sw2'], off, cab: [[`F${n}`, 'f' + n]], atraso: atraso + 800, dur: 1000, some: true, dy: 0 },
                                          { rota: ['sw2', 'srv'], cab: [[`F${n}`, 'f' + n]], atraso: atraso + 1800, dur: 700, some: true }];
      return [
        { links: { 'sw1-sw2#-16': 'ativo', 'sw1-sw2': 'ativo', 'sw1-sw2#16': 'ativo' } },
        { pacotes: [...fl('pa', 1, -16, 0), ...fl('pb', 2, 0, 200), ...fl('pc', 3, 16, 400), ...fl('pa', 1, -16, 1400), ...fl('pc', 3, 16, 1600)],
          links: { 'sw1-sw2#-16': 'ativo', 'sw1-sw2': 'ativo', 'sw1-sw2#16': 'ativo' } },
        { pacotes: [...fl('pa', 1, -16, 0), ...fl('pb', 2, 0, 200), ...fl('pc', 3, 0, 400), ...fl('pc', 3, 0, 1600)],
          links: { 'sw1-sw2#-16': 'ativo', 'sw1-sw2': 'ativo', 'sw1-sw2#16': 'falha' },
          marcas: [{ no: 'sw2', t: 'x', dx: -140, dy: 16 }] }
      ];
    })()
  },

  // ---------------------------------------------------------------- cap08: DHCP
  'a-dhcp': {
    w: 680, h: 290,
    nos: {
      cli: { ic: 'pc', x: 80, y: 120, r: { pt: 'Cliente DHCP', en: 'DHCP client' } },
      sw: { ic: 'switch', x: 330, y: 120, r: 'Switch' },
      srv: { ic: 'roteador', x: 590, y: 120, r: { pt: 'Servidor DHCP', en: 'DHCP server' }, s: '192.168.1.254' },
      pc2: { ic: 'pc', x: 330, y: 240, r: 'PC2', rdx: 44, rdy: -38 }
    },
    links: [['cli', 'sw'], ['sw', 'srv'], ['sw', 'pc2']],
    passos: (() => {
      const bcast = (msg) => [{ rota: ['cli', 'sw'], cab: [[msg, 'ctl'], ['→ 255.255.255.255', 'ip']], dur: 1100, some: true },
                              { rota: ['sw', 'srv'], cab: [[msg, 'ctl']], atraso: 1100, dur: 1000 }, { rota: ['sw', 'pc2'], cab: [[msg, 'ctl']], atraso: 1100, dur: 800, some: true }];
      return [
        { pacotes: bcast('DISCOVER'), marcas: [{ no: 'cli', t: 'nota', v: { pt: 'sem IP: origem 0.0.0.0', en: 'no IP: source 0.0.0.0' }, dx: 0, dy: -46 }] },
        { pacotes: [{ rota: ['srv', 'sw', 'cli'], cab: [['OFFER', 'ctl'], ['192.168.1.1', 'ip']] }] },
        { pacotes: bcast('REQUEST') },
        { pacotes: [{ rota: ['srv', 'sw', 'cli'], cab: [['ACK', 'ctl'], ['192.168.1.1', 'ip']] }], marcas: [{ no: 'cli', t: 'nota', v: { pt: 'usa 192.168.1.1', en: 'uses 192.168.1.1' }, dx: 0, dy: -46, cls: 'ok', fim: true }] },
        { pacotes: [{ rota: ['cli', 'sw', 'srv'], cab: [['REQUEST', 'ctl'], ['unicast', 'ip']], dur: 1600 }, { rota: ['srv', 'sw', 'cli'], cab: [['ACK', 'ctl']], atraso: 1700, dur: 1600 }],
          marcas: [{ no: 'cli', t: 'nota', v: { pt: '50% do lease', en: '50% of the lease' }, dx: 0, dy: -46 }] }
      ];
    })()
  },

  // ---------------------------------------------------------------- cap09: encaminhamento salto a salto
  'a-roteamento': {
    w: 680, h: 230,
    nos: {
      pc1: { ic: 'pc', x: 60, y: 120, r: 'PC1', s: '192.168.1.2' },
      r1: { ic: 'roteador', x: 250, y: 120, r: 'R1' },
      r2: { ic: 'roteador', x: 440, y: 120, r: 'R2' },
      pc2: { ic: 'pc', x: 625, y: 120, r: 'PC2', s: '192.168.2.2' }
    },
    links: [['pc1', 'r1', { r: '192.168.1.0/24', rdy: 30 }], ['r1', 'r2', { r: '10.0.12.0/24', rdy: 30 }], ['r2', 'pc2', { r: '192.168.2.0/24', rdy: 30 }]],
    passos: (() => {
      const cab = (smac, dmac, novo) => ({ titulo: { pt: 'Cabeçalhos neste trecho', en: 'Headers on this hop' }, cols: [{ pt: 'Campo', en: 'Field' }, { pt: 'Valor', en: 'Value' }],
        linhas: [[{ pt: 'MAC de origem', en: 'Source MAC' }, smac], [{ pt: 'MAC de destino', en: 'Destination MAC' }, dmac], [{ pt: 'IP de origem', en: 'Source IP' }, '192.168.1.2'], [{ pt: 'IP de destino', en: 'Destination IP' }, '192.168.2.2']], novo });
      const pk = [cEth, cIp, cDados];
      return [
        { pacotes: [{ rota: ['pc1', 'r1'], cab: pk }], paineis: [cab('MAC-PC1', 'MAC-R1 (GE0/0/0)')] },
        { pacotes: [parado('r1', [cIp, cDados])], marcas: [{ no: 'r1', t: 'nota', v: { pt: '192.168.2.0/24 → 10.0.12.2', en: '192.168.2.0/24 → 10.0.12.2' }, dx: 0, dy: 62 }],
          paineis: [{ titulo: { pt: 'Tabela de rotas do R1 (resumo)', en: 'R1 routing table (summary)' }, cols: [{ pt: 'Destino', en: 'Destination' }, { pt: 'Próximo salto', en: 'Next hop' }],
                      linhas: [['192.168.1.0/24', { pt: 'direta (GE0/0/0)', en: 'direct (GE0/0/0)' }], ['10.0.12.0/24', { pt: 'direta (GE0/0/1)', en: 'direct (GE0/0/1)' }], ['192.168.2.0/24', '10.0.12.2']], novo: [2] }] },
        { pacotes: [{ rota: ['r1', 'r2'], cab: [['ETH', 'eth2'], cIp, cDados] }], paineis: [cab('MAC-R1 (GE0/0/1)', 'MAC-R2 (GE0/0/0)', [0, 1])] },
        { pacotes: [{ rota: ['r2', 'pc2'], cab: [['ETH', 'eth3'], cIp, cDados] }], marcas: [{ no: 'pc2', t: 'ok', fim: true }], paineis: [cab('MAC-R2 (GE0/0/1)', 'MAC-PC2', [0, 1])] }
      ];
    })()
  },

  // ---------------------------------------------------------------- cap10: adjacência OSPF
  'a-ospf': {
    w: 680, h: 230,
    nos: {
      r1: { ic: 'roteador', x: 140, y: 140, r: 'R1', s: 'Router ID 1.1.1.1' },
      r2: { ic: 'roteador', x: 540, y: 140, r: 'R2', s: 'Router ID 2.2.2.2' }
    },
    links: [['r1', 'r2']],
    passos: (() => {
      const est = (a, b, fimA, fimB) => [{ no: 'r1', t: 'nota', v: a, dx: 0, dy: -74, cls: 'estado', fim: !!fimA }, { no: 'r2', t: 'nota', v: b, dx: 0, dy: -74, cls: 'estado', fim: !!fimB }];
      const viz = v => [{ pt: `Vizinhos: ${v}`, en: `Neighbors: ${v}` }, 'dados'];
      return [
        { pacotes: [{ rota: ['r1', 'r2'], cab: [['Hello', 'ctl'], viz('–')] }], marcas: est('Down', 'Init', false, true) },
        { pacotes: [{ rota: ['r2', 'r1'], cab: [['Hello', 'ctl'], viz('1.1.1.1')], dur: 1500 }, { rota: ['r1', 'r2'], cab: [['Hello', 'ctl'], viz('2.2.2.2')], atraso: 1600, dur: 1500 }],
          marcas: est('2-Way', '2-Way', true, true) },
        { pacotes: [{ rota: ['r1', 'r2'], cab: [[{ pt: 'DD vazio', en: 'empty DD' }, 'ctl']], dy: -18 }, { rota: ['r2', 'r1'], cab: [[{ pt: 'DD vazio', en: 'empty DD' }, 'ctl']], dy: 18 }],
          marcas: [...est('ExStart', 'ExStart'), { no: 'r2', t: 'nota', v: { pt: 'mestre (maior RID)', en: 'master (higher RID)' }, dx: 0, dy: 62, fim: true }] },
        { pacotes: [{ rota: ['r1', 'r2'], cab: [['DD', 'ctl'], [{ pt: 'resumo do LSDB', en: 'LSDB summary' }, 'dados']], dy: -18 }, { rota: ['r2', 'r1'], cab: [['DD', 'ctl'], [{ pt: 'resumo do LSDB', en: 'LSDB summary' }, 'dados']], dy: 18 }],
          marcas: est('Exchange', 'Exchange') },
        { pacotes: [{ rota: ['r1', 'r2'], cab: [['LSR', 'ctl']], dur: 1200 }, { rota: ['r2', 'r1'], cab: [['LSU', 'ctl'], ['LSAs', 'dados']], atraso: 1300, dur: 1200 }, { rota: ['r1', 'r2'], cab: [['LSAck', 'ctl']], atraso: 2600, dur: 1200 }],
          marcas: est('Loading', 'Loading') },
        { links: { 'r1-r2': 'ativo' }, marcas: [...est('Full', 'Full'), { no: 'r1', t: 'ok', dx: 34, dy: -74 }, { no: 'r2', t: 'ok', dx: 34, dy: -74 }] }
      ];
    })()
  },

  // ---------------------------------------------------------------- cap14: conexão TCP
  'a-tcp': {
    w: 680, h: 210,
    nos: {
      pc1: { ic: 'pc', x: 80, y: 120, r: 'PC1', s: { pt: 'cliente', en: 'client' } },
      pc2: { ic: 'servidor', x: 600, y: 120, r: 'PC2', s: { pt: 'servidor', en: 'server' } }
    },
    links: [['pc1', 'pc2']],
    passos: [
      { pacotes: [{ rota: ['pc1', 'pc2'], cab: [['SYN', 'ctl'], ['Seq=a', 'l4']] }] },
      { pacotes: [{ rota: ['pc2', 'pc1'], cab: [['SYN+ACK', 'ctl'], ['Seq=b', 'l4'], ['Ack=a+1', 'l4']] }] },
      { pacotes: [{ rota: ['pc1', 'pc2'], cab: [['ACK', 'ctl'], ['Seq=a+1', 'l4'], ['Ack=b+1', 'l4']] }],
        links: { 'pc1-pc2': 'ativo' }, marcas: [{ no: 'pc1', t: 'ok', fim: true }, { no: 'pc2', t: 'ok', dx: -32, fim: true }] },
      { pacotes: [{ rota: ['pc1', 'pc2'], cab: [['Seq=a+1', 'l4'], [{ pt: '12 bytes de dados', en: '12 bytes of data' }, 'dados']], dur: 1600 },
                  { rota: ['pc2', 'pc1'], cab: [['ACK', 'ctl'], ['Ack=a+13', 'l4']], atraso: 1700, dur: 1600 }], links: { 'pc1-pc2': 'ativo' } },
      { pacotes: [{ rota: ['pc1', 'pc2'], cab: [['FIN', 'ctl']], dur: 1500 }, { rota: ['pc2', 'pc1'], cab: [['ACK', 'ctl']], atraso: 1600, dur: 1500 }], links: { 'pc1-pc2': 'ativo' } },
      { pacotes: [{ rota: ['pc2', 'pc1'], cab: [['FIN', 'ctl']], dur: 1500 }, { rota: ['pc1', 'pc2'], cab: [['ACK', 'ctl']], atraso: 1600, dur: 1500 }],
        marcas: [{ no: 'pc1', t: 'nota', v: { pt: 'conexão encerrada', en: 'connection closed' }, dx: 260, dy: 0, fim: true }] }
    ]
  },

  // ---------------------------------------------------------------- cap15: NAPT (exemplo do material)
  'a-nat': {
    w: 680, h: 290,
    zonas: [{ x: 10, y: 20, w: 345, h: 260, r: { pt: 'Rede privada', en: 'Private network' }, cls: 'z1' }, { x: 365, y: 20, w: 305, h: 260, r: 'Internet', cls: 'z3' }],
    nos: {
      pc1: { ic: 'pc', x: 75, y: 85, r: 'PC1', s: '192.168.1.1' },
      pc2: { ic: 'pc', x: 75, y: 215, r: 'PC2', s: '192.168.1.2' },
      nat: { ic: 'roteador', x: 285, y: 150, r: 'NAT', s: { pt: 'pool 122.1.2.2–4', en: 'pool 122.1.2.2–4' } },
      net: { ic: 'nuvem', x: 455, y: 150, tam: 54 },
      web: { ic: 'servidor', x: 610, y: 150, r: { pt: 'Servidor web', en: 'Web server' }, s: '200.1.2.3' }
    },
    links: [['pc1', 'nat'], ['pc2', 'nat'], ['nat', 'net'], ['net', 'web']],
    passos: (() => {
      const pac = (o, d, novo) => ({ titulo: { pt: 'Pacote neste trecho', en: 'Packet on this hop' }, cols: [{ pt: 'Campo', en: 'Field' }, { pt: 'Valor', en: 'Value' }],
        linhas: [[{ pt: 'Origem', en: 'Source' }, o], [{ pt: 'Destino', en: 'Destination' }, d]], novo });
      const sessao = novo => ({ titulo: { pt: 'Tabela de sessões', en: 'Session table' }, cols: [{ pt: 'Protocolo', en: 'Protocol' }, { pt: 'Origem [pós-NAT]', en: 'Source [post-NAT]' }, { pt: 'Destino', en: 'Destination' }],
        linhas: [['TCP', '192.168.1.1:1025 [122.1.2.3:2048]', '200.1.2.3:80']], novo });
      const pk = [cIp, cTcp, cDados];
      return [
        { pacotes: [{ rota: ['pc1', 'nat'], cab: pk }], paineis: [pac('192.168.1.1:1025', '200.1.2.3:80')] },
        { pacotes: [parado('nat', pk)], marcas: [{ no: 'nat', t: 'nota', v: { pt: 'política: NAT de origem', en: 'policy: source NAT' }, dx: 0, dy: 70 }],
          paineis: [{ titulo: { pt: 'Pool de NAT', en: 'NAT address pool' }, cols: ['IP', { pt: 'Estado', en: 'State' }],
                      linhas: [['122.1.2.2', { pt: 'em uso', en: 'in use' }], ['122.1.2.3', { pt: 'escolhido (em uso)', en: 'selected (in use)' }], ['122.1.2.4', { pt: 'livre', en: 'free' }]], novo: [1] }, sessao([0])] },
        { pacotes: [{ rota: ['nat', 'net', 'web'], cab: pk }], paineis: [pac('122.1.2.3:2048', '200.1.2.3:80', [0]), sessao()] },
        { pacotes: [{ rota: ['web', 'net', 'nat'], cab: pk }], paineis: [pac('200.1.2.3:80', '122.1.2.3:2048'), sessao([0])] },
        { pacotes: [{ rota: ['nat', 'pc1'], cab: pk }], marcas: [{ no: 'pc1', t: 'ok', fim: true }], paineis: [pac('200.1.2.3:80', '192.168.1.1:1025', [1]), sessao()] }
      ];
    })()
  },

  // ---------------------------------------------------------------- cap19: encaminhamento direto x túnel
  'a-capwap': {
    w: 680, h: 280,
    nos: {
      sta: { ic: 'notebook', x: 55, y: 205, r: 'STA' },
      ap: { ic: 'ap', x: 185, y: 205, r: 'AP' },
      sw: { ic: 'switch', x: 360, y: 205, r: 'Switch' },
      wac: { ic: 'wac', x: 360, y: 65, r: 'WAC', rdx: 50, rdy: -40 },
      net: { ic: 'nuvem', x: 590, y: 205, r: { pt: 'Rede superior', en: 'Upper network' }, tam: 54 }
    },
    links: [['sta', 'ap', { cls: 'sem-fio' }], ['ap', 'sw'], ['sw', 'wac'], ['sw', 'net']],
    passos: [
      { pacotes: [{ rota: ['ap', 'sw', 'wac'], cab: [['CAPWAP', 'ctl'], [{ pt: 'controle', en: 'control' }, 'dados']], dy: -18 },
                  { rota: ['wac', 'sw', 'ap'], cab: [['CAPWAP', 'ctl'], [{ pt: 'config.', en: 'config' }, 'dados']], dy: 18, atraso: 400 }],
        links: { 'ap-sw': 'tunel', 'sw-wac': 'tunel' } },
      { pacotes: [{ rota: ['sta', 'ap', 'sw', 'net'], cab: [cEth, cIp, cDados] }], marcas: [{ no: 'wac', t: 'nota', v: { pt: 'dados não passam aqui', en: 'data does not pass here' }, dx: 160, dy: 22 }] },
      { pacotes: [{ rota: ['sta', 'ap'], cab: [cIp, cDados], dur: 800, some: true },
                  { rota: ['ap', 'sw', 'wac'], cab: [['CAPWAP', 'ctl'], cIp, cDados], atraso: 800, dur: 1600, some: true },
                  { rota: ['wac', 'sw', 'net'], cab: [cIp, cDados], atraso: 2400, dur: 1600 }],
        links: { 'ap-sw': 'tunel', 'sw-wac': 'tunel' } }
    ]
  }
});
/* @fim:cenas */

