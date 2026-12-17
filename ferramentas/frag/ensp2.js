//@pt:guias
      {
        id: "lab06",
        titulo: "Lab 6 — Rotas estáticas",
        nivel: "Intermediário",
        cap: "cap09",
        objetivo: "Configurar IPv4 e loopbacks, entender as rotas diretas, configurar rotas estáticas, rota flutuante (backup) e rota padrão.",
        topologia: [
          {
            tipo: "texto",
            html: "R1 (ENSP-AR), S1 e S2 (ENSP-LSW) em triângulo; cada um é gateway da sua rede, simulada pela LoopBack0."
          },
          {
            tipo: "tabela",
            cabecalho: ["Ligação", "Rede / uso"],
            linhas: [
              ["R1 GE0/0/1 — S1 GE1/0/1", "10.0.12.0/24 (R1 .2, S1 .1)"],
              ["R1 GE0/0/2 — S2 GE1/0/1", "10.0.23.0/24 (R1 .2, S2 .3)"],
              ["S1 GE1/0/2 — S2 GE1/0/2", "10.0.13.0/24 (S1 .1, S2 .3)"],
              ["LoopBack0", "R1 10.0.2.2/32 · S1 10.0.1.1/32 · S2 10.0.3.3/32"]
            ]
          },
          {
            tipo: "alerta",
            html: "A tabela de IPs físicos do Lab Guide saiu desalinhada (por exemplo, “S1 GE0/0/2 10.0.23.2/24”). Siga os comandos, que estão consistentes com a configuração de referência: a topologia acima foi montada a partir deles."
          }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Nomes e interfaces L3",
            blocos: [
              { tipo: "texto", html: "Configure os nomes R1, S1 e S2." },
              {
                tipo: "codigo",
                titulo: "S1 e S2: interfaces em L3",
                codigo: `[S1] interface GE 1/0/1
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
[S2-GE1/0/2] quit`
              }
            ]
          },
          {
            id: "p2",
            titulo: "Estado inicial",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1",
                codigo: `[R1] display ip interface brief
[R1] display ip routing-table`
              }
            ]
          },
          {
            id: "p3",
            titulo: "IPs físicos e rotas diretas",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Endereços físicos",
                codigo: `[R1] interface GE0/0/1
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
[S2-GE1/0/2] quit`
              },
              {
                tipo: "codigo",
                titulo: "Teste",
                codigo: `[R1] ping 10.0.12.1
[R1] ping 10.0.23.3
[R1] display ip routing-table`
              },
              {
                tipo: "texto",
                html: "Cada interface gera 3 rotas diretas: a da rede, uma rota de host (/32) para o próprio IP e uma para o broadcast da rede."
              }
            ]
          },
          {
            id: "p4",
            titulo: "Loopbacks",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Loopbacks",
                codigo: `[R1] interface LoopBack0
[R1-LoopBack0] ip address 10.0.2.2 32
[R1-LoopBack0] quit
[S1] interface LoopBack0
[S1-LoopBack0] ip address 10.0.1.1 32
[S1-LoopBack0] quit
[S2] interface LoopBack0
[S2-LoopBack0] ip address 10.0.3.3 32
[S2-LoopBack0] quit`
              },
              {
                tipo: "codigo",
                titulo: "Teste (falha: ainda sem rota)",
                codigo: `[R1] ping -a 10.0.2.2 10.0.1.1`
              },
              {
                tipo: "texto",
                html: "A loopback serve como endereço de gerência, router ID e aumenta a confiabilidade; aqui ela simula clientes."
              }
            ]
          },
          {
            id: "p5",
            titulo: "Rotas estáticas",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Rotas",
                codigo: `[R1] ip route-static 10.0.1.1 32 10.0.12.1
[R1] ip route-static 10.0.3.3 32 10.0.23.3
[S1] ip route-static 10.0.2.2 32 10.0.12.2
[S1] ip route-static 10.0.3.3 32 10.0.13.3
[S2] ip route-static 10.0.1.1 32 10.0.13.1
[S2] ip route-static 10.0.2.2 32 10.0.23.2
[R1] ping -a 10.0.2.2 10.0.1.1`
              },
              { tipo: "texto", html: "O ping só funciona depois que S1 também tem a rota de volta para 10.0.2.2." }
            ]
          },
          {
            id: "p6",
            titulo: "Rota de backup via S2",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Rota flutuante",
                codigo: `[R1] ip route-static 10.0.1.1 32 10.0.23.3 preference 100
[S1] ip route-static 10.0.2.2 32 10.0.13.3 preference 100
[R1] display ip routing-table
[R1] interface GE0/0/1
[R1-GE0/0/1] shutdown
[R1-GE0/0/1] quit
[R1] display ip routing-table
[R1] tracert -a 10.0.2.2 10.0.1.1`
              }
            ]
          },
          {
            id: "p7",
            titulo: "Rota padrão",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Trocar pelas rotas padrão",
                codigo: `[R1] interface GE0/0/1
[R1-GE0/0/1] undo shutdown
[R1-GE0/0/1] quit
[R1] undo ip route-static 10.0.1.1 255.255.255.255 10.0.12.1
[R1] undo ip route-static 10.0.1.1 255.255.255.255 10.0.23.3
[R1] ip route-static 0.0.0.0 0 10.0.12.1
[R1] ping -a 10.0.2.2 10.0.1.1`
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Saída esperada com GE0/0/1 desligada",
            codigo: `[R1] tracert -a 10.0.2.2 10.0.1.1
 1 10.0.23.3 ...
 2 10.0.1.1 ...`
          },
          {
            tipo: "texto",
            html: "Quiz do lab: uma rota estática só entra na tabela se o próximo salto for alcançável e se ela for o melhor caminho para o destino."
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Ping de loopback sem <code>-a</code>: a origem vira o IP da interface física, que o destino pode não saber alcançar.",
              "Falta a rota de volta: toda rota estática precisa da rota inversa no outro lado.",
              "A rota de backup não aparece na tabela enquanto a principal (preferência 60) estiver ativa: é o esperado."
            ]
          }
        ]
      },
      {
        id: "lab07",
        titulo: "Lab 7 — Autoconfiguração de endereços IP (DHCP)",
        nivel: "Intermediário",
        cap: "cap08",
        objetivo: "Configurar um pool global de DHCP, alocar IP fixo por MAC, configurar clientes DHCP e um DHCP relay.",
        topologia: [
          {
            tipo: "tabela",
            cabecalho: ["Ligação", "Papel"],
            linhas: [
              ["S1 GE1/0/1 — R1 GE0/0/1", "S1 = cliente DHCP; R1 GE0/0/1 = relay (192.168.1.254/24)"],
              ["R1 GE0/0/2 — S2 GE1/0/1", "R1 GE0/0/2 = cliente DHCP; S2 = servidor (10.0.12.254/24)"]
            ]
          },
          { tipo: "texto", html: "R1 é ENSP-AR; S1 e S2 são ENSP-LSW. Ligações deduzidas dos comandos." }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Preparação",
            blocos: [
              {
                tipo: "codigo",
                titulo: "MEth e IP do servidor",
                codigo: `[R1] interface MEth0/0/0
[R1-MEth0/0/0] undo ip address
[R1-MEth0/0/0] quit
[S2] interface GE 1/0/1
[S2-GE1/0/1] undo portswitch
[S2-GE1/0/1] ip address 10.0.12.254 24
[S2-GE1/0/1] quit`
              },
              {
                tipo: "texto",
                html: "A configuração padrão da interface de gerência MEth conflita com este lab, por isso é removida."
              }
            ]
          },
          {
            id: "p2",
            titulo: "Ativar DHCP",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Todos",
                codigo: `[S2] dhcp enable
[S1] dhcp enable
[R1] dhcp enable`
              }
            ]
          },
          {
            id: "p3",
            titulo: "Pools de endereços",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Pool para R1",
                codigo: `[S2] ip pool for_r1
[S2-ip-pool-for_r1] network 10.0.12.0 mask 24
[S2-ip-pool-for_r1] dns-list 10.0.12.254
[S2-ip-pool-for_r1] gateway-list 10.0.12.254
[S2-ip-pool-for_r1] lease day 2 hour 2
[S2-ip-pool-for_r1] quit`
              },
              {
                tipo: "codigo",
                titulo: "MAC de S1 e pool com IP fixo",
                codigo: `[S1] interface GE 1/0/1
[S1-GE1/0/1] undo portswitch
[S1-GE1/0/1] quit
[S1] display interface GE 1/0/1
[S2] ip pool for_s1
[S2-ip-pool-for_s1] network 192.168.1.0 mask 24
[S2-ip-pool-for_s1] gateway-list 192.168.1.254
[S2-ip-pool-for_s1] static-bind ip-address 192.168.1.253 mac-address fa28-5ddf-0022
[S2-ip-pool-for_s1] quit`
              },
              {
                tipo: "alerta",
                html: "Troque <code>fa28-5ddf-0022</code> pelo MAC de GE1/0/1 de S1 no seu ambiente (veja em <code>display interface</code>)."
              }
            ]
          },
          {
            id: "p4",
            titulo: "Servidor na interface",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S2",
                codigo: `[S2] interface GE 1/0/1
[S2-GE1/0/1] dhcp select global
[S2-GE1/0/1] quit`
              }
            ]
          },
          {
            id: "p5",
            titulo: "Clientes DHCP",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1 e S1",
                codigo: `[R1] interface GE 0/0/2
[R1-GE0/0/2] ip address dhcp-alloc
[R1-GE0/0/2] quit
[S1] interface GE 1/0/1
[S1-GE1/0/1] ip address dhcp-alloc
[S1-GE1/0/1] quit`
              },
              {
                tipo: "codigo",
                titulo: "Conferir",
                codigo: `[R1] display ip interface GE 0/0/2
[R1] display dhcp client interface GE 0/0/2
[R1] display ip routing-table
[S2] display ip pool name for_r1 used`
              },
              {
                tipo: "texto",
                html: "R1 recebe IP e uma rota padrão (pelo gateway-list). S1 ainda não recebe: está em outra rede, sem relay."
              }
            ]
          },
          {
            id: "p6",
            titulo: "DHCP relay",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1 relay e rota no servidor",
                codigo: `[R1] interface GE 0/0/1
[R1-GE0/0/1] ip address 192.168.1.254 24
[R1-GE0/0/1] dhcp select relay
[R1-GE0/0/1] dhcp relay server-ip 10.0.12.254
[R1-GE0/0/1] quit
[S2] ip route-static 192.168.1.0 24 10.0.12.105`
              },
              {
                tipo: "alerta",
                html: "O próximo salto é o IP que GE0/0/2 de R1 recebeu por DHCP: use o seu. O próprio Lab Guide mostra 10.0.12.105 no passo e 10.0.12.226 na configuração de referência."
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Saídas esperadas",
            codigo: `[R1] display dhcp client interface GE 0/0/2
Current machine state : Bound
[S1] display ip interface GE 1/0/1     //192.168.1.253
[S1] ping 10.0.12.254`
          },
          {
            tipo: "lista",
            itens: [
              "Quiz do lab: pool de interface só entrega IPs da rede da própria interface; pool global entrega da mesma rede ou de outras (com relay).",
              "Quiz do lab: sem relay, o servidor escolhe o pool da rede da interface que recebeu o pedido; com relay, o pool da rede do endereço do relay."
            ]
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Esqueceu o <code>dhcp enable</code>: nenhum comando de DHCP tem efeito.",
              "S1 recebe IP diferente de .253: o MAC do <code>static-bind</code> não é o do seu S1.",
              "Relay sem resposta: falta a rota no servidor para 192.168.1.0/24."
            ]
          }
        ]
      },
      {
        id: "lab08",
        titulo: "Lab 8 — Configuração de OSPF",
        nivel: "Intermediário",
        cap: "cap10",
        objetivo: "Criar o processo OSPF e ativá-lo nas interfaces, definir router ID, configurar autenticação, anunciar rota padrão e controlar a escolha de caminho pelo custo.",
        topologia: [
          {
            tipo: "texto",
            html: "Mesma topologia em triângulo do lab 6 (R1 ENSP-AR, S1 e S2 ENSP-LSW), tudo na área 0."
          },
          {
            tipo: "tabela",
            cabecalho: ["Ligação", "Rede / uso"],
            linhas: [
              ["R1 GE0/0/1 — S1 GE1/0/1", "10.0.12.0/24 (R1 .2, S1 .1)"],
              ["R1 GE0/0/2 — S2 GE1/0/1", "10.0.23.0/24 (R1 .2, S2 .3)"],
              ["S1 GE1/0/2 — S2 GE1/0/2", "10.0.13.0/24 (S1 .1, S2 .3)"],
              ["LoopBack0", "R1 10.0.2.2/32 · S1 10.0.1.1/32 · S2 10.0.3.3/32"]
            ]
          },
          {
            tipo: "alerta",
            html: "A tabela de IPs físicos do Lab Guide saiu desalinhada (por exemplo, “S1 GE0/0/2 10.0.23.2/24”). Siga os comandos, que estão consistentes com a configuração de referência: a topologia acima foi montada a partir deles."
          }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Interfaces, IPs e loopbacks",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1 e S2: interfaces em L3",
                codigo: `[S1] interface GE 1/0/1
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
[S2-GE1/0/2] quit`
              },
              {
                tipo: "codigo",
                titulo: "Endereços físicos",
                codigo: `[R1] interface GE0/0/1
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
[S2-GE1/0/2] quit`
              },
              {
                tipo: "codigo",
                titulo: "Loopbacks",
                codigo: `[R1] interface LoopBack0
[R1-LoopBack0] ip address 10.0.2.2 32
[R1-LoopBack0] quit
[S1] interface LoopBack0
[S1-LoopBack0] ip address 10.0.1.1 32
[S1-LoopBack0] quit
[S2] interface LoopBack0
[S2-LoopBack0] ip address 10.0.3.3 32
[S2-LoopBack0] quit`
              }
            ]
          },
          {
            id: "p2",
            titulo: "OSPF básico",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Área 0",
                codigo: `[R1] ospf 1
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
[R1] display ospf peer`
              },
              {
                tipo: "texto",
                html: "Na máscara curinga, 1 = bit ignorado e 0 = bit que deve casar. Com curinga 0.0.0.0, só a interface com aquele IP exato entra no OSPF."
              }
            ]
          },
          {
            id: "p3",
            titulo: "Router ID pelas loopbacks",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Router ID",
                codigo: `[R1] ospf 1 router-id 10.0.2.2
Warning: The operation will cause reset OSPF. Continue? [Y/N] : y
[R1-ospf-1] quit
[S1] ospf 1 router-id 10.0.1.1
[S1-ospf-1] quit
[S2] ospf 1 router-id 10.0.3.3
[S2-ospf-1] quit
[R1] display ospf peer
[R1] display ip routing-table protocol ospf`
              }
            ]
          },
          {
            id: "p4",
            titulo: "Autenticação",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Interface (R1, S1) e área (S2)",
                codigo: `[R1] interface GE0/0/1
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
[S2] display ospf peer brief`
              },
              {
                tipo: "texto",
                html: "Logo depois de configurar só R1 as adjacências caem (o outro lado ainda não autentica). A senha aparece cifrada em <code>display this</code>."
              }
            ]
          },
          {
            id: "p5",
            titulo: "Anunciar rota padrão",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1 como saída",
                codigo: `[R1] ospf
[R1-ospf-1] default-route-advertise always
[R1-ospf-1] quit
[S1] display ip routing-table
[S2] display ip routing-table`
              },
              {
                tipo: "texto",
                html: "Sem <code>always</code>, R1 só anunciaria se já tivesse uma rota padrão ativa (que aqui não existe)."
              }
            ]
          },
          {
            id: "p6",
            titulo: "Controlar o caminho pelo custo",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1 → S1 → S2",
                codigo: `[R1] interface GE 0/0/2
[R1-GE0/0/2] ospf cost 10
[R1-GE0/0/2] quit
[R1] display ip routing-table
[R1] tracert -a 10.0.2.2 10.0.3.3`
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Saídas esperadas",
            codigo: `[R1] display ospf peer
OSPF Process 1 with Router ID 10.0.2.2
Router ID: 10.0.1.1 Address : 10.0.12.1
State : Full

[R1] tracert -a 10.0.2.2 10.0.3.3
 1 10.0.12.1 ...
 2 10.0.3.3 ...`
          },
          {
            tipo: "lista",
            itens: [
              "Teste o ping entre as interfaces e desligue uma interface para ver a tabela mudar.",
              "Quiz do lab: a resposta de S2 volta direto S2 → R1, pois o custo é somado nas interfaces de saída e o caminho direto de S2 tem o menor custo."
            ]
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Router ID não muda: é preciso confirmar o reset do processo OSPF (Y).",
              "Vizinho preso fora de Full: autenticação diferente nos dois lados (modo, key ID ou senha).",
              "Interface fora do OSPF: o IP não está coberto pelo <code>network</code> e curinga."
            ]
          }
        ]
      },
      {
        id: "lab09",
        titulo: "Lab 9 — Configuração de endereços IPv6",
        nivel: "Intermediário",
        cap: "cap11",
        objetivo: "Ativar IPv6, gerar link-local, configurar endereços estáticos, autoconfiguração stateless (RA) e rotas estáticas IPv6.",
        topologia: [
          {
            tipo: "tabela",
            cabecalho: ["Ligação", "Rede / uso"],
            linhas: [
              ["S1 GE1/0/1 — R1 GE0/0/1", "2000:12::/64 (R1 ::2; S1 por SLAAC)"],
              ["R1 GE0/0/2 — S2 GE1/0/1", "2000:23::/64 (R1 ::1, S2 ::2)"],
              ["S2 LoopBack0", "2000::2/128"]
            ]
          },
          { tipo: "texto", html: "R1 é ENSP-AR; S1 e S2 são ENSP-LSW. Ligações deduzidas dos comandos." }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Ativar IPv6 nas interfaces",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1, R1, S2",
                codigo: `[S1] interface GE 1/0/1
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
[S2-GE1/0/1] quit`
              }
            ]
          },
          {
            id: "p2",
            titulo: "Link-local",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Gerar e testar",
                codigo: `[S1] interface GE 1/0/1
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
[S1] ping ipv6 FE80::FA98:FDFF:FEFF:11 -i GE 1/0/1`
              },
              {
                tipo: "alerta",
                html: "Use o link-local de R1 que aparece no seu <code>display ipv6 interface</code>; o do guia é só exemplo."
              }
            ]
          },
          {
            id: "p3",
            titulo: "Endereços estáticos",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1 e S2",
                codigo: `[R1] interface GE 0/0/1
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
[R1] display ipv6 neighbors GE 0/0/2`
              }
            ]
          },
          {
            id: "p4",
            titulo: "Autoconfiguração stateless em S1",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1 e RA em R1",
                codigo: `[S1] interface GE 1/0/1
[S1-GE1/0/1] ipv6 address auto global default
[S1-GE1/0/1] quit
[R1] interface GE 0/0/1
[R1-GE0/0/1] ipv6 nd ra halt disable
[R1-GE0/0/1] ipv6 nd ra prefix 2000:12::/64 3600 1200
[R1-GE0/0/1] quit
[S1] display ipv6 interface GE 1/0/1
[S1] display ipv6 routing-table`
              },
              {
                tipo: "texto",
                html: "<code>ipv6 nd ra halt disable</code> faz R1 enviar RAs; S1 monta o endereço global com o prefixo anunciado. O ping de S1 para 2000::2 ainda falha (falta rota em R1 e S2)."
              }
            ]
          },
          {
            id: "p5",
            titulo: "Rotas estáticas IPv6",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1 e S2",
                codigo: `[R1] ipv6 route-static 2000::2 128 2000:23::2
[S2] ipv6 route-static 2000:12:: 64 2000:23::1
[S1] ping ipv6 2000::2`
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Saída esperada",
            codigo: `[S1] ping ipv6 2000::2
 bytes=56 Sequence=1 hop limit=62 ...`
          },
          {
            tipo: "texto",
            html: "Quiz do lab: ao pingar um link-local é preciso indicar a interface de origem (<code>-i</code>), porque todas as interfaces estão em FE80::/10 e a tabela de rotas não define a saída."
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Ping link-local sem <code>-i</code>: falha.",
              "S1 sem endereço global: R1 não está enviando RA (falta <code>ipv6 nd ra halt disable</code>).",
              "Comando IPv6 recusado: falta <code>ipv6 enable</code> na interface."
            ]
          }
        ]
      },
      {
        id: "lab10",
        titulo: "Lab 10 — Configuração de ACL",
        nivel: "Intermediário",
        cap: "cap12",
        objetivo: "Usar uma ACL avançada com uma traffic policy (MQC) para permitir que a LoopBack0 de S1 pingue S2 e impedir que a LoopBack1 faça o mesmo.",
        topologia: [
          {
            tipo: "tabela",
            cabecalho: ["Ligação", "Rede / uso"],
            linhas: [
              ["S1 GE1/0/1 — R1 GE0/0/1", "10.0.12.0/24 (S1 .1, R1 .2)"],
              ["R1 GE0/0/2 — S2 GE1/0/1", "10.0.23.0/24 (R1 .2, S2 .3)"],
              ["S1 LoopBack0 / LoopBack1", "10.0.1.1/32 / 10.1.1.1/32"]
            ]
          },
          { tipo: "texto", html: "R1 é ENSP-AR; S1 e S2 são ENSP-LSW. Todos em OSPF área 0." }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Endereços IP",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1, S1, S2",
                codigo: `[R1] interface GE 0/0/1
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
[S2-GE1/0/1] quit`
              }
            ]
          },
          {
            id: "p2",
            titulo: "OSPF para conectividade",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Área 0",
                codigo: `[R1] ospf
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
[S1] ping -a 10.1.1.1 10.0.23.3`
              },
              { tipo: "texto", html: "Os dois pings devem funcionar antes da ACL." }
            ]
          },
          {
            id: "p3",
            titulo: "ACL e traffic policy",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1",
                codigo: `[R1] acl 3000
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
[R1-trafficpolicy-test] quit`
              }
            ]
          },
          {
            id: "p4",
            titulo: "Aplicar na interface",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Saída de GE0/0/2",
                codigo: `[R1] interface GE 0/0/2
[R1-GE0/0/2] traffic-policy test outbound
[R1-GE0/0/2] quit
[S1] ping -a 10.0.1.1 10.0.23.3
[S1] ping -a 10.1.1.1 10.0.23.3`
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Resultado esperado",
            codigo: `[S1] ping -a 10.0.1.1 10.0.23.3     //Reply from 10.0.23.3
[S1] ping -a 10.1.1.1 10.0.23.3     //Request time out`
          },
          {
            tipo: "texto",
            html: "Quiz do lab: outra opção é aplicar a traffic policy na entrada (inbound) de GE0/0/1 de R1."
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Os dois pings falham: faltou o <code>rule permit ip</code> depois do deny.",
              "Nada é bloqueado: policy aplicada na interface ou direção errada.",
              "Ping sem <code>-a</code> usa o IP da interface física como origem e não testa a ACL."
            ]
          }
        ]
      },
      {
        id: "lab11",
        titulo: "Lab 11 — Gerência de arquivos (FTP)",
        nivel: "Intermediário",
        cap: "cap14",
        objetivo: "Ativar o servidor FTP em R1, criar um usuário FTP local e, a partir de S1, baixar, apagar e enviar arquivos de configuração.",
        topologia: [
          {
            tipo: "tabela",
            cabecalho: ["Ligação", "Rede / uso"],
            linhas: [
              [
                "S1 GE1/0/1 (VLAN 2, Vlanif2 10.0.12.1/24) — R1 GE0/0/1 (10.0.12.2/24)",
                "S1 = cliente FTP; R1 = servidor FTP"
              ]
            ]
          },
          {
            tipo: "texto",
            html: "R1 é ENSP-AR e S1 é ENSP-LSW. Para os comandos de arquivos (<code>save</code>, <code>dir</code>), veja também o capítulo 3."
          }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Configuração básica e arquivos de teste",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1 e S1",
                codigo: `[R1] interface GE 0/0/1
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
<R1> dir`
              }
            ]
          },
          {
            id: "p2",
            titulo: "Servidor FTP em R1",
            blocos: [
              {
                tipo: "alerta",
                html: "Telnet e FTP são “algoritmos fracos” no YunShan OS: instale antes o pacote <code>install feature-software WEAKEA</code> (na visão de usuário) no servidor e no cliente."
              },
              {
                tipo: "codigo",
                titulo: "R1",
                codigo: `<R1> install feature-software WEAKEA
<R1> system-view
[R1] ftp server enable
[R1] ftp server source all-interface
Warning: FTP server source configuration will take effect in the next login. Continue? [Y/N]: y`
              }
            ]
          },
          {
            id: "p3",
            titulo: "Usuário FTP local",
            blocos: [
              {
                tipo: "codigo",
                titulo: "AAA em R1",
                codigo: `[R1] aaa
[R1-aaa] local-user ftp-client password irreversible-cipher Huawei@123
[R1-aaa] local-user ftp-client service-type ftp
[R1-aaa] local-user ftp-client privilege level 3
[R1-aaa] local-user ftp-client ftp-directory flash:/
[R1-aaa] quit`
              },
              {
                tipo: "texto",
                html: "O diretório FTP precisa ser um caminho absoluto (ex.: <code>flash:/</code>); sem ele o usuário não consegue entrar."
              }
            ]
          },
          {
            id: "p4",
            titulo: "Login a partir de S1",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1",
                codigo: `<S1> install feature-software WEAKEA
<S1> ftp 10.0.12.2
User(10.0.12.2:(none)): ftp-client
Enter password: Huawei@123
230 User logged in.`
              },
              {
                tipo: "alerta",
                html: "Ao criar o usuário, R1 avisa que a senha inicial deve ser trocada no login, mas a saída de login do Lab Guide não mostra essa troca. Se o seu dispositivo pedir, defina uma nova senha."
              }
            ]
          },
          {
            id: "p5",
            titulo: "Operações de arquivo",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Sessão FTP",
                codigo: `[ftp] ascii
[ftp] get test2.cfg
[ftp] delete test2.cfg
[ftp] put test1.cfg
[ftp] bye`
              },
              {
                tipo: "texto",
                html: "ASCII para arquivos de texto (como o .cfg; é o padrão); binário para software, imagens e compactados."
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Saída esperada",
            codigo: `<S1> dir | include test
 test1.cfg
 test2.cfg
<R1> dir | include test
 test1.cfg`
          },
          { tipo: "texto", html: "Quiz do lab: por padrão o FTP funciona no modo ativo." }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "<code>ftp</code> recusado: falta o pacote WEAKEA no cliente ou no servidor.",
              "Login negado: falta <code>service-type ftp</code> ou <code>ftp-directory</code>.",
              "<code>ftp server source</code> só vale no próximo login."
            ]
          }
        ]
      },
      {
        id: "lab12",
        titulo: "Lab 12 — Login remoto (Telnet e STelnet)",
        nivel: "Intermediário",
        cap: "cap14",
        objetivo: "Configurar AAA local com esquemas e domínio, criar usuários locais e acessar R1 a partir de S1 por Telnet e STelnet (SSH).",
        topologia: [
          {
            tipo: "tabela",
            cabecalho: ["Ligação", "Rede / uso"],
            linhas: [
              ["S1 GE1/0/1 (10.0.12.1/24) — R1 GE0/0/1 (10.0.12.2/24)", "S1 = cliente; R1 = dispositivo gerenciado"]
            ]
          },
          {
            tipo: "texto",
            html: "R1 é ENSP-AR e S1 é ENSP-LSW. A parte de AAA (esquemas e domínios) é teoria do capítulo 13."
          }
        ],
        passos: [
          {
            id: "p1",
            titulo: "IPs de interconexão",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1 e S1",
                codigo: `[R1] interface GE 0/0/1
[R1-GE0/0/1] ip address 10.0.12.2 24
[R1-GE0/0/1] quit
[S1] interface GE 1/0/1
[S1-GE1/0/1] undo portswitch
[S1-GE1/0/1] ip address 10.0.12.1 24
[S1-GE1/0/1] quit`
              }
            ]
          },
          {
            id: "p2",
            titulo: "Esquemas AAA",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1",
                codigo: `[R1] aaa
[R1-aaa] authentication-scheme datacom
[R1-aaa-authen-datacom] authentication-mode local
[R1-aaa-authen-datacom] quit
[R1-aaa] authorization-scheme datacom
[R1-aaa-author-datacom] authorization-mode local
[R1-aaa-author-datacom] quit`
              },
              { tipo: "texto", html: "O servidor AAA local autentica e autoriza, mas não contabiliza." }
            ]
          },
          {
            id: "p3",
            titulo: "Domínio",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1",
                codigo: `[R1-aaa] domain datacom
[R1-aaa-domain-datacom] authentication-scheme datacom
[R1-aaa-domain-datacom] authorization-scheme datacom
[R1-aaa-domain-datacom] quit`
              }
            ]
          },
          {
            id: "p4",
            titulo: "Usuário local Telnet",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1",
                codigo: `[R1-aaa] local-user hcia@datacom password irreversible-cipher Huawei@123
[R1-aaa] local-user hcia@datacom service-type telnet
[R1-aaa] local-user hcia@datacom privilege level 3
[R1-aaa] return`
              },
              {
                tipo: "texto",
                html: "Em <code>hcia@datacom</code>, o que vem antes do @ é o usuário e depois é o domínio."
              }
            ]
          },
          {
            id: "p5",
            titulo: "Servidor Telnet",
            blocos: [
              {
                tipo: "alerta",
                html: "Telnet e FTP são “algoritmos fracos” no YunShan OS: instale antes o pacote <code>install feature-software WEAKEA</code> (na visão de usuário) no servidor e no cliente."
              },
              {
                tipo: "codigo",
                titulo: "R1",
                codigo: `<R1> install feature-software WEAKEA
<R1> system-view
[R1] telnet server enable
[R1] telnet server-source all-interface
[R1] user-interface vty 0 4
[R1-ui-vty0-4] authentication-mode aaa
[R1-ui-vty0-4] protocol inbound telnet
[R1-ui-vty0-4] quit`
              }
            ]
          },
          {
            id: "p6",
            titulo: "Testar o Telnet",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1",
                codigo: `<S1> install feature-software WEAKEA
<S1> telnet 10.0.12.2
<R1> display users`
              },
              { tipo: "texto", html: "No primeiro login é obrigatório trocar a senha." }
            ]
          },
          {
            id: "p7",
            titulo: "Servidor STelnet",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1",
                codigo: `[R1] ssh user sshclient@datacom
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
[R1-ui-vty5-10] quit`
              },
              {
                tipo: "texto",
                html: "Com autenticação por senha, o usuário SSH precisa de um usuário local AAA com o mesmo nome."
              },
              {
                tipo: "alerta",
                html: "O passo usa <code>user-interface vty 5 10</code>, mas a configuração de referência mostra <code>vty 5 20</code>. As duas funcionam para o lab; o intervalo VTY vai de 0 a 20."
              }
            ]
          },
          {
            id: "p8",
            titulo: "Testar o STelnet",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1",
                codigo: `[S1] ssh client first-time enable
[S1] stelnet 10.0.12.2
<R1> display users`
              }
            ]
          },
          {
            id: "p9",
            titulo: "Gerência de usuários AAA",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1",
                codigo: `[R1] display aaa configuration
[R1] display vty ip-block all
[R1] display ssh server ip-block all
[R1] display local-user username hcia@datacom`
              },
              {
                tipo: "texto",
                html: "Padrões mostrados: delimitador @, até 512 usuários locais, 3 falhas seguidas bloqueiam a conta por 5 minutos. Desbloqueio: <code>activate vty ip-block ip-address</code> / <code>activate ssh server ip-block ip-address</code>."
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Saída esperada",
            codigo: `<S1> telnet 10.0.12.2
Connected to 10.0.12.2 ...
<R1>
[S1] stelnet 10.0.12.2
The server's key fingerprint is ssh-rsa 3072 ...
<R1>`
          },
          {
            tipo: "texto",
            html: "Quiz do lab: o STelnet é mais seguro porque usa SSH, com transmissão cifrada e autenticação por chave e senha; o Telnet envia conta, senha e comandos em texto claro."
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Telnet recusado: falta WEAKEA, <code>telnet server enable</code> ou <code>protocol inbound telnet</code>.",
              "Login negado: usuário sem <code>service-type</code> correto (telnet ou ssh) ou VTY sem <code>authentication-mode aaa</code>.",
              "STelnet falha na primeira vez: falta <code>ssh client first-time enable</code> em S1.",
              "IP bloqueado após 3 erros de senha: espere 5 minutos ou use <code>activate ... ip-block</code>."
            ]
          }
        ]
      },
      {
        id: "lab13",
        titulo: "Lab 13 — Configuração de NAT",
        nivel: "Intermediário",
        cap: "cap15",
        objetivo: "Configurar NAPT com pool de endereços, Easy IP e NAT Server para publicar o Telnet de um cliente interno.",
        topologia: [
          {
            tipo: "tabela",
            cabecalho: ["Ligação", "Rede / uso"],
            linhas: [
              ["S1 GE1/0/1 — R1 GE0/0/1", "Intranet 192.168.1.0/24 (S1 .1, R1 .254)"],
              ["R1 GE0/0/2 — S2 GE1/0/1", "“Pública” 100.0.23.0/24 (R1 .2, S2 .3)"]
            ]
          },
          {
            tipo: "texto",
            html: "S1 (ENSP-LSW) simula o cliente interno, R1 (ENSP-AR) é gateway e roteador de saída, S2 (ENSP-LSW) simula a rede pública. Pool público: 100.1.23.1 a 100.1.23.254."
          }
        ],
        passos: [
          {
            id: "p1",
            titulo: "IPs e rotas",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1, R1, S2",
                codigo: `[S1] interface GE 1/0/1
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
[S2-GE1/0/1] quit`
              }
            ]
          },
          {
            id: "p2",
            titulo: "Telnet em S1 (para o teste do NAT Server)",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1",
                codigo: `<S1> install feature-software WEAKEA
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
[S1-ui-vty0-4] quit`
              }
            ]
          },
          {
            id: "p3",
            titulo: "NAPT",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1 e S2",
                codigo: `[R1] nat address-group test 1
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
[R1] display session all verbose`
              },
              {
                tipo: "texto",
                html: "Use o ping longo (<code>-c 1000</code>) para ver a sessão enquanto ela existe. O modo padrão do pool é PAT (NAPT)."
              }
            ]
          },
          {
            id: "p4",
            titulo: "Easy IP",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1",
                codigo: `[R1] nat-policy
[R1-policy-nat] rule name test
[R1-policy-nat-rule-test] action source-nat easy-ip
[R1-policy-nat-rule-test] quit
[R1-policy-nat] quit
[S1] ping -c 1000 100.0.23.3
[R1] display session all verbose`
              },
              { tipo: "texto", html: "Agora a origem é traduzida para o IP da interface de saída (100.0.23.2)." }
            ]
          },
          {
            id: "p5",
            titulo: "NAT Server",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1 e teste em S2",
                codigo: `[R1] nat server for_telnet protocol tcp global 100.0.23.2 telnet inside 192.168.1.1 telnet
<S2> install feature-software WEAKEA
<S2> telnet 100.0.23.2
[R1] display session all verbose`
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Saída esperada (NAT Server)",
            codigo: `<S2> telnet 100.0.23.2
Connected to 100.0.23.2 ...
<S1>
[R1] display session all verbose
Protocol : 6 (TCP)
DestAddr Port VPN : 100.0.23.2 23`
          },
          {
            tipo: "texto",
            html: "Quiz do lab: no NAT Server, a porta de destino antes da tradução não precisa ser igual à de depois."
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Ping de S1 sem resposta no NAPT: falta em S2 a rota para 100.1.23.0/24.",
              "Nada é traduzido: falta <code>nat enable</code> em GE0/0/2.",
              "Telnet de S2 cai na própria R1 ou é recusado: confira o <code>nat server</code> e o Telnet/usuário em S1."
            ]
          }
        ]
      },
      {
        id: "lab14",
        titulo: "Lab 14 — Rede WAC + Fit AP",
        nivel: "Avançado",
        cap: "cap19",
        objetivo: "Configurar a rede cabeada, colocar o AP1 online no WAC1 (grupo de AP, domínio regulatório, origem CAPWAP, autenticação por MAC) e publicar o SSID HCIA-WLAN com encaminhamento direto.",
        topologia: [
          {
            tipo: "tabela",
            cabecalho: ["Ligação", "Rede / uso"],
            linhas: [
              ["WAC1 GE0/0/1 — S3 GE1/0/1", "Trunk VLAN 100 (gerência)"],
              ["S3 GE1/0/4 — AP1", "Trunk PVID 100, VLANs 100 e 101"]
            ]
          },
          {
            tipo: "tabela",
            cabecalho: ["Item", "Valor"],
            linhas: [
              ["VLAN de gerência do AP1", "100 (192.168.100.0/24; WAC1 VLANIF100 .254)"],
              ["VLAN de serviço das STAs", "101 (192.168.101.0/24; gateway .254)"],
              ["Grupo de AP / domínio", "ap-group1 / default (CN)"],
              ["SSID / segurança / VAP", "HCIA-WLAN / aberta / HCIA-WLAN"]
            ]
          },
          {
            tipo: "texto",
            html: "WAC1 é ENSP-AC, S3 é ENSP-LSW e AP1 é ENSP-AP; WAC1 e AP1 estão na mesma rede de camada 2. Ligações deduzidas dos comandos."
          },
          {
            tipo: "alerta",
            html: "Divergências do Lab Guide: o texto e o plano dizem que o <strong>WAC1</strong> é o servidor DHCP, mas os comandos configuram o DHCP em <strong>S3</strong> (VLANIF 100 e 101). O plano também diz política “open” e cita a senha HCIA-Datacom, que não é usada. Siga os comandos."
          }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Nomes dos dispositivos",
            blocos: [
              { tipo: "texto", html: "Configure <code>sysname</code> WAC1 e S3." }
            ]
          },
          {
            id: "p2",
            titulo: "Rede cabeada e DHCP",
            blocos: [
              {
                tipo: "codigo",
                titulo: "VLANs",
                codigo: `[WAC1] vlan batch 100 101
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
[S3-GE1/0/4] quit`
              },
              {
                tipo: "codigo",
                titulo: "IPs e DHCP",
                codigo: `[WAC1] interface Vlanif 100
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
[S3-Vlanif101] quit`
              },
              { tipo: "texto", html: "O IP do WAC1 (.254) é excluído do pool para não ser entregue ao AP." }
            ]
          },
          {
            id: "p3",
            titulo: "Colocar o AP1 online",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Grupo, domínio regulatório e CAPWAP",
                codigo: `[WAC1] wlan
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
Confirm PSK: Huawei@123`
              },
              {
                tipo: "codigo",
                titulo: "MAC do AP e importação",
                codigo: `[S3] display lldp neighbor interface GE 1/0/4
[WAC1] wlan
[WAC1-wlan] ap auth-mode mac-auth
[WAC1-wlan] ap-id 1 ap-mac fa27-e678-0030
[WAC1-wlan-ap-1] ap-name AP1
[WAC1-wlan-ap-1] ap-group ap-group1
[WAC1-wlan-ap-1] quit
[WAC1-wlan] quit
[WAC1] display ap all`
              },
              {
                tipo: "alerta",
                html: "Troque <code>fa27-e678-0030</code> pelo Chassis ID que o <code>display lldp neighbor</code> mostrar no seu S3. Espere alguns minutos até o AP ficar <code>nor</code>."
              }
            ]
          },
          {
            id: "p4",
            titulo: "Serviço WLAN",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Perfis",
                codigo: `[WAC1] wlan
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
[WAC1] display vap all`
              }
            ]
          },
          {
            id: "p5",
            titulo: "Conectar uma STA",
            blocos: [
              {
                tipo: "texto",
                html: "Clique duas vezes no terminal ativado; na janela, selecione <strong>IPv4</strong>, <strong>DHCP</strong> e clique em <strong>Apply</strong>. Depois arraste-o para a área de cobertura do AP1 e, na CLI do terminal, procure e associe o SSID (passos do Lab Guide; os nomes da janela podem variar: a confirmar na sua versão)."
              },
              {
                tipo: "codigo",
                titulo: "CLI do terminal",
                codigo: `PC> wnmcli device wifi list --rescan yes
PC> wnmcli device wifi connect HCIA-WLAN
Connect is done
PC> ifconfig`
              },
              {
                tipo: "codigo",
                titulo: "Teste",
                codigo: `PC> ping 192.168.101.254
[WAC1] display station all`
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Saídas esperadas",
            codigo: `[WAC1] display ap all
nor : normal [1]
[WAC1] display vap all
Total: 1
PC> ping 192.168.101.254
64 bytes from 192.168.101.254: icmp_seq=1 ttl=255 ...`
          },
          {
            tipo: "texto",
            html: "Quiz do lab: para o AP1 transmitir um SSID de visitantes, crie um perfil SSID com o nome desejado, crie um perfil VAP, associe o SSID a ele e vincule o VAP ao grupo de AP."
          },
          {
            tipo: "alerta",
            html: "A saída de <code>ifconfig</code> da STA saiu desalinhada no Lab Guide (rótulos e valores trocados); confira o IP 192.168.101.x na sua tela."
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "AP em <code>unauth</code>: o MAC do <code>ap-id</code> não é o do seu AP.",
              "AP sem IP: falta DHCP na VLANIF 100 ou a PVID 100 na porta do AP.",
              "STA sem IP: a VLAN 101 não passa na porta do AP ou falta DHCP na VLANIF 101.",
              "SSID não aparece: o VAP não foi vinculado ao grupo/rádio."
            ]
          }
        ]
      },
      {
        id: "lab15",
        titulo: "Lab 15 — Programação e automação de redes (omitido)",
        nivel: "Avançado",
        cap: "cap21",
        objetivo: "Este lab não pode ser feito no eNSP Pro. O Lab Guide manda usar o HCIA-Datacom V2.0 Lab Guide da versão com equipamentos reais.",
        topologia: [],
        passos: [
          {
            id: "p1",
            titulo: "Estudar a teoria",
            blocos: [
              {
                tipo: "texto",
                html: "Revise o capítulo 21 (Python, Paramiko e o exemplo de automação) e, se tiver equipamento real, siga a versão do Lab Guide para dispositivos reais."
              },
              {
                tipo: "alerta",
                html: "Nenhum passo de simulador foi incluído aqui para não inventar procedimento fora do material."
              }
            ]
          }
        ],
        verificacao: [],
        problemasComuns: []
      },
      {
        id: "lab16",
        titulo: "Lab 16 — Troubleshooting de rede",
        nivel: "Avançado",
        cap: "cap22",
        objetivo: "Importar uma configuração com falhas e resolver quatro problemas típicos: terminal cabeado sem IP, falha de conectividade L3, AP que não fica online e STA que não vê o SSID.",
        topologia: [
          {
            tipo: "texto",
            html: "R1 (ENSP-AR), Core1, ACC1 e ACC2 (ENSP-LSW), WAC1 (ENSP-AC), AP1 (ENSP-AP) e uma STA. Core1 é núcleo, gateway e servidor DHCP; a VLANIF 101 de ACC2 simula o terminal cabeado; OSPF em Core1, WAC1 e R1; WAC1 e AP1 em rede L3, encaminhamento direto."
          },
          {
            tipo: "tabela",
            cabecalho: ["Ligação", "Uso"],
            linhas: [
              ["Core1 GE1/0/1 — R1 GE0/0/2", "VLAN 10, 192.168.10.0/30 (Core1 .1, R1 .2)"],
              ["Core1 GE1/0/2 — WAC1 GE0/0/2", "VLAN 11, 192.168.11.0/30 (Core1 .1, WAC1 .2)"],
              ["Core1 GE1/0/5 — ACC1 GE1/0/2", "Trunk (VLANs 3 e 100)"],
              ["Core1 GE1/0/6 — ACC2 GE1/0/2", "Trunk (VLAN 101)"],
              ["ACC1 GE1/0/4 — AP1", "Trunk, PVID 3 (gerência do AP), VLAN 100"],
              ["Loopbacks", "Core1 10.0.1.1 · R1 10.0.2.2 · WAC1 10.0.3.3"]
            ]
          },
          {
            tipo: "tabela",
            cabecalho: ["VLAN", "Uso"],
            linhas: [
              ["3", "Gerência dos APs (192.168.3.0/24)"],
              ["10 / 11", "Interconexão Core1–R1 / Core1–WAC1"],
              ["100", "Serviço das STAs (192.168.100.0/24); SSID HCIA-Guest"],
              ["101", "Serviço cabeado (192.168.101.0/24)"]
            ]
          },
          {
            tipo: "alerta",
            html: "A tabela de IPs do Lab Guide saiu embaralhada na extração; a topologia acima foi montada com a pré-configuração e o LLDP do lab 17, que usa a mesma rede."
          }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Importar a pré-configuração",
            blocos: [
              { tipo: "texto", html: "Cole cada bloco na visão de sistema do dispositivo correspondente." },
              {
                tipo: "codigo",
                titulo: "R1",
                codigo: `sysname R1
interface GE0/0/2
 ip address 192.168.10.2 255.255.255.252
interface LoopBack0
 ip address 10.0.2.2 255.255.255.255
ospf 1 router-id 10.0.2.2
 area 0.0.0.0
  network 192.168.10.2 0.0.0.0
lldp enable`
              },
              {
                tipo: "codigo",
                titulo: "WAC1",
                codigo: `sysname WAC1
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
Huawei@123`
              },
              {
                tipo: "alerta",
                html: "Depois de <code>capwap source interface vlanif 11</code> o Lab Guide lista só respostas (Huawei@123, admin...) sem mostrar as perguntas. Responda aos prompts que aparecerem com esses valores, na ordem (a confirmar na sua versão)."
              },
              {
                tipo: "codigo",
                titulo: "Core1",
                codigo: `sysname Core1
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
  network 192.168.101.0 0.0.0.255`
              },
              {
                tipo: "codigo",
                titulo: "ACC1",
                codigo: `sysname ACC1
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
 dhcp snooping enable`
              },
              {
                tipo: "codigo",
                titulo: "ACC2",
                codigo: `sysname ACC2
vlan batch 101
interface Vlanif101
 ip address dhcp-alloc
interface GE1/0/2
 port link-type trunk
 undo port trunk allow-pass vlan 1
 port trunk allow-pass vlan 101`
              },
              {
                tipo: "texto",
                html: "As falhas estão de propósito na pré-configuração: não corrija antes dos passos seguintes."
              }
            ]
          },
          {
            id: "p2",
            titulo: "Falha 1: terminal cabeado sem IP",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Diagnóstico",
                codigo: `[ACC2] ping 192.168.101.254
[ACC2] display interface brief | include up
[ACC2] display vlan
[Core1] display vlan
[ACC2] interface Vlanif 101
[ACC2-Vlanif101] display this
[ACC2-Vlanif101] quit
[Core1] display ip pool interface Vlanif101
[Core1] display interface Vlanif 101`
              },
              {
                tipo: "texto",
                html: "Roteiro do Lab Guide: link físico OK → VLAN 101 permitida → cliente DHCP OK → pool OK mas nada alocado → VLANIF 101 de Core1 em <strong>Administratively DOWN</strong> (há um <code>shutdown</code>)."
              },
              {
                tipo: "codigo",
                titulo: "Correção",
                codigo: `[Core1] interface Vlanif 101
[Core1-Vlanif101] undo shutdown
[Core1-Vlanif101] quit
[ACC2] display ip interface Vlanif 101
[ACC2] ping -a 192.168.101.43 192.168.101.254`
              },
              {
                tipo: "alerta",
                html: "Use no <code>ping -a</code> o IP que a VLANIF 101 de ACC2 recebeu (o guia mostra 192.168.101.43)."
              }
            ]
          },
          {
            id: "p3",
            titulo: "Falha 2: conectividade L3",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Diagnóstico",
                codigo: `[Core1] ping 10.0.2.2
[Core1] display interface brief | include up
[Core1] display ip interface brief
[R1] display ip interface brief
[Core1] display ip routing-table
[R1] display ip routing-table
[R1] ospf 1
[R1-ospf-1] display this`
              },
              {
                tipo: "texto",
                html: "O vizinho OSPF está normal, mas R1 não anuncia a LoopBack0: falta o <code>network</code> dela."
              },
              {
                tipo: "codigo",
                titulo: "Correção",
                codigo: `[R1-ospf-1] area 0
[R1-ospf-1-area-0.0.0.0] network 10.0.2.2 0.0.0.0
[R1-ospf-1-area-0.0.0.0] quit
[R1-ospf-1] quit
[Core1] display ip routing-table
[Core1] ping 10.0.2.2`
              }
            ]
          },
          {
            id: "p4",
            titulo: "Falha 3: AP1 não fica online",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Diagnóstico",
                codigo: `[WAC1] display ap all
[WAC1] display ap online-fail-record all`
              },
              {
                tipo: "texto",
                html: "O AP aparece como <code>unauth</code> e o motivo é “The AP is not in the MAC whitelist”."
              },
              {
                tipo: "codigo",
                titulo: "Correção",
                codigo: `[WAC1] wlan
[WAC1-wlan] ap-id 1 ap-mac fa53-fa95-0060
[WAC1-wlan-ap-1] ap-name AP1
[WAC1-wlan-ap-1] ap-group ap-group1
[WAC1-wlan-ap-1] quit
[WAC1-wlan] quit
[WAC1] display ap all`
              },
              { tipo: "alerta", html: "Use o MAC do seu AP1 (aparece em <code>display ap all</code>)." }
            ]
          },
          {
            id: "p5",
            titulo: "Falha 4: STA não vê o SSID",
            blocos: [
              {
                tipo: "texto",
                html: "Clique duas vezes no terminal ativado; na janela, selecione <strong>IPv4</strong>, <strong>DHCP</strong> e clique em <strong>Apply</strong>. Depois arraste-o para a área de cobertura do AP1 e, na CLI do terminal, procure e associe o SSID (passos do Lab Guide; os nomes da janela podem variar: a confirmar na sua versão)."
              },
              {
                tipo: "codigo",
                titulo: "Diagnóstico",
                codigo: `PC> wnmcli device wifi list --rescan yes
[WAC1] display vap all
[WAC1] wlan
[WAC1-wlan] display this`
              },
              {
                tipo: "texto",
                html: "A STA só vê “HUAWEI-WLAN”: o perfil SSID HCIA-WLAN existe, mas não está vinculado ao perfil VAP."
              },
              {
                tipo: "codigo",
                titulo: "Correção",
                codigo: `[WAC1-wlan] vap-profile name HCIA-WLAN
[WAC1-wlan-vap-prof-HCIA-WLAN] ssid-profile HCIA-WLAN
[WAC1-wlan-vap-prof-HCIA-WLAN] quit
[WAC1-wlan] quit
[WAC1] display vap all`
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Testes finais",
            codigo: `PC> wnmcli device wifi connect HCIA-Guest
PC> ping 192.168.100.254
PC> ping 10.0.3.3
[WAC1] display station all
[Core1] display ip pool interface Vlanif100 used
[ACC2] ping 10.0.2.2
[Core1] display ip pool interface Vlanif101 used`
          },
          {
            tipo: "lista",
            itens: [
              "Quiz do lab: para testar conectividade usam-se <code>ping</code> (alcance) e <code>tracert</code> (caminho salto a salto).",
              "Quiz do lab: causas de AP offline: hardware (dispositivo, conexão, energia) ou software (DHCP, interconexão, autenticação de AP, listas branca/negra, versão incompatível, licenças insuficientes no WAC)."
            ]
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Pré-configuração colada na visão errada: cole na visão de sistema (<code>system-view</code>).",
              "Siga a ordem: L2 → DHCP → L3 → WLAN. Falhas de baixo impedem testar as de cima."
            ]
          }
        ]
      },
      {
        id: "lab17",
        titulo: "Lab 17 — Implantação de rede de campus",
        nivel: "Avançado",
        cap: "cap23",
        objetivo: "Montar um campus pequeno completo: VLANs, STP, IPs, DHCP e DHCP snooping, OSPF, WLAN, NAT de saída só para usuários cabeados, STelnet para gerência e backup da configuração por FTP.",
        topologia: [
          {
            tipo: "texto",
            html: "Mesma rede do lab 16 mais R2 (ENSP-AR) simulando a Internet. Core1 é a ponte raiz; PC1 é o terminal sem fio; a VLANIF 101 de ACC2 simula o terminal cabeado."
          },
          {
            tipo: "tabela",
            cabecalho: ["Ligação", "Uso"],
            linhas: [
              ["Core1 GE1/0/1 — R1 GE0/0/2", "VLAN 10, 192.168.10.0/30 (Core1 .1, R1 .2)"],
              ["Core1 GE1/0/2 — WAC1 GE0/0/2", "VLAN 11, 192.168.11.0/30 (Core1 .1, WAC1 .2)"],
              ["Core1 GE1/0/5 — ACC1 GE1/0/2", "Trunk (VLANs 3 e 100, 2)"],
              ["Core1 GE1/0/6 — ACC2 GE1/0/2", "Trunk (VLAN 101, 2)"],
              ["ACC1 GE1/0/4 — AP1", "Trunk, PVID 3 (gerência do AP), VLAN 100"],
              ["Loopbacks", "Core1 10.0.1.1 · R1 10.0.2.2 · WAC1 10.0.3.3"]
            ]
          },
          {
            tipo: "tabela",
            cabecalho: ["Ligação", "Rede / uso"],
            linhas: [
              ["R1 GE0/0/1 — R2 GE0/0/1", "“Pública” 1.2.3.0/24 (R1 .4, R2 .100)"],
              ["ACC2 GE1/0/4", "Access VLAN 101 (terminal cabeado)"],
              ["Gerência VLAN 2", "Core1 .254 · ACC1 192.168.2.1 · ACC2 192.168.2.2"]
            ]
          },
          {
            tipo: "texto",
            html: "Ligações conferidas com o <code>display lldp neighbor brief</code> de Core1 no Lab Guide."
          },
          {
            tipo: "alerta",
            html: "As tabelas de VLANs e de IPs do Lab Guide saíram desalinhadas na extração (por exemplo, VLAN 10 aparece como “gerência dos APs”). Os valores acima seguem os comandos: VLAN 2 = gerência dos switches, 3 = gerência dos APs, 10 = Core1–R1, 11 = Core1–WAC1, 100 = STAs, 101 = cabeados."
          }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Nomes e LLDP",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Conferir vizinhos",
                codigo: `[R1] lldp enable
[Core1] display lldp neighbor brief`
              }
            ]
          },
          {
            id: "p2",
            titulo: "VLANs por interface",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Core1, ACC1, ACC2, WAC1",
                codigo: `[Core1] vlan batch 2 to 3 10 to 11 100 to 101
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
[WAC1-GE0/0/2] quit`
              },
              {
                tipo: "texto",
                html: "Com encaminhamento direto e WAC off-path, as interfaces do WAC1 não precisam permitir a VLAN 100."
              }
            ]
          },
          {
            id: "p3",
            titulo: "STP com Core1 raiz",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Core1, ACC1, ACC2",
                codigo: `[Core1] stp enable
[ACC1] stp enable
[ACC2] stp enable
[Core1] stp mode stp
[ACC1] stp mode stp
[ACC2] stp mode stp
[Core1] stp root primary
[Core1] display stp brief`
              }
            ]
          },
          {
            id: "p4",
            titulo: "Endereços IP",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Gerência, interconexão, serviço e loopbacks",
                codigo: `[Core1] interface Vlanif 2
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
[Core1] ping 192.168.2.2`
              }
            ]
          },
          {
            id: "p5",
            titulo: "DHCP e DHCP snooping",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Core1 (servidor)",
                codigo: `[Core1] dhcp enable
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
[Core1-Vlanif101] quit`
              },
              { tipo: "texto", html: "A opção 43 informa ao AP o IP do WAC (192.168.11.2), que está em outra rede." },
              {
                tipo: "codigo",
                titulo: "ACC1 e ACC2 (snooping)",
                codigo: `[ACC1] dhcp enable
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
[ACC2-GE1/0/4] quit`
              },
              {
                tipo: "alerta",
                html: "Nota do Lab Guide: a versão atual do eNSP Pro não repassa DHCP entre cliente e servidor através de um switch; por isso o DHCP snooping é configurado no switch intermediário."
              },
              {
                tipo: "codigo",
                titulo: "Terminal cabeado e testes",
                codigo: `[ACC1] display lldp neighbor interface GE 1/0/4
[ACC2] interface Vlanif 101
[ACC2-Vlanif101] ip address dhcp-alloc
[ACC2-Vlanif101] quit
[ACC2] display ip interface Vlanif 101
[ACC2] ping -a 192.168.101.192 192.168.101.254`
              }
            ]
          },
          {
            id: "p6",
            titulo: "OSPF",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Core1, R1, WAC1",
                codigo: `[Core1] ospf 1 router-id 10.0.1.1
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
[WAC1] ping 192.168.3.203`
              },
              {
                tipo: "alerta",
                html: "192.168.101.192 (ACC2) e 192.168.3.203 (AP1) são IPs obtidos por DHCP no ambiente do guia: use os do seu."
              }
            ]
          },
          {
            id: "p7",
            titulo: "Serviço WLAN",
            blocos: [
              {
                tipo: "codigo",
                titulo: "AP online",
                codigo: `[WAC1] wlan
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
[WAC1] display ap all`
              },
              {
                tipo: "codigo",
                titulo: "SSID HCIA-Guest",
                codigo: `[WAC1] wlan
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
[WAC1] display vap all`
              },
              {
                tipo: "alerta",
                html: "Use o MAC do AP1 que o <code>display lldp neighbor interface GE 1/0/4</code> de ACC1 mostrar. O <code>capwap source</code> pode pedir a PSK do DTLS, como no lab 14."
              }
            ]
          },
          {
            id: "p8",
            titulo: "NAT de saída",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1 e R2",
                codigo: `[R1] interface GE 0/0/1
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
[R1] display session all verbose`
              },
              {
                tipo: "texto",
                html: "Só a rede cabeada (192.168.101.0/24) é traduzida; a rota padrão anunciada por R1 leva o tráfego interno até a saída."
              }
            ]
          },
          {
            id: "p9",
            titulo: "STelnet para ACC1 e ACC2",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Servidores (ACC1; repita em ACC2 com admin2)",
                codigo: `[ACC1] user-interface vty 0 4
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
[ACC1] ssh server port 1025`
              },
              {
                tipo: "codigo",
                titulo: "Cliente Core1",
                codigo: `[Core1] ssh client first-time enable
[Core1] quit
<Core1> stelnet 192.168.2.1 1025
[ACC1] display users
<ACC1> quit
<Core1> stelnet 192.168.2.2 1025
[ACC2] display users
<ACC2> quit`
              },
              { tipo: "texto", html: "O servidor SSH usa a porta 1025, por isso ela vai no comando <code>stelnet</code>." }
            ]
          },
          {
            id: "p10",
            titulo: "Backup por FTP",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Servidor WAC1",
                codigo: `<Core1> save test1.cfg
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
[WAC1] ftp server acl 2001`
              },
              {
                tipo: "codigo",
                titulo: "Cliente Core1",
                codigo: `<Core1> install feature-software WEAKEA
<Core1> ftp 192.168.11.2
[ftp] ascii
[ftp] put test1.cfg
[ftp] quit
<WAC1> dir`
              },
              {
                tipo: "texto",
                html: "A ACL 2001 só deixa o IP de Core1 (192.168.11.1) acessar o FTP do WAC1. A senha de admin3 é Huawei@123."
              }
            ]
          },
          {
            id: "p11",
            titulo: "Testar com o PC1 sem fio",
            blocos: [
              {
                tipo: "texto",
                html: "Clique duas vezes no terminal ativado; na janela, selecione <strong>IPv4</strong>, <strong>DHCP</strong> e clique em <strong>Apply</strong>. Depois arraste-o para a área de cobertura do AP1 e, na CLI do terminal, procure e associe o SSID (passos do Lab Guide; os nomes da janela podem variar: a confirmar na sua versão)."
              },
              {
                tipo: "codigo",
                titulo: "CLI do terminal",
                codigo: `PC> wnmcli device wifi list --rescan yes
PC> wnmcli device wifi connect HCIA-Guest
Connect is done
PC> ifconfig`
              },
              {
                tipo: "codigo",
                titulo: "Teste",
                codigo: `PC> ping 192.168.100.254
[WAC1] display station all`
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Resultados esperados",
            codigo: `[WAC1] display ap all          //AP1 nor
PC> ping 192.168.100.254      //PC1 reaches its gateway
[ACC2] ping -a 192.168.101.x 1.2.3.100   //wired user reaches the public network
<Core1> stelnet 192.168.2.1 1025         //<ACC1>
<WAC1> dir                    //test1.cfg`
          },
          {
            tipo: "texto",
            html: "Quiz do lab: com encaminhamento em túnel, o tráfego sem fio vai do AP1 ao WAC1 pelo túnel CAPWAP; então GE0/0/2 do WAC1 e GE1/0/2 do Core1 precisariam permitir a VLAN 100."
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "AP ou terminal sem IP: confira o DHCP snooping no switch de acesso (exigido pelo eNSP Pro) e a interface confiável no uplink.",
              "PC1 sem Internet é o esperado: só a rede 192.168.101.0/24 passa pelo NAT.",
              "<code>stelnet</code> sem a porta 1025 falha, porque o servidor não escuta mais na 22.",
              "FTP recusado em WAC1: o IP de origem do Core1 não é 192.168.11.1 (ACL 2001) ou falta WEAKEA."
            ]
          }
        ]
      },
//@en:guias
      {
        id: "lab06",
        titulo: "Lab 6 — Static routes",
        nivel: "Intermediate",
        cap: "cap09",
        objetivo: "Configure IPv4 and loopbacks, understand direct routes, configure static routes, a floating (backup) route and a default route.",
        topologia: [
          {
            tipo: "texto",
            html: "R1 (ENSP-AR), S1 and S2 (ENSP-LSW) in a triangle; each is the gateway of its network, simulated by LoopBack0."
          },
          {
            tipo: "tabela",
            cabecalho: ["Link", "Network / use"],
            linhas: [
              ["R1 GE0/0/1 — S1 GE1/0/1", "10.0.12.0/24 (R1 .2, S1 .1)"],
              ["R1 GE0/0/2 — S2 GE1/0/1", "10.0.23.0/24 (R1 .2, S2 .3)"],
              ["S1 GE1/0/2 — S2 GE1/0/2", "10.0.13.0/24 (S1 .1, S2 .3)"],
              ["LoopBack0", "R1 10.0.2.2/32 · S1 10.0.1.1/32 · S2 10.0.3.3/32"]
            ]
          },
          {
            tipo: "alerta",
            html: "The Lab Guide physical IP table came out misaligned (for example, “S1 GE0/0/2 10.0.23.2/24”). Follow the commands, which match the reference configuration: the topology above was built from them."
          }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Names and L3 interfaces",
            blocos: [
              { tipo: "texto", html: "Set the names R1, S1 and S2." },
              {
                tipo: "codigo",
                titulo: "S1 and S2: interfaces in L3",
                codigo: `[S1] interface GE 1/0/1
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
[S2-GE1/0/2] quit`
              }
            ]
          },
          {
            id: "p2",
            titulo: "Initial state",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1",
                codigo: `[R1] display ip interface brief
[R1] display ip routing-table`
              }
            ]
          },
          {
            id: "p3",
            titulo: "Physical IPs and direct routes",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Physical addresses",
                codigo: `[R1] interface GE0/0/1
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
[S2-GE1/0/2] quit`
              },
              {
                tipo: "codigo",
                titulo: "Test",
                codigo: `[R1] ping 10.0.12.1
[R1] ping 10.0.23.3
[R1] display ip routing-table`
              },
              {
                tipo: "texto",
                html: "Each interface creates 3 direct routes: the network, a host route (/32) to its own IP and one to the network broadcast address."
              }
            ]
          },
          {
            id: "p4",
            titulo: "Loopbacks",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Loopbacks",
                codigo: `[R1] interface LoopBack0
[R1-LoopBack0] ip address 10.0.2.2 32
[R1-LoopBack0] quit
[S1] interface LoopBack0
[S1-LoopBack0] ip address 10.0.1.1 32
[S1-LoopBack0] quit
[S2] interface LoopBack0
[S2-LoopBack0] ip address 10.0.3.3 32
[S2-LoopBack0] quit`
              },
              {
                tipo: "codigo",
                titulo: "Test (fails: no route yet)",
                codigo: `[R1] ping -a 10.0.2.2 10.0.1.1`
              },
              {
                tipo: "texto",
                html: "The loopback serves as management address and router ID and improves reliability; here it simulates clients."
              }
            ]
          },
          {
            id: "p5",
            titulo: "Static routes",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Routes",
                codigo: `[R1] ip route-static 10.0.1.1 32 10.0.12.1
[R1] ip route-static 10.0.3.3 32 10.0.23.3
[S1] ip route-static 10.0.2.2 32 10.0.12.2
[S1] ip route-static 10.0.3.3 32 10.0.13.3
[S2] ip route-static 10.0.1.1 32 10.0.13.1
[S2] ip route-static 10.0.2.2 32 10.0.23.2
[R1] ping -a 10.0.2.2 10.0.1.1`
              },
              { tipo: "texto", html: "The ping only works after S1 also has the return route to 10.0.2.2." }
            ]
          },
          {
            id: "p6",
            titulo: "Backup route via S2",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Floating route",
                codigo: `[R1] ip route-static 10.0.1.1 32 10.0.23.3 preference 100
[S1] ip route-static 10.0.2.2 32 10.0.13.3 preference 100
[R1] display ip routing-table
[R1] interface GE0/0/1
[R1-GE0/0/1] shutdown
[R1-GE0/0/1] quit
[R1] display ip routing-table
[R1] tracert -a 10.0.2.2 10.0.1.1`
              }
            ]
          },
          {
            id: "p7",
            titulo: "Default route",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Replace with a default route",
                codigo: `[R1] interface GE0/0/1
[R1-GE0/0/1] undo shutdown
[R1-GE0/0/1] quit
[R1] undo ip route-static 10.0.1.1 255.255.255.255 10.0.12.1
[R1] undo ip route-static 10.0.1.1 255.255.255.255 10.0.23.3
[R1] ip route-static 0.0.0.0 0 10.0.12.1
[R1] ping -a 10.0.2.2 10.0.1.1`
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Expected output with GE0/0/1 down",
            codigo: `[R1] tracert -a 10.0.2.2 10.0.1.1
 1 10.0.23.3 ...
 2 10.0.1.1 ...`
          },
          {
            tipo: "texto",
            html: "Lab quiz: a static route is installed only if the next hop is reachable and it is the best path to the destination."
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Loopback ping without <code>-a</code>: the source becomes the physical interface IP, which the destination may not know how to reach.",
              "Missing return route: every static route needs the reverse route on the other side.",
              "The backup route does not appear in the table while the main one (preference 60) is active: that is expected."
            ]
          }
        ]
      },
      {
        id: "lab07",
        titulo: "Lab 7 — IP address autoconfiguration (DHCP)",
        nivel: "Intermediate",
        cap: "cap08",
        objetivo: "Configure a DHCP global address pool, allocate a fixed IP by MAC, configure DHCP clients and a DHCP relay.",
        topologia: [
          {
            tipo: "tabela",
            cabecalho: ["Link", "Role"],
            linhas: [
              ["S1 GE1/0/1 — R1 GE0/0/1", "S1 = DHCP client; R1 GE0/0/1 = relay (192.168.1.254/24)"],
              ["R1 GE0/0/2 — S2 GE1/0/1", "R1 GE0/0/2 = DHCP client; S2 = server (10.0.12.254/24)"]
            ]
          },
          { tipo: "texto", html: "R1 is ENSP-AR; S1 and S2 are ENSP-LSW. Links deduced from the commands." }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Preparation",
            blocos: [
              {
                tipo: "codigo",
                titulo: "MEth and server IP",
                codigo: `[R1] interface MEth0/0/0
[R1-MEth0/0/0] undo ip address
[R1-MEth0/0/0] quit
[S2] interface GE 1/0/1
[S2-GE1/0/1] undo portswitch
[S2-GE1/0/1] ip address 10.0.12.254 24
[S2-GE1/0/1] quit`
              },
              {
                tipo: "texto",
                html: "The default settings of the MEth management interface conflict with this lab, so they are removed."
              }
            ]
          },
          {
            id: "p2",
            titulo: "Enable DHCP",
            blocos: [
              {
                tipo: "codigo",
                titulo: "All",
                codigo: `[S2] dhcp enable
[S1] dhcp enable
[R1] dhcp enable`
              }
            ]
          },
          {
            id: "p3",
            titulo: "Address pools",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Pool for R1",
                codigo: `[S2] ip pool for_r1
[S2-ip-pool-for_r1] network 10.0.12.0 mask 24
[S2-ip-pool-for_r1] dns-list 10.0.12.254
[S2-ip-pool-for_r1] gateway-list 10.0.12.254
[S2-ip-pool-for_r1] lease day 2 hour 2
[S2-ip-pool-for_r1] quit`
              },
              {
                tipo: "codigo",
                titulo: "S1 MAC and pool with fixed IP",
                codigo: `[S1] interface GE 1/0/1
[S1-GE1/0/1] undo portswitch
[S1-GE1/0/1] quit
[S1] display interface GE 1/0/1
[S2] ip pool for_s1
[S2-ip-pool-for_s1] network 192.168.1.0 mask 24
[S2-ip-pool-for_s1] gateway-list 192.168.1.254
[S2-ip-pool-for_s1] static-bind ip-address 192.168.1.253 mac-address fa28-5ddf-0022
[S2-ip-pool-for_s1] quit`
              },
              {
                tipo: "alerta",
                html: "Replace <code>fa28-5ddf-0022</code> with the MAC of S1 GE1/0/1 in your environment (see <code>display interface</code>)."
              }
            ]
          },
          {
            id: "p4",
            titulo: "Server on the interface",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S2",
                codigo: `[S2] interface GE 1/0/1
[S2-GE1/0/1] dhcp select global
[S2-GE1/0/1] quit`
              }
            ]
          },
          {
            id: "p5",
            titulo: "DHCP clients",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1 and S1",
                codigo: `[R1] interface GE 0/0/2
[R1-GE0/0/2] ip address dhcp-alloc
[R1-GE0/0/2] quit
[S1] interface GE 1/0/1
[S1-GE1/0/1] ip address dhcp-alloc
[S1-GE1/0/1] quit`
              },
              {
                tipo: "codigo",
                titulo: "Check",
                codigo: `[R1] display ip interface GE 0/0/2
[R1] display dhcp client interface GE 0/0/2
[R1] display ip routing-table
[S2] display ip pool name for_r1 used`
              },
              {
                tipo: "texto",
                html: "R1 gets an IP and a default route (from gateway-list). S1 does not yet: it is on another network, without a relay."
              }
            ]
          },
          {
            id: "p6",
            titulo: "DHCP relay",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1 relay and route on the server",
                codigo: `[R1] interface GE 0/0/1
[R1-GE0/0/1] ip address 192.168.1.254 24
[R1-GE0/0/1] dhcp select relay
[R1-GE0/0/1] dhcp relay server-ip 10.0.12.254
[R1-GE0/0/1] quit
[S2] ip route-static 192.168.1.0 24 10.0.12.105`
              },
              {
                tipo: "alerta",
                html: "The next hop is the IP that R1 GE0/0/2 got via DHCP: use yours. The Lab Guide itself shows 10.0.12.105 in the step and 10.0.12.226 in the reference configuration."
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Expected output",
            codigo: `[R1] display dhcp client interface GE 0/0/2
Current machine state : Bound
[S1] display ip interface GE 1/0/1     //192.168.1.253
[S1] ping 10.0.12.254`
          },
          {
            tipo: "lista",
            itens: [
              "Lab quiz: an interface pool only assigns IPs from the interface’s own network; a global pool assigns from the same or other networks (with relay).",
              "Lab quiz: without relay, the server picks the pool on the receiving interface’s network; with relay, the pool on the relay address’s network."
            ]
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Forgot <code>dhcp enable</code>: no DHCP command takes effect.",
              "S1 gets an IP other than .253: the <code>static-bind</code> MAC is not your S1’s.",
              "Relay without reply: the server lacks the route to 192.168.1.0/24."
            ]
          }
        ]
      },
      {
        id: "lab08",
        titulo: "Lab 8 — OSPF configuration",
        nivel: "Intermediate",
        cap: "cap10",
        objetivo: "Create the OSPF process and enable it on interfaces, set the router ID, configure authentication, advertise a default route and control path selection with cost.",
        topologia: [
          { tipo: "texto", html: "Same triangle topology as lab 6 (R1 ENSP-AR, S1 and S2 ENSP-LSW), all in area 0." },
          {
            tipo: "tabela",
            cabecalho: ["Link", "Network / use"],
            linhas: [
              ["R1 GE0/0/1 — S1 GE1/0/1", "10.0.12.0/24 (R1 .2, S1 .1)"],
              ["R1 GE0/0/2 — S2 GE1/0/1", "10.0.23.0/24 (R1 .2, S2 .3)"],
              ["S1 GE1/0/2 — S2 GE1/0/2", "10.0.13.0/24 (S1 .1, S2 .3)"],
              ["LoopBack0", "R1 10.0.2.2/32 · S1 10.0.1.1/32 · S2 10.0.3.3/32"]
            ]
          },
          {
            tipo: "alerta",
            html: "The Lab Guide physical IP table came out misaligned (for example, “S1 GE0/0/2 10.0.23.2/24”). Follow the commands, which match the reference configuration: the topology above was built from them."
          }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Interfaces, IPs and loopbacks",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1 and S2: interfaces in L3",
                codigo: `[S1] interface GE 1/0/1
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
[S2-GE1/0/2] quit`
              },
              {
                tipo: "codigo",
                titulo: "Physical addresses",
                codigo: `[R1] interface GE0/0/1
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
[S2-GE1/0/2] quit`
              },
              {
                tipo: "codigo",
                titulo: "Loopbacks",
                codigo: `[R1] interface LoopBack0
[R1-LoopBack0] ip address 10.0.2.2 32
[R1-LoopBack0] quit
[S1] interface LoopBack0
[S1-LoopBack0] ip address 10.0.1.1 32
[S1-LoopBack0] quit
[S2] interface LoopBack0
[S2-LoopBack0] ip address 10.0.3.3 32
[S2-LoopBack0] quit`
              }
            ]
          },
          {
            id: "p2",
            titulo: "Basic OSPF",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Area 0",
                codigo: `[R1] ospf 1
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
[R1] display ospf peer`
              },
              {
                tipo: "texto",
                html: "In the wildcard mask, 1 = ignored bit and 0 = bit that must match. With wildcard 0.0.0.0, only the interface with that exact IP joins OSPF."
              }
            ]
          },
          {
            id: "p3",
            titulo: "Router ID from the loopbacks",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Router ID",
                codigo: `[R1] ospf 1 router-id 10.0.2.2
Warning: The operation will cause reset OSPF. Continue? [Y/N] : y
[R1-ospf-1] quit
[S1] ospf 1 router-id 10.0.1.1
[S1-ospf-1] quit
[S2] ospf 1 router-id 10.0.3.3
[S2-ospf-1] quit
[R1] display ospf peer
[R1] display ip routing-table protocol ospf`
              }
            ]
          },
          {
            id: "p4",
            titulo: "Authentication",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Interface (R1, S1) and area (S2)",
                codigo: `[R1] interface GE0/0/1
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
[S2] display ospf peer brief`
              },
              {
                tipo: "texto",
                html: "Right after configuring only R1 the adjacencies drop (the other side does not authenticate yet). The password shows encrypted in <code>display this</code>."
              }
            ]
          },
          {
            id: "p5",
            titulo: "Advertise a default route",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1 as egress",
                codigo: `[R1] ospf
[R1-ospf-1] default-route-advertise always
[R1-ospf-1] quit
[S1] display ip routing-table
[S2] display ip routing-table`
              },
              {
                tipo: "texto",
                html: "Without <code>always</code>, R1 would only advertise if it already had an active default route (it does not here)."
              }
            ]
          },
          {
            id: "p6",
            titulo: "Control the path with cost",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1 → S1 → S2",
                codigo: `[R1] interface GE 0/0/2
[R1-GE0/0/2] ospf cost 10
[R1-GE0/0/2] quit
[R1] display ip routing-table
[R1] tracert -a 10.0.2.2 10.0.3.3`
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Expected output",
            codigo: `[R1] display ospf peer
OSPF Process 1 with Router ID 10.0.2.2
Router ID: 10.0.1.1 Address : 10.0.12.1
State : Full

[R1] tracert -a 10.0.2.2 10.0.3.3
 1 10.0.12.1 ...
 2 10.0.3.3 ...`
          },
          {
            tipo: "lista",
            itens: [
              "Test ping between interfaces and shut down an interface to see the table change.",
              "Lab quiz: S2’s reply goes straight S2 → R1, because cost is summed on outbound interfaces and S2’s direct path has the lowest cost."
            ]
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Router ID does not change: you must confirm the OSPF process reset (Y).",
              "Neighbor stuck below Full: different authentication on each side (mode, key ID or password).",
              "Interface not in OSPF: its IP is not covered by the <code>network</code> and wildcard."
            ]
          }
        ]
      },
      {
        id: "lab09",
        titulo: "Lab 9 — IPv6 address configuration",
        nivel: "Intermediate",
        cap: "cap11",
        objetivo: "Enable IPv6, generate link-local addresses, configure static addresses, stateless autoconfiguration (RA) and IPv6 static routes.",
        topologia: [
          {
            tipo: "tabela",
            cabecalho: ["Link", "Network / use"],
            linhas: [
              ["S1 GE1/0/1 — R1 GE0/0/1", "2000:12::/64 (R1 ::2; S1 via SLAAC)"],
              ["R1 GE0/0/2 — S2 GE1/0/1", "2000:23::/64 (R1 ::1, S2 ::2)"],
              ["S2 LoopBack0", "2000::2/128"]
            ]
          },
          { tipo: "texto", html: "R1 is ENSP-AR; S1 and S2 are ENSP-LSW. Links deduced from the commands." }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Enable IPv6 on interfaces",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1, R1, S2",
                codigo: `[S1] interface GE 1/0/1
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
[S2-GE1/0/1] quit`
              }
            ]
          },
          {
            id: "p2",
            titulo: "Link-local",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Generate and test",
                codigo: `[S1] interface GE 1/0/1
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
[S1] ping ipv6 FE80::FA98:FDFF:FEFF:11 -i GE 1/0/1`
              },
              {
                tipo: "alerta",
                html: "Use R1’s link-local shown in your <code>display ipv6 interface</code>; the guide’s value is only an example."
              }
            ]
          },
          {
            id: "p3",
            titulo: "Static addresses",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1 and S2",
                codigo: `[R1] interface GE 0/0/1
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
[R1] display ipv6 neighbors GE 0/0/2`
              }
            ]
          },
          {
            id: "p4",
            titulo: "Stateless autoconfiguration on S1",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1 and RA on R1",
                codigo: `[S1] interface GE 1/0/1
[S1-GE1/0/1] ipv6 address auto global default
[S1-GE1/0/1] quit
[R1] interface GE 0/0/1
[R1-GE0/0/1] ipv6 nd ra halt disable
[R1-GE0/0/1] ipv6 nd ra prefix 2000:12::/64 3600 1200
[R1-GE0/0/1] quit
[S1] display ipv6 interface GE 1/0/1
[S1] display ipv6 routing-table`
              },
              {
                tipo: "texto",
                html: "<code>ipv6 nd ra halt disable</code> makes R1 send RAs; S1 builds its global address from the advertised prefix. The ping from S1 to 2000::2 still fails (R1 and S2 lack routes)."
              }
            ]
          },
          {
            id: "p5",
            titulo: "IPv6 static routes",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1 and S2",
                codigo: `[R1] ipv6 route-static 2000::2 128 2000:23::2
[S2] ipv6 route-static 2000:12:: 64 2000:23::1
[S1] ping ipv6 2000::2`
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Expected output",
            codigo: `[S1] ping ipv6 2000::2
 bytes=56 Sequence=1 hop limit=62 ...`
          },
          {
            tipo: "texto",
            html: "Lab quiz: when pinging a link-local address you must give the source interface (<code>-i</code>), because all interfaces are in FE80::/10 and the routing table cannot pick the outbound one."
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Link-local ping without <code>-i</code>: fails.",
              "S1 without a global address: R1 is not sending RAs (missing <code>ipv6 nd ra halt disable</code>).",
              "IPv6 command rejected: <code>ipv6 enable</code> is missing on the interface."
            ]
          }
        ]
      },
      {
        id: "lab10",
        titulo: "Lab 10 — ACL configuration",
        nivel: "Intermediate",
        cap: "cap12",
        objetivo: "Use an advanced ACL with a traffic policy (MQC) so that S1 LoopBack0 can ping S2 while LoopBack1 cannot.",
        topologia: [
          {
            tipo: "tabela",
            cabecalho: ["Link", "Network / use"],
            linhas: [
              ["S1 GE1/0/1 — R1 GE0/0/1", "10.0.12.0/24 (S1 .1, R1 .2)"],
              ["R1 GE0/0/2 — S2 GE1/0/1", "10.0.23.0/24 (R1 .2, S2 .3)"],
              ["S1 LoopBack0 / LoopBack1", "10.0.1.1/32 / 10.1.1.1/32"]
            ]
          },
          { tipo: "texto", html: "R1 is ENSP-AR; S1 and S2 are ENSP-LSW. All in OSPF area 0." }
        ],
        passos: [
          {
            id: "p1",
            titulo: "IP addresses",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1, S1, S2",
                codigo: `[R1] interface GE 0/0/1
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
[S2-GE1/0/1] quit`
              }
            ]
          },
          {
            id: "p2",
            titulo: "OSPF for connectivity",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Area 0",
                codigo: `[R1] ospf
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
[S1] ping -a 10.1.1.1 10.0.23.3`
              },
              { tipo: "texto", html: "Both pings should work before the ACL." }
            ]
          },
          {
            id: "p3",
            titulo: "ACL and traffic policy",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1",
                codigo: `[R1] acl 3000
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
[R1-trafficpolicy-test] quit`
              }
            ]
          },
          {
            id: "p4",
            titulo: "Apply on the interface",
            blocos: [
              {
                tipo: "codigo",
                titulo: "GE0/0/2 outbound",
                codigo: `[R1] interface GE 0/0/2
[R1-GE0/0/2] traffic-policy test outbound
[R1-GE0/0/2] quit
[S1] ping -a 10.0.1.1 10.0.23.3
[S1] ping -a 10.1.1.1 10.0.23.3`
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Expected result",
            codigo: `[S1] ping -a 10.0.1.1 10.0.23.3     //Reply from 10.0.23.3
[S1] ping -a 10.1.1.1 10.0.23.3     //Request time out`
          },
          { tipo: "texto", html: "Lab quiz: another option is to apply the traffic policy inbound on R1 GE0/0/1." }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Both pings fail: the <code>rule permit ip</code> after the deny is missing.",
              "Nothing is blocked: policy applied on the wrong interface or direction.",
              "A ping without <code>-a</code> uses the physical interface IP as source and does not test the ACL."
            ]
          }
        ]
      },
      {
        id: "lab11",
        titulo: "Lab 11 — File management (FTP)",
        nivel: "Intermediate",
        cap: "cap14",
        objetivo: "Enable the FTP server on R1, create a local FTP user and, from S1, download, delete and upload configuration files.",
        topologia: [
          {
            tipo: "tabela",
            cabecalho: ["Link", "Network / use"],
            linhas: [
              ["S1 GE1/0/1 (VLAN 2, Vlanif2 10.0.12.1/24) — R1 GE0/0/1 (10.0.12.2/24)", "S1 = FTP client; R1 = FTP server"]
            ]
          },
          {
            tipo: "texto",
            html: "R1 is ENSP-AR and S1 is ENSP-LSW. For file commands (<code>save</code>, <code>dir</code>), see chapter 3 as well."
          }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Basic configuration and test files",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1 and S1",
                codigo: `[R1] interface GE 0/0/1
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
<R1> dir`
              }
            ]
          },
          {
            id: "p2",
            titulo: "FTP server on R1",
            blocos: [
              {
                tipo: "alerta",
                html: "Telnet and FTP are “weak algorithms” on YunShan OS: first install the <code>install feature-software WEAKEA</code> package (in the user view) on both server and client."
              },
              {
                tipo: "codigo",
                titulo: "R1",
                codigo: `<R1> install feature-software WEAKEA
<R1> system-view
[R1] ftp server enable
[R1] ftp server source all-interface
Warning: FTP server source configuration will take effect in the next login. Continue? [Y/N]: y`
              }
            ]
          },
          {
            id: "p3",
            titulo: "Local FTP user",
            blocos: [
              {
                tipo: "codigo",
                titulo: "AAA on R1",
                codigo: `[R1] aaa
[R1-aaa] local-user ftp-client password irreversible-cipher Huawei@123
[R1-aaa] local-user ftp-client service-type ftp
[R1-aaa] local-user ftp-client privilege level 3
[R1-aaa] local-user ftp-client ftp-directory flash:/
[R1-aaa] quit`
              },
              {
                tipo: "texto",
                html: "The FTP directory must be an absolute path (e.g. <code>flash:/</code>); without it the user cannot log in."
              }
            ]
          },
          {
            id: "p4",
            titulo: "Log in from S1",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1",
                codigo: `<S1> install feature-software WEAKEA
<S1> ftp 10.0.12.2
User(10.0.12.2:(none)): ftp-client
Enter password: Huawei@123
230 User logged in.`
              },
              {
                tipo: "alerta",
                html: "When the user is created, R1 warns that the initial password must be changed at login, but the Lab Guide login output shows no change. If your device asks, set a new password."
              }
            ]
          },
          {
            id: "p5",
            titulo: "File operations",
            blocos: [
              {
                tipo: "codigo",
                titulo: "FTP session",
                codigo: `[ftp] ascii
[ftp] get test2.cfg
[ftp] delete test2.cfg
[ftp] put test1.cfg
[ftp] bye`
              },
              {
                tipo: "texto",
                html: "ASCII for text files (such as .cfg; it is the default); binary for software, images and archives."
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Expected output",
            codigo: `<S1> dir | include test
 test1.cfg
 test2.cfg
<R1> dir | include test
 test1.cfg`
          },
          { tipo: "texto", html: "Lab quiz: by default FTP works in active mode." }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "<code>ftp</code> rejected: the WEAKEA package is missing on the client or server.",
              "Login denied: <code>service-type ftp</code> or <code>ftp-directory</code> is missing.",
              "<code>ftp server source</code> only takes effect at the next login."
            ]
          }
        ]
      },
      {
        id: "lab12",
        titulo: "Lab 12 — Remote login (Telnet and STelnet)",
        nivel: "Intermediate",
        cap: "cap14",
        objetivo: "Configure local AAA with schemes and a domain, create local users and access R1 from S1 via Telnet and STelnet (SSH).",
        topologia: [
          {
            tipo: "tabela",
            cabecalho: ["Link", "Network / use"],
            linhas: [
              ["S1 GE1/0/1 (10.0.12.1/24) — R1 GE0/0/1 (10.0.12.2/24)", "S1 = client; R1 = managed device"]
            ]
          },
          {
            tipo: "texto",
            html: "R1 is ENSP-AR and S1 is ENSP-LSW. The AAA part (schemes and domains) is chapter 13 theory."
          }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Interconnection IPs",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1 and S1",
                codigo: `[R1] interface GE 0/0/1
[R1-GE0/0/1] ip address 10.0.12.2 24
[R1-GE0/0/1] quit
[S1] interface GE 1/0/1
[S1-GE1/0/1] undo portswitch
[S1-GE1/0/1] ip address 10.0.12.1 24
[S1-GE1/0/1] quit`
              }
            ]
          },
          {
            id: "p2",
            titulo: "AAA schemes",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1",
                codigo: `[R1] aaa
[R1-aaa] authentication-scheme datacom
[R1-aaa-authen-datacom] authentication-mode local
[R1-aaa-authen-datacom] quit
[R1-aaa] authorization-scheme datacom
[R1-aaa-author-datacom] authorization-mode local
[R1-aaa-author-datacom] quit`
              },
              { tipo: "texto", html: "The local AAA server authenticates and authorizes, but does not do accounting." }
            ]
          },
          {
            id: "p3",
            titulo: "Domain",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1",
                codigo: `[R1-aaa] domain datacom
[R1-aaa-domain-datacom] authentication-scheme datacom
[R1-aaa-domain-datacom] authorization-scheme datacom
[R1-aaa-domain-datacom] quit`
              }
            ]
          },
          {
            id: "p4",
            titulo: "Local Telnet user",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1",
                codigo: `[R1-aaa] local-user hcia@datacom password irreversible-cipher Huawei@123
[R1-aaa] local-user hcia@datacom service-type telnet
[R1-aaa] local-user hcia@datacom privilege level 3
[R1-aaa] return`
              },
              {
                tipo: "texto",
                html: "In <code>hcia@datacom</code>, what comes before @ is the user name and after it is the domain."
              }
            ]
          },
          {
            id: "p5",
            titulo: "Telnet server",
            blocos: [
              {
                tipo: "alerta",
                html: "Telnet and FTP are “weak algorithms” on YunShan OS: first install the <code>install feature-software WEAKEA</code> package (in the user view) on both server and client."
              },
              {
                tipo: "codigo",
                titulo: "R1",
                codigo: `<R1> install feature-software WEAKEA
<R1> system-view
[R1] telnet server enable
[R1] telnet server-source all-interface
[R1] user-interface vty 0 4
[R1-ui-vty0-4] authentication-mode aaa
[R1-ui-vty0-4] protocol inbound telnet
[R1-ui-vty0-4] quit`
              }
            ]
          },
          {
            id: "p6",
            titulo: "Test Telnet",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1",
                codigo: `<S1> install feature-software WEAKEA
<S1> telnet 10.0.12.2
<R1> display users`
              },
              { tipo: "texto", html: "On first login you must change the password." }
            ]
          },
          {
            id: "p7",
            titulo: "STelnet server",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1",
                codigo: `[R1] ssh user sshclient@datacom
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
[R1-ui-vty5-10] quit`
              },
              {
                tipo: "texto",
                html: "With password authentication, the SSH user needs a local AAA user with the same name."
              },
              {
                tipo: "alerta",
                html: "The step uses <code>user-interface vty 5 10</code>, but the reference configuration shows <code>vty 5 20</code>. Both work for the lab; the VTY range is 0 to 20."
              }
            ]
          },
          {
            id: "p8",
            titulo: "Test STelnet",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1",
                codigo: `[S1] ssh client first-time enable
[S1] stelnet 10.0.12.2
<R1> display users`
              }
            ]
          },
          {
            id: "p9",
            titulo: "AAA user management",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1",
                codigo: `[R1] display aaa configuration
[R1] display vty ip-block all
[R1] display ssh server ip-block all
[R1] display local-user username hcia@datacom`
              },
              {
                tipo: "texto",
                html: "Defaults shown: @ delimiter, up to 512 local users, 3 consecutive failures lock the account for 5 minutes. Unlock: <code>activate vty ip-block ip-address</code> / <code>activate ssh server ip-block ip-address</code>."
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Expected output",
            codigo: `<S1> telnet 10.0.12.2
Connected to 10.0.12.2 ...
<R1>
[S1] stelnet 10.0.12.2
The server's key fingerprint is ssh-rsa 3072 ...
<R1>`
          },
          {
            tipo: "texto",
            html: "Lab quiz: STelnet is more secure because it uses SSH, with encrypted transmission and key and password authentication; Telnet sends account, password and commands in plaintext."
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Telnet refused: WEAKEA, <code>telnet server enable</code> or <code>protocol inbound telnet</code> is missing.",
              "Login denied: user without the right <code>service-type</code> (telnet or ssh) or VTY without <code>authentication-mode aaa</code>.",
              "STelnet fails the first time: <code>ssh client first-time enable</code> is missing on S1.",
              "IP locked after 3 wrong passwords: wait 5 minutes or use <code>activate ... ip-block</code>."
            ]
          }
        ]
      },
      {
        id: "lab13",
        titulo: "Lab 13 — NAT configuration",
        nivel: "Intermediate",
        cap: "cap15",
        objetivo: "Configure NAPT with an address pool, Easy IP and NAT Server to publish an internal client’s Telnet.",
        topologia: [
          {
            tipo: "tabela",
            cabecalho: ["Link", "Network / use"],
            linhas: [
              ["S1 GE1/0/1 — R1 GE0/0/1", "Intranet 192.168.1.0/24 (S1 .1, R1 .254)"],
              ["R1 GE0/0/2 — S2 GE1/0/1", "“Public” 100.0.23.0/24 (R1 .2, S2 .3)"]
            ]
          },
          {
            tipo: "texto",
            html: "S1 (ENSP-LSW) simulates the internal client, R1 (ENSP-AR) is gateway and egress router, S2 (ENSP-LSW) simulates the public network. Public pool: 100.1.23.1 to 100.1.23.254."
          }
        ],
        passos: [
          {
            id: "p1",
            titulo: "IPs and routes",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1, R1, S2",
                codigo: `[S1] interface GE 1/0/1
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
[S2-GE1/0/1] quit`
              }
            ]
          },
          {
            id: "p2",
            titulo: "Telnet on S1 (for the NAT Server test)",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1",
                codigo: `<S1> install feature-software WEAKEA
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
[S1-ui-vty0-4] quit`
              }
            ]
          },
          {
            id: "p3",
            titulo: "NAPT",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1 and S2",
                codigo: `[R1] nat address-group test 1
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
[R1] display session all verbose`
              },
              {
                tipo: "texto",
                html: "Use the long ping (<code>-c 1000</code>) to see the session while it exists. The pool’s default mode is PAT (NAPT)."
              }
            ]
          },
          {
            id: "p4",
            titulo: "Easy IP",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1",
                codigo: `[R1] nat-policy
[R1-policy-nat] rule name test
[R1-policy-nat-rule-test] action source-nat easy-ip
[R1-policy-nat-rule-test] quit
[R1-policy-nat] quit
[S1] ping -c 1000 100.0.23.3
[R1] display session all verbose`
              },
              { tipo: "texto", html: "Now the source is translated to the outbound interface IP (100.0.23.2)." }
            ]
          },
          {
            id: "p5",
            titulo: "NAT Server",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1 and test on S2",
                codigo: `[R1] nat server for_telnet protocol tcp global 100.0.23.2 telnet inside 192.168.1.1 telnet
<S2> install feature-software WEAKEA
<S2> telnet 100.0.23.2
[R1] display session all verbose`
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Expected output (NAT Server)",
            codigo: `<S2> telnet 100.0.23.2
Connected to 100.0.23.2 ...
<S1>
[R1] display session all verbose
Protocol : 6 (TCP)
DestAddr Port VPN : 100.0.23.2 23`
          },
          {
            tipo: "texto",
            html: "Lab quiz: with NAT Server, the destination port before translation does not have to match the one after."
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "S1 ping unanswered with NAPT: S2 lacks the route to 100.1.23.0/24.",
              "Nothing is translated: <code>nat enable</code> is missing on GE0/0/2.",
              "Telnet from S2 lands on R1 itself or is refused: check the <code>nat server</code> and Telnet/user on S1."
            ]
          }
        ]
      },
      {
        id: "lab14",
        titulo: "Lab 14 — WAC + Fit AP networking",
        nivel: "Advanced",
        cap: "cap19",
        objetivo: "Configure the wired network, bring AP1 online on WAC1 (AP group, regulatory domain, CAPWAP source, MAC authentication) and publish the HCIA-WLAN SSID with direct forwarding.",
        topologia: [
          {
            tipo: "tabela",
            cabecalho: ["Link", "Network / use"],
            linhas: [
              ["WAC1 GE0/0/1 — S3 GE1/0/1", "Trunk VLAN 100 (management)"],
              ["S3 GE1/0/4 — AP1", "Trunk PVID 100, VLANs 100 and 101"]
            ]
          },
          {
            tipo: "tabela",
            cabecalho: ["Item", "Value"],
            linhas: [
              ["AP1 management VLAN", "100 (192.168.100.0/24; WAC1 VLANIF100 .254)"],
              ["STA service VLAN", "101 (192.168.101.0/24; gateway .254)"],
              ["AP group / domain", "ap-group1 / default (CN)"],
              ["SSID / security / VAP", "HCIA-WLAN / open / HCIA-WLAN"]
            ]
          },
          {
            tipo: "texto",
            html: "WAC1 is ENSP-AC, S3 is ENSP-LSW and AP1 is ENSP-AP; WAC1 and AP1 are on the same Layer 2 network. Links deduced from the commands."
          },
          {
            tipo: "alerta",
            html: "Lab Guide discrepancies: the text and plan say <strong>WAC1</strong> is the DHCP server, but the commands configure DHCP on <strong>S3</strong> (VLANIF 100 and 101). The plan also says “open” policy and mentions the password HCIA-Datacom, which is not used. Follow the commands."
          }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Device names",
            blocos: [
              { tipo: "texto", html: "Set <code>sysname</code> WAC1 and S3." }
            ]
          },
          {
            id: "p2",
            titulo: "Wired network and DHCP",
            blocos: [
              {
                tipo: "codigo",
                titulo: "VLANs",
                codigo: `[WAC1] vlan batch 100 101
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
[S3-GE1/0/4] quit`
              },
              {
                tipo: "codigo",
                titulo: "IPs and DHCP",
                codigo: `[WAC1] interface Vlanif 100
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
[S3-Vlanif101] quit`
              },
              { tipo: "texto", html: "WAC1’s IP (.254) is excluded from the pool so it is not handed to the AP." }
            ]
          },
          {
            id: "p3",
            titulo: "Bring AP1 online",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Group, regulatory domain and CAPWAP",
                codigo: `[WAC1] wlan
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
Confirm PSK: Huawei@123`
              },
              {
                tipo: "codigo",
                titulo: "AP MAC and import",
                codigo: `[S3] display lldp neighbor interface GE 1/0/4
[WAC1] wlan
[WAC1-wlan] ap auth-mode mac-auth
[WAC1-wlan] ap-id 1 ap-mac fa27-e678-0030
[WAC1-wlan-ap-1] ap-name AP1
[WAC1-wlan-ap-1] ap-group ap-group1
[WAC1-wlan-ap-1] quit
[WAC1-wlan] quit
[WAC1] display ap all`
              },
              {
                tipo: "alerta",
                html: "Replace <code>fa27-e678-0030</code> with the Chassis ID that <code>display lldp neighbor</code> shows on your S3. Wait a few minutes until the AP is <code>nor</code>."
              }
            ]
          },
          {
            id: "p4",
            titulo: "WLAN service",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Profiles",
                codigo: `[WAC1] wlan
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
[WAC1] display vap all`
              }
            ]
          },
          {
            id: "p5",
            titulo: "Connect a STA",
            blocos: [
              {
                tipo: "texto",
                html: "Double-click the activated terminal; in the dialog select <strong>IPv4</strong>, <strong>DHCP</strong> and click <strong>Apply</strong>. Then drag it into AP1’s coverage area and, in the terminal CLI, scan for and associate with the SSID (Lab Guide steps; dialog names may vary: to be confirmed in your version)."
              },
              {
                tipo: "codigo",
                titulo: "Terminal CLI",
                codigo: `PC> wnmcli device wifi list --rescan yes
PC> wnmcli device wifi connect HCIA-WLAN
Connect is done
PC> ifconfig`
              },
              {
                tipo: "codigo",
                titulo: "Test",
                codigo: `PC> ping 192.168.101.254
[WAC1] display station all`
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Expected output",
            codigo: `[WAC1] display ap all
nor : normal [1]
[WAC1] display vap all
Total: 1
PC> ping 192.168.101.254
64 bytes from 192.168.101.254: icmp_seq=1 ttl=255 ...`
          },
          {
            tipo: "texto",
            html: "Lab quiz: for AP1 to broadcast a guest SSID, create an SSID profile with the desired name, create a VAP profile, associate the SSID with it and bind the VAP to the AP group."
          },
          {
            tipo: "alerta",
            html: "The STA <code>ifconfig</code> output came out misaligned in the Lab Guide (labels and values swapped); check the 192.168.101.x IP on your screen."
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "AP in <code>unauth</code>: the <code>ap-id</code> MAC is not your AP’s.",
              "AP without an IP: DHCP on VLANIF 100 or PVID 100 on the AP port is missing.",
              "STA without an IP: VLAN 101 is not allowed on the AP port or DHCP on VLANIF 101 is missing.",
              "SSID not visible: the VAP was not bound to the group/radio."
            ]
          }
        ]
      },
      {
        id: "lab15",
        titulo: "Lab 15 — Network programming and automation (omitted)",
        nivel: "Advanced",
        cap: "cap21",
        objetivo: "This lab cannot be done in eNSP Pro. The Lab Guide says to use the real-device version of the HCIA-Datacom V2.0 Lab Guide.",
        topologia: [],
        passos: [
          {
            id: "p1",
            titulo: "Study the theory",
            blocos: [
              {
                tipo: "texto",
                html: "Review chapter 21 (Python, Paramiko and the automation example) and, if you have real equipment, follow the real-device version of the Lab Guide."
              },
              {
                tipo: "alerta",
                html: "No simulator steps are included here to avoid inventing a procedure outside the material."
              }
            ]
          }
        ],
        verificacao: [],
        problemasComuns: []
      },
      {
        id: "lab16",
        titulo: "Lab 16 — Network troubleshooting",
        nivel: "Advanced",
        cap: "cap22",
        objetivo: "Import a faulty configuration and fix four typical problems: wired terminal without an IP, L3 connectivity failure, AP not going online and STA not seeing the SSID.",
        topologia: [
          {
            tipo: "texto",
            html: "R1 (ENSP-AR), Core1, ACC1 and ACC2 (ENSP-LSW), WAC1 (ENSP-AC), AP1 (ENSP-AP) and a STA. Core1 is core, gateway and DHCP server; ACC2 VLANIF 101 simulates the wired terminal; OSPF on Core1, WAC1 and R1; WAC1 and AP1 on an L3 network, direct forwarding."
          },
          {
            tipo: "tabela",
            cabecalho: ["Link", "Use"],
            linhas: [
              ["Core1 GE1/0/1 — R1 GE0/0/2", "VLAN 10, 192.168.10.0/30 (Core1 .1, R1 .2)"],
              ["Core1 GE1/0/2 — WAC1 GE0/0/2", "VLAN 11, 192.168.11.0/30 (Core1 .1, WAC1 .2)"],
              ["Core1 GE1/0/5 — ACC1 GE1/0/2", "Trunk (VLANs 3 and 100)"],
              ["Core1 GE1/0/6 — ACC2 GE1/0/2", "Trunk (VLAN 101)"],
              ["ACC1 GE1/0/4 — AP1", "Trunk, PVID 3 (AP management), VLAN 100"],
              ["Loopbacks", "Core1 10.0.1.1 · R1 10.0.2.2 · WAC1 10.0.3.3"]
            ]
          },
          {
            tipo: "tabela",
            cabecalho: ["VLAN", "Use"],
            linhas: [
              ["3", "AP management (192.168.3.0/24)"],
              ["10 / 11", "Core1–R1 / Core1–WAC1 interconnection"],
              ["100", "STA service (192.168.100.0/24); SSID HCIA-Guest"],
              ["101", "Wired service (192.168.101.0/24)"]
            ]
          },
          {
            tipo: "alerta",
            html: "The Lab Guide IP table came out scrambled in extraction; the topology above was built from the pre-configuration and from lab 17 LLDP, which uses the same network."
          }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Import the pre-configuration",
            blocos: [
              { tipo: "texto", html: "Paste each block in the system view of the matching device." },
              {
                tipo: "codigo",
                titulo: "R1",
                codigo: `sysname R1
interface GE0/0/2
 ip address 192.168.10.2 255.255.255.252
interface LoopBack0
 ip address 10.0.2.2 255.255.255.255
ospf 1 router-id 10.0.2.2
 area 0.0.0.0
  network 192.168.10.2 0.0.0.0
lldp enable`
              },
              {
                tipo: "codigo",
                titulo: "WAC1",
                codigo: `sysname WAC1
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
Huawei@123`
              },
              {
                tipo: "alerta",
                html: "After <code>capwap source interface vlanif 11</code> the Lab Guide only lists answers (Huawei@123, admin...) without showing the questions. Answer the prompts that appear with these values, in order (to be confirmed in your version)."
              },
              {
                tipo: "codigo",
                titulo: "Core1",
                codigo: `sysname Core1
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
  network 192.168.101.0 0.0.0.255`
              },
              {
                tipo: "codigo",
                titulo: "ACC1",
                codigo: `sysname ACC1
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
 dhcp snooping enable`
              },
              {
                tipo: "codigo",
                titulo: "ACC2",
                codigo: `sysname ACC2
vlan batch 101
interface Vlanif101
 ip address dhcp-alloc
interface GE1/0/2
 port link-type trunk
 undo port trunk allow-pass vlan 1
 port trunk allow-pass vlan 101`
              },
              {
                tipo: "texto",
                html: "The faults are in the pre-configuration on purpose: do not fix them before the next steps."
              }
            ]
          },
          {
            id: "p2",
            titulo: "Fault 1: wired terminal without an IP",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Diagnosis",
                codigo: `[ACC2] ping 192.168.101.254
[ACC2] display interface brief | include up
[ACC2] display vlan
[Core1] display vlan
[ACC2] interface Vlanif 101
[ACC2-Vlanif101] display this
[ACC2-Vlanif101] quit
[Core1] display ip pool interface Vlanif101
[Core1] display interface Vlanif 101`
              },
              {
                tipo: "texto",
                html: "Lab Guide path: physical link OK → VLAN 101 allowed → DHCP client OK → pool OK but nothing allocated → Core1 VLANIF 101 is <strong>Administratively DOWN</strong> (there is a <code>shutdown</code>)."
              },
              {
                tipo: "codigo",
                titulo: "Fix",
                codigo: `[Core1] interface Vlanif 101
[Core1-Vlanif101] undo shutdown
[Core1-Vlanif101] quit
[ACC2] display ip interface Vlanif 101
[ACC2] ping -a 192.168.101.43 192.168.101.254`
              },
              {
                tipo: "alerta",
                html: "In <code>ping -a</code> use the IP that ACC2 VLANIF 101 received (the guide shows 192.168.101.43)."
              }
            ]
          },
          {
            id: "p3",
            titulo: "Fault 2: L3 connectivity",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Diagnosis",
                codigo: `[Core1] ping 10.0.2.2
[Core1] display interface brief | include up
[Core1] display ip interface brief
[R1] display ip interface brief
[Core1] display ip routing-table
[R1] display ip routing-table
[R1] ospf 1
[R1-ospf-1] display this`
              },
              {
                tipo: "texto",
                html: "The OSPF neighbor is fine, but R1 does not advertise LoopBack0: its <code>network</code> statement is missing."
              },
              {
                tipo: "codigo",
                titulo: "Fix",
                codigo: `[R1-ospf-1] area 0
[R1-ospf-1-area-0.0.0.0] network 10.0.2.2 0.0.0.0
[R1-ospf-1-area-0.0.0.0] quit
[R1-ospf-1] quit
[Core1] display ip routing-table
[Core1] ping 10.0.2.2`
              }
            ]
          },
          {
            id: "p4",
            titulo: "Fault 3: AP1 does not go online",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Diagnosis",
                codigo: `[WAC1] display ap all
[WAC1] display ap online-fail-record all`
              },
              {
                tipo: "texto",
                html: "The AP shows as <code>unauth</code> and the reason is “The AP is not in the MAC whitelist”."
              },
              {
                tipo: "codigo",
                titulo: "Fix",
                codigo: `[WAC1] wlan
[WAC1-wlan] ap-id 1 ap-mac fa53-fa95-0060
[WAC1-wlan-ap-1] ap-name AP1
[WAC1-wlan-ap-1] ap-group ap-group1
[WAC1-wlan-ap-1] quit
[WAC1-wlan] quit
[WAC1] display ap all`
              },
              { tipo: "alerta", html: "Use your AP1’s MAC (shown in <code>display ap all</code>)." }
            ]
          },
          {
            id: "p5",
            titulo: "Fault 4: STA does not see the SSID",
            blocos: [
              {
                tipo: "texto",
                html: "Double-click the activated terminal; in the dialog select <strong>IPv4</strong>, <strong>DHCP</strong> and click <strong>Apply</strong>. Then drag it into AP1’s coverage area and, in the terminal CLI, scan for and associate with the SSID (Lab Guide steps; dialog names may vary: to be confirmed in your version)."
              },
              {
                tipo: "codigo",
                titulo: "Diagnosis",
                codigo: `PC> wnmcli device wifi list --rescan yes
[WAC1] display vap all
[WAC1] wlan
[WAC1-wlan] display this`
              },
              {
                tipo: "texto",
                html: "The STA only sees “HUAWEI-WLAN”: the HCIA-WLAN SSID profile exists but is not bound to the VAP profile."
              },
              {
                tipo: "codigo",
                titulo: "Fix",
                codigo: `[WAC1-wlan] vap-profile name HCIA-WLAN
[WAC1-wlan-vap-prof-HCIA-WLAN] ssid-profile HCIA-WLAN
[WAC1-wlan-vap-prof-HCIA-WLAN] quit
[WAC1-wlan] quit
[WAC1] display vap all`
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Final tests",
            codigo: `PC> wnmcli device wifi connect HCIA-Guest
PC> ping 192.168.100.254
PC> ping 10.0.3.3
[WAC1] display station all
[Core1] display ip pool interface Vlanif100 used
[ACC2] ping 10.0.2.2
[Core1] display ip pool interface Vlanif101 used`
          },
          {
            tipo: "lista",
            itens: [
              "Lab quiz: connectivity is tested with <code>ping</code> (reachability) and <code>tracert</code> (hop-by-hop path).",
              "Lab quiz: causes of an offline AP: hardware (device, connection, power) or software (DHCP, interworking, AP authentication, white/black lists, mismatched version, insufficient WAC licenses)."
            ]
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Pre-configuration pasted in the wrong view: paste it in the system view (<code>system-view</code>).",
              "Follow the order: L2 → DHCP → L3 → WLAN. Lower faults prevent testing upper ones."
            ]
          }
        ]
      },
      {
        id: "lab17",
        titulo: "Lab 17 — Campus network deployment",
        nivel: "Advanced",
        cap: "cap23",
        objetivo: "Build a complete small campus: VLANs, STP, IPs, DHCP and DHCP snooping, OSPF, WLAN, egress NAT for wired users only, STelnet for management and configuration backup via FTP.",
        topologia: [
          {
            tipo: "texto",
            html: "Same network as lab 16 plus R2 (ENSP-AR) simulating the Internet. Core1 is the root bridge; PC1 is the wireless terminal; ACC2 VLANIF 101 simulates the wired terminal."
          },
          {
            tipo: "tabela",
            cabecalho: ["Link", "Use"],
            linhas: [
              ["Core1 GE1/0/1 — R1 GE0/0/2", "VLAN 10, 192.168.10.0/30 (Core1 .1, R1 .2)"],
              ["Core1 GE1/0/2 — WAC1 GE0/0/2", "VLAN 11, 192.168.11.0/30 (Core1 .1, WAC1 .2)"],
              ["Core1 GE1/0/5 — ACC1 GE1/0/2", "Trunk (VLANs 3 and 100, 2)"],
              ["Core1 GE1/0/6 — ACC2 GE1/0/2", "Trunk (VLAN 101, 2)"],
              ["ACC1 GE1/0/4 — AP1", "Trunk, PVID 3 (AP management), VLAN 100"],
              ["Loopbacks", "Core1 10.0.1.1 · R1 10.0.2.2 · WAC1 10.0.3.3"]
            ]
          },
          {
            tipo: "tabela",
            cabecalho: ["Link", "Network / use"],
            linhas: [
              ["R1 GE0/0/1 — R2 GE0/0/1", "“Public” 1.2.3.0/24 (R1 .4, R2 .100)"],
              ["ACC2 GE1/0/4", "Access VLAN 101 (wired terminal)"],
              ["Management VLAN 2", "Core1 .254 · ACC1 192.168.2.1 · ACC2 192.168.2.2"]
            ]
          },
          {
            tipo: "texto",
            html: "Links checked against Core1’s <code>display lldp neighbor brief</code> in the Lab Guide."
          },
          {
            tipo: "alerta",
            html: "The Lab Guide VLAN and IP tables came out misaligned in extraction (for example, VLAN 10 appears as “AP management”). The values above follow the commands: VLAN 2 = switch management, 3 = AP management, 10 = Core1–R1, 11 = Core1–WAC1, 100 = STAs, 101 = wired."
          }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Names and LLDP",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Check neighbors",
                codigo: `[R1] lldp enable
[Core1] display lldp neighbor brief`
              }
            ]
          },
          {
            id: "p2",
            titulo: "Interface-based VLANs",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Core1, ACC1, ACC2, WAC1",
                codigo: `[Core1] vlan batch 2 to 3 10 to 11 100 to 101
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
[WAC1-GE0/0/2] quit`
              },
              {
                tipo: "texto",
                html: "With direct forwarding and an off-path WAC, WAC1’s interfaces do not need to allow VLAN 100."
              }
            ]
          },
          {
            id: "p3",
            titulo: "STP with Core1 as root",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Core1, ACC1, ACC2",
                codigo: `[Core1] stp enable
[ACC1] stp enable
[ACC2] stp enable
[Core1] stp mode stp
[ACC1] stp mode stp
[ACC2] stp mode stp
[Core1] stp root primary
[Core1] display stp brief`
              }
            ]
          },
          {
            id: "p4",
            titulo: "IP addresses",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Management, interconnection, service and loopbacks",
                codigo: `[Core1] interface Vlanif 2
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
[Core1] ping 192.168.2.2`
              }
            ]
          },
          {
            id: "p5",
            titulo: "DHCP and DHCP snooping",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Core1 (server)",
                codigo: `[Core1] dhcp enable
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
[Core1-Vlanif101] quit`
              },
              { tipo: "texto", html: "Option 43 tells the AP the WAC IP (192.168.11.2), which is on another network." },
              {
                tipo: "codigo",
                titulo: "ACC1 and ACC2 (snooping)",
                codigo: `[ACC1] dhcp enable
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
[ACC2-GE1/0/4] quit`
              },
              {
                tipo: "alerta",
                html: "Lab Guide note: the current eNSP Pro version does not pass DHCP between client and server through a switch; that is why DHCP snooping is configured on the transit switch."
              },
              {
                tipo: "codigo",
                titulo: "Wired terminal and tests",
                codigo: `[ACC1] display lldp neighbor interface GE 1/0/4
[ACC2] interface Vlanif 101
[ACC2-Vlanif101] ip address dhcp-alloc
[ACC2-Vlanif101] quit
[ACC2] display ip interface Vlanif 101
[ACC2] ping -a 192.168.101.192 192.168.101.254`
              }
            ]
          },
          {
            id: "p6",
            titulo: "OSPF",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Core1, R1, WAC1",
                codigo: `[Core1] ospf 1 router-id 10.0.1.1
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
[WAC1] ping 192.168.3.203`
              },
              {
                tipo: "alerta",
                html: "192.168.101.192 (ACC2) and 192.168.3.203 (AP1) are DHCP-assigned IPs in the guide’s environment: use yours."
              }
            ]
          },
          {
            id: "p7",
            titulo: "WLAN service",
            blocos: [
              {
                tipo: "codigo",
                titulo: "AP online",
                codigo: `[WAC1] wlan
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
[WAC1] display ap all`
              },
              {
                tipo: "codigo",
                titulo: "SSID HCIA-Guest",
                codigo: `[WAC1] wlan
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
[WAC1] display vap all`
              },
              {
                tipo: "alerta",
                html: "Use the AP1 MAC shown by ACC1 <code>display lldp neighbor interface GE 1/0/4</code>. <code>capwap source</code> may ask for the DTLS PSK, as in lab 14."
              }
            ]
          },
          {
            id: "p8",
            titulo: "Egress NAT",
            blocos: [
              {
                tipo: "codigo",
                titulo: "R1 and R2",
                codigo: `[R1] interface GE 0/0/1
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
[R1] display session all verbose`
              },
              {
                tipo: "texto",
                html: "Only the wired network (192.168.101.0/24) is translated; the default route advertised by R1 brings internal traffic to the egress."
              }
            ]
          },
          {
            id: "p9",
            titulo: "STelnet to ACC1 and ACC2",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Servers (ACC1; repeat on ACC2 with admin2)",
                codigo: `[ACC1] user-interface vty 0 4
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
[ACC1] ssh server port 1025`
              },
              {
                tipo: "codigo",
                titulo: "Client Core1",
                codigo: `[Core1] ssh client first-time enable
[Core1] quit
<Core1> stelnet 192.168.2.1 1025
[ACC1] display users
<ACC1> quit
<Core1> stelnet 192.168.2.2 1025
[ACC2] display users
<ACC2> quit`
              },
              { tipo: "texto", html: "The SSH server uses port 1025, so it goes in the <code>stelnet</code> command." }
            ]
          },
          {
            id: "p10",
            titulo: "FTP backup",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Server WAC1",
                codigo: `<Core1> save test1.cfg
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
[WAC1] ftp server acl 2001`
              },
              {
                tipo: "codigo",
                titulo: "Client Core1",
                codigo: `<Core1> install feature-software WEAKEA
<Core1> ftp 192.168.11.2
[ftp] ascii
[ftp] put test1.cfg
[ftp] quit
<WAC1> dir`
              },
              {
                tipo: "texto",
                html: "ACL 2001 only lets Core1’s IP (192.168.11.1) reach WAC1’s FTP. The admin3 password is Huawei@123."
              }
            ]
          },
          {
            id: "p11",
            titulo: "Test with wireless PC1",
            blocos: [
              {
                tipo: "texto",
                html: "Double-click the activated terminal; in the dialog select <strong>IPv4</strong>, <strong>DHCP</strong> and click <strong>Apply</strong>. Then drag it into AP1’s coverage area and, in the terminal CLI, scan for and associate with the SSID (Lab Guide steps; dialog names may vary: to be confirmed in your version)."
              },
              {
                tipo: "codigo",
                titulo: "Terminal CLI",
                codigo: `PC> wnmcli device wifi list --rescan yes
PC> wnmcli device wifi connect HCIA-Guest
Connect is done
PC> ifconfig`
              },
              {
                tipo: "codigo",
                titulo: "Test",
                codigo: `PC> ping 192.168.100.254
[WAC1] display station all`
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Expected results",
            codigo: `[WAC1] display ap all          //AP1 nor
PC> ping 192.168.100.254      //PC1 reaches its gateway
[ACC2] ping -a 192.168.101.x 1.2.3.100   //wired user reaches the public network
<Core1> stelnet 192.168.2.1 1025         //<ACC1>
<WAC1> dir                    //test1.cfg`
          },
          {
            tipo: "texto",
            html: "Lab quiz: with tunnel forwarding, wireless traffic goes from AP1 to WAC1 through the CAPWAP tunnel; so WAC1 GE0/0/2 and Core1 GE1/0/2 would need to allow VLAN 100."
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "AP or terminal without an IP: check DHCP snooping on the access switch (required by eNSP Pro) and the trusted uplink interface.",
              "PC1 without Internet is expected: only 192.168.101.0/24 goes through NAT.",
              "<code>stelnet</code> without port 1025 fails, because the server no longer listens on 22.",
              "FTP refused on WAC1: Core1’s source IP is not 192.168.11.1 (ACL 2001) or WEAKEA is missing."
            ]
          }
        ]
      },
