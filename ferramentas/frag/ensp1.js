//@pt:fontes
      {
        titulo: "HCIA-Datacom V2.0 Lab Guide (eNSP Pro) — material/HCIA-Datacom-V2-0-Lab-Guide-ENSP-Pro.pdf",
        url: ""
      },
      {
        titulo: "Huawei Info-Finder: What Is eNSP Pro? How Do I Download and Install eNSP Pro?",
        url: "https://info.support.huawei.com/info-finder/encyclopedia/en/eNSP+Pro.html"
      },
      {
        titulo: "Huawei Enterprise Support: eNSP Pro (documentação e download de software)",
        url: "https://support.huawei.com/enterprise/en/training-and-certification-service/ensp-pro-pid-260215817"
      },
//@pt:guias
      {
        id: "intro",
        titulo: "Primeiros passos no eNSP Pro",
        nivel: "Básico",
        cap: "cap03",
        objetivo: "Entender o que é o eNSP Pro, como acessá-lo, montar uma topologia (sandbox), ligar e iniciar dispositivos, entrar na CLI e salvar o trabalho, antes de começar os labs.",
        topologia: [
          {
            tipo: "texto",
            html: "O Lab Guide foi escrito para o simulador <strong>eNSP Pro V100R002C10SPC001</strong>. Os labs usam estes tipos de dispositivo:"
          },
          {
            tipo: "tabela",
            cabecalho: ["Dispositivo no eNSP Pro", "Papel nos labs", "Interfaces usadas"],
            linhas: [
              ["ENSP-AR", "Roteador (R1, R2...)", "GE0/0/x"],
              [
                "ENSP-LSW",
                "Switch (S1, S2..., Core1, ACC1...); também simula terminais com interfaces em modo L3",
                "GE1/0/x"
              ],
              ["ENSP-AC", "Controlador WLAN (WAC1)", "GE0/0/x"],
              ["ENSP-AP", "Ponto de acesso (AP1)", "GE0/0/x"],
              ["STA / PC", "Terminais", "—"]
            ]
          },
          {
            tipo: "alerta",
            html: "Diferença em relação ao material de treinamento: nos exemplos teóricos aparecem interfaces como GE0/0/0 e GE1/0/0; no Lab Guide os roteadores começam em <strong>GE0/0/1</strong> e os switches ENSP-LSW em <strong>GE1/0/1</strong>. Siga sempre os nomes do Lab Guide quando estiver no simulador. A coluna “Interfaces usadas” foi deduzida dos comandos dos labs (no AC/AP, confira na sua topologia)."
          }
        ],
        passos: [
          {
            id: "o-que-e",
            titulo: "O que é o eNSP Pro",
            blocos: [
              {
                tipo: "texto",
                html: "O eNSP Pro é o simulador de dispositivos da linha de produtos de comunicação de dados da Huawei, para treinar e praticar a CLI. Segundo a Huawei, existe em duas edições:"
              },
              {
                tipo: "lista",
                itens: [
                  "<strong>Cloud</strong>: sem instalação; parceiros certificados reservam o laboratório pela página “Online Simulator” da comunidade O3.",
                  "<strong>Standalone</strong>: imagem de máquina virtual para PC local com Windows (<code>…_Software_X8664_release.tar.gz</code>) ou Linux (<code>…_Software_X8664_release.qcow2</code>).",
                  "O download é liberado para parceiros Huawei aprovados (página “Software Download” do eNSP Pro no suporte Huawei)."
                ]
              },
              {
                tipo: "alerta",
                html: "Requisitos de hardware (CPU, memória, disco) não aparecem no Lab Guide nem na página da Huawei consultada: veja a seção “Software Installation” da documentação do produto (a confirmar na sua versão)."
              }
            ]
          },
          {
            id: "acesso",
            titulo: "Acessar e fazer login",
            blocos: [
              {
                tipo: "lista",
                itens: [
                  "Instale a edição standalone seguindo a seção “Software Installation” da documentação ou o vídeo de instalação.",
                  "Abra no navegador (a Huawei recomenda o Google Chrome): no Windows, <code>https://192.168.X.X:8443</code>; no Linux, <code>https://ip-address:physical-port</code>.",
                  "Clique em <strong>Login</strong> no canto superior direito e entre com sua conta Uniportal.",
                  "No primeiro acesso, leia e aceite o contrato de licença e a política de privacidade."
                ],
                ordenada: true
              }
            ]
          },
          {
            id: "sandbox",
            titulo: "Criar a topologia (sandbox)",
            blocos: [
              {
                tipo: "texto",
                html: "No eNSP Pro, a topologia fica num <strong>sandbox</strong>, que guarda todos os dados da simulação. Você pode criar um novo ou importar um arquivo de sandbox existente."
              },
              {
                tipo: "lista",
                itens: [
                  "Crie um sandbox para cada lab (sugestão: o nome do lab).",
                  "Adicione os dispositivos do lab (ENSP-AR, ENSP-LSW, ENSP-AC, ENSP-AP, STA) e renomeie-os como no Lab Guide (R1, S1, Core1...).",
                  "Ligue os cabos entre as interfaces indicadas na topologia de cada guia. Você também pode adicionar textos e figuras ao sandbox."
                ],
                ordenada: true
              },
              {
                tipo: "alerta",
                html: "A Huawei só diz que no sandbox é possível “adicionar e conectar dispositivos e terminais”; os nomes exatos de menus, botões e do tipo de cabo não estão no material: a confirmar na sua versão (veja “Device Operation and Maintenance” na documentação do eNSP Pro)."
              }
            ]
          },
          {
            id: "iniciar",
            titulo: "Iniciar os dispositivos e entrar na CLI",
            blocos: [
              {
                tipo: "lista",
                itens: [
                  "Inicie os dispositivos: o Lab Guide indica <strong>clicar com o botão direito no dispositivo e clicar em Start</strong>.",
                  "Abra a CLI do dispositivo (login pela porta console). A forma exata de abrir o terminal: a confirmar na sua versão.",
                  "No primeiro login em ENSP-LSW, ENSP-AR e ENSP-AC é preciso criar uma senha de 8 a 16 caracteres (os labs usam <code>Huawei@123</code>)."
                ],
                ordenada: true
              },
              {
                tipo: "codigo",
                titulo: "Primeiro login",
                codigo: `Please configure the login password (8-16)
Enter Password: Huawei@123
Confirm Password: Huawei@123
Info: Save the password now. Please wait for a moment.`
              },
              {
                tipo: "alerta",
                html: "MACs, ESNs e IPs obtidos por DHCP mostrados no Lab Guide são dinâmicos: os seus serão diferentes. Os resultados de STP também mudam com os MACs."
              }
            ]
          },
          {
            id: "salvar",
            titulo: "Salvar o trabalho",
            blocos: [
              {
                tipo: "lista",
                itens: [
                  "Na CLI de cada dispositivo, salve a configuração com <code>save</code> (visão de usuário).",
                  "No eNSP Pro, <strong>exporte o arquivo do sandbox</strong>: ele inclui dispositivos, figuras, textos, cabos e configurações, mas não os pacotes capturados.",
                  "Também é possível exportar o arquivo de configuração de um dispositivo, ou importá-lo antes de iniciar o dispositivo."
                ]
              },
              {
                tipo: "codigo",
                titulo: "Salvar na CLI",
                codigo: `<HUAWEI> save
Warning: The current configuration will be written to the device. Continue? [Y/N] : y`
              }
            ]
          },
          {
            id: "suporte",
            titulo: "Labs suportados no simulador",
            blocos: [
              { tipo: "texto", html: "Tabela de compatibilidade do Lab Guide (ambiente real x simulador):" },
              {
                tipo: "tabela",
                cabecalho: ["Lab", "Simulador"],
                linhas: [
                  ["1 a 14, 16 e 17", "Suportados"],
                  ["2 VLAN", "Suportado, exceto VLAN por endereço MAC"],
                  ["15 Programação e automação", "Não suportado (o lab foi omitido no guia do eNSP Pro)"]
                ]
              },
              {
                tipo: "alerta",
                html: "A tabela extraída do PDF está desalinhada e mostra “Not Supported” na linha do lab 11; o próprio lab 15 diz que é o único não executável no eNSP Pro, e o lab 11 tem procedimento completo no simulador. Considere o 15 como o não suportado."
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "lista",
            itens: [
              "O dispositivo inicia e pede a criação da senha no primeiro login.",
              "O prompt <code>&lt;HUAWEI&gt;</code> aparece após o login.",
              "O arquivo de sandbox exportado reabre com a mesma topologia."
            ]
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "O dispositivo não volta depois de <code>reboot</code>: o Lab Guide manda esperar cerca de 10 minutos; se não reiniciar, clique com o botão direito e em <strong>Start</strong>.",
              "Senha recusada no primeiro login: use 8 a 16 caracteres.",
              "Resultados diferentes do guia (MAC, root bridge, IP por DHCP): esperado, os valores são dinâmicos."
            ]
          }
        ]
      },
      {
        id: "lab01",
        titulo: "Lab 1 — Operações básicas em dispositivos Huawei",
        nivel: "Básico",
        cap: "cap03",
        objetivo: "Entender as visões de comando, os comandos comuns, a ajuda online, o <code>undo</code>, as teclas de atalho, e salvar, comparar e escolher o arquivo de configuração do Huawei YunShan OS.",
        topologia: [
          { tipo: "texto", html: "Um único roteador <strong>ENSP-AR</strong>, novo e sem configuração." }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Login pela console e senha",
            blocos: [
              { tipo: "texto", html: "Inicie o roteador, abra a CLI e defina a senha de login." },
              {
                tipo: "codigo",
                titulo: "Primeiro login",
                codigo: `Please configure the login password (8-16)
Enter Password: Huawei@123
Confirm Password: Huawei@123`
              }
            ]
          },
          {
            id: "p2",
            titulo: "Informações do dispositivo",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Versão",
                codigo: `<HUAWEI> display version`
              },
              {
                tipo: "texto",
                html: "A saída mostra o Huawei YunShan OS, o modelo (AR6700), a versão de software e o tempo de funcionamento."
              },
              {
                tipo: "alerta",
                html: "O texto do Lab Guide diz V600R024C00SPC100, mas a saída mostrada é V600R024C10SPC100. Vale o que aparecer no seu dispositivo."
              }
            ]
          },
          {
            id: "p3",
            titulo: "Configuração básica, ajuda e undo",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Nome e interface",
                codigo: `<HUAWEI> system-view
[HUAWEI] sysname Datacom-Router
[Datacom-Router] interface GE 0/0/1
[Datacom-Router-GE0/0/1] undo portswitch
[Datacom-Router-GE0/0/1] ip address 192.168.1.1 24
[Datacom-Router-GE0/0/1] display this
[Datacom-Router-GE0/0/1] quit`
              },
              {
                tipo: "codigo",
                titulo: "Ajuda online e Tab",
                codigo: `[Datacom-Router] inter            //Press Tab to complete the command.
[Datacom-Router-GE0/0/1] i?       //all keywords starting with i
[Datacom-Router-GE0/0/1] ip ?     //keywords that follow ip
[Datacom-Router-GE0/0/1] ip address 192.168.1.1 24 ?   //<cr>: press Enter to run`
              },
              {
                tipo: "codigo",
                titulo: "Mover o IP para GE0/0/2 com undo",
                codigo: `[Datacom-Router] interface GE 0/0/1
[Datacom-Router-GE0/0/1] undo ip address
[Datacom-Router-GE0/0/1] quit
[Datacom-Router] interface GE 0/0/2
[Datacom-Router-GE0/0/2] ip address 192.168.1.1 24
[Datacom-Router-GE0/0/2] quit
[Datacom-Router] display current-configuration`
              },
              {
                tipo: "lista",
                itens: [
                  "No ENSP-AR, GE0/0/1 já é L3 por padrão; <code>undo portswitch</code> garante o modo L3 (<code>portswitch</code> muda para L2).",
                  "Remova o IP de GE0/0/1 antes de usá-lo em GE0/0/2, senão há conflito.",
                  "Abreviações valem se forem únicas: <code>dis this</code>, <code>dis cu</code>, <code>d cu</code>.",
                  "Em <code>---- More ----</code>: espaço = próxima tela, Enter = próxima linha, Ctrl+C/Ctrl+Z = parar."
                ]
              }
            ]
          },
          {
            id: "p4",
            titulo: "Salvar e comparar",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Salvar",
                codigo: `[Datacom-Router] quit
<Datacom-Router> save
Warning: The current configuration will be written to the device. Continue? [Y/N] : y
<Datacom-Router> compare configuration`
              },
              { tipo: "texto", html: "<code>return</code> ou Ctrl+Z voltam à visão de usuário de qualquer visão." }
            ]
          },
          {
            id: "p5",
            titulo: "Sistema de arquivos e arquivo de inicialização",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Arquivo de configuração",
                codigo: `<Datacom-Router> save test.cfg
<Datacom-Router> dir
<Datacom-Router> startup saved-configuration test.cfg
<Datacom-Router> display startup
<Datacom-Router> reset saved-configuration`
              }
            ]
          },
          {
            id: "p6",
            titulo: "Reiniciar",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Reboot",
                codigo: `<Datacom-Router> reboot
Warning: The current configuration will be saved to the next startup saved-configuration file. Continue? [Y/N]: y
Warning: The system will reboot. Continue? [Y/N]: y`
              },
              { tipo: "texto", html: "Espere cerca de 10 minutos e entre com a senha." }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Saídas esperadas",
            codigo: `<Datacom-Router> compare configuration
Info: The current configuration is the same as the next startup configuration file.

<Datacom-Router> display startup
Next startup saved-configuration file: flash:/test.cfg`
          },
          {
            tipo: "texto",
            html: "Quiz do lab: a configuração continua após o <code>reset saved-configuration</code> porque você confirmou salvar antes do <code>reboot</code> (Y no primeiro aviso)."
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Erro ao configurar o IP em GE0/0/2: o mesmo IP ainda está em GE0/0/1 (use <code>undo ip address</code>).",
              "Comando “não encontrado”: confira a visão (prompt &lt;&gt; = usuário, [ ] = sistema/interface).",
              "<code>startup saved-configuration</code> avisa que o arquivo pode ser sobrescrito em 30 minutos porque o auto-save está ativo."
            ]
          }
        ]
      },
      {
        id: "lab02",
        titulo: "Lab 2 — Configuração de VLAN",
        nivel: "Básico",
        cap: "cap05",
        objetivo: "Criar VLANs, configurar interfaces access, trunk e hybrid, fazer atribuição de VLAN por interface e consultar a tabela MAC e as VLANs.",
        topologia: [
          {
            tipo: "texto",
            html: "R1 (ENSP-AR) simula um PC especial; S1 e S2 (ENSP-LSW) são os switches; S3 e S4 (ENSP-LSW) simulam terminais com interfaces L3. Ligações (deduzidas dos comandos):"
          },
          {
            tipo: "tabela",
            cabecalho: ["Ligação", "Uso"],
            linhas: [
              ["S1 GE1/0/2 — S2 GE1/0/2", "Trunk (VLANs 3 e 10)"],
              ["S1 GE1/0/5 — S3 GE1/0/1", "Access VLAN 3; S3 = 192.168.1.3/24"],
              ["S2 GE1/0/1 — R1 GE0/0/2", "VLAN 10 (depois hybrid); R1 = 192.168.1.251/24"],
              ["S2 GE1/0/6 — S4 GE1/0/2", "Access VLAN 3 (depois hybrid); S4 = 192.168.1.4/24"]
            ]
          },
          { tipo: "alerta", html: "O simulador não suporta VLAN por endereço MAC (só por interface)." }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Nomes e interfaces L3 dos “terminais”",
            blocos: [
              {
                tipo: "texto",
                html: "Configure os nomes (<code>sysname</code>) de R1, S1 a S4. Em S3 e S4, passe as interfaces para L3:"
              },
              {
                tipo: "codigo",
                titulo: "S3 e S4",
                codigo: `[S3] interface GE 1/0/1
[S3-GE1/0/1] undo portswitch
[S3-GE1/0/1] quit
[S4] interface GE 1/0/2
[S4-GE1/0/2] undo portswitch
[S4-GE1/0/2] quit`
              }
            ]
          },
          {
            id: "p2",
            titulo: "IPs e teste inicial",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Endereços",
                codigo: `[R1] interface GE0/0/2
[R1-GE0/0/2] ip address 192.168.1.251 24
[R1-GE0/0/2] quit
[S3] interface GE1/0/1
[S3-GE1/0/1] ip address 192.168.1.3 24
[S3-GE1/0/1] quit
[S4] interface GE1/0/2
[S4-GE1/0/2] ip address 192.168.1.4 24
[S4-GE1/0/2] quit`
              },
              {
                tipo: "codigo",
                titulo: "Testes",
                codigo: `[R1] ping 192.168.1.3
[R1] ping 192.168.1.4
[R1] display arp
[S2] display mac-address
<S2> reset mac-address`
              },
              { tipo: "texto", html: "Os pings funcionam: todas as interfaces ainda estão na VLAN 1." }
            ]
          },
          {
            id: "p3",
            titulo: "Criar VLANs",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1 e S2",
                codigo: `[S1] vlan batch 3 10
[S2] vlan batch 3 10`
              }
            ]
          },
          {
            id: "p4",
            titulo: "Interfaces access e trunk",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Access",
                codigo: `[S1] interface GE 1/0/5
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
[S2-GE1/0/6] quit`
              },
              {
                tipo: "codigo",
                titulo: "Trunk entre S1 e S2",
                codigo: `[S1] interface GE1/0/2
[S1-GE1/0/2] port link-type trunk
[S1-GE1/0/2] port trunk allow-pass vlan 3 10
[S1-GE1/0/2] undo port trunk allow-pass vlan 1
[S1-GE1/0/2] quit
[S2] interface GE1/0/2
[S2-GE1/0/2] port link-type trunk
[S2-GE1/0/2] port trunk allow-pass vlan 3 10
[S2-GE1/0/2] undo port trunk allow-pass vlan 1
[S2-GE1/0/2] quit`
              },
              {
                tipo: "codigo",
                titulo: "Teste em S4",
                codigo: `[S4] ping 192.168.1.3       //Reply (same VLAN 3)
[S4] ping 192.168.1.251     //Request time out (R1 is in VLAN 10)
<S4> reset arp all
<R1> reset arp all`
              }
            ]
          },
          {
            id: "p5",
            titulo: "GE1/0/1 de S2 como hybrid",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Hybrid para R1",
                codigo: `[S2] interface GE 1/0/1
[S2-GE1/0/1] port link-type hybrid
[S2-GE1/0/1] port hybrid pvid vlan 10
[S2-GE1/0/1] port hybrid untagged vlan 3 10
[S2-GE1/0/1] quit`
              },
              {
                tipo: "texto",
                html: "O ping de S4 para R1 ainda falha: a requisição ARP chega a R1 (sai sem tag da VLAN 3), mas a resposta de R1 entra com tag da VLAN 10 e não volta a S4 (VLAN 3). Em <code>display arp</code>, R1 já aprendeu o MAC de S4."
              }
            ]
          },
          {
            id: "p6",
            titulo: "GE1/0/6 de S2 como hybrid",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Hybrid para S4",
                codigo: `[S2] interface GE 1/0/6
[S2-GE1/0/6] port link-type hybrid
[S2-GE1/0/6] port hybrid pvid vlan 3
[S2-GE1/0/6] port hybrid untagged vlan 3 10
[S2-GE1/0/6] quit`
              }
            ]
          },
          {
            id: "p7",
            titulo: "Consultar as VLANs",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Consulta",
                codigo: `[S1] display vlan
[S2] display vlan
[S1] display mac-address
[S2] display mac-address`
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Resultado esperado",
            codigo: `<S4> ping 192.168.1.3       //Reply from 192.168.1.3
<S4> ping 192.168.1.251     //Reply from 192.168.1.251
<R1> ping 192.168.1.3       //Request time out`
          },
          {
            tipo: "texto",
            html: "Quiz do lab: para R1 e S3 se falarem, mude GE1/0/5 de S1 para hybrid e envie a VLAN 10 sem tag."
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Esqueceu o <code>undo portswitch</code> em S3/S4: o IP não pode ser configurado numa interface L2.",
              "Trunk sem <code>allow-pass</code> para 3 e 10: nenhuma das VLANs passa entre S1 e S2.",
              "Ping falha por ARP antigo: limpe com <code>reset arp all</code> antes de testar."
            ]
          }
        ]
      },
      {
        id: "lab03",
        titulo: "Lab 3 — Configuração de spanning tree",
        nivel: "Intermediário",
        cap: "cap06",
        objetivo: "Ativar STP/RSTP, mudar o modo, controlar a eleição da ponte raiz com prioridades, controlar o papel das portas com o custo e configurar portas de borda.",
        topologia: [
          {
            tipo: "texto",
            html: "Quatro switches ENSP-LSW (S1 a S4) com links redundantes, incluindo dois links entre S1 e S2. Pelos comandos, S4 usa GE1/0/1 e GE1/0/4, e S3 tem GE1/0/5 a GE1/0/10 ligadas só a terminais. Confira as ligações na figura 3-1 do Lab Guide."
          },
          {
            tipo: "alerta",
            html: "O resultado do STP depende dos MACs dos switches, que mudam em cada ambiente: a raiz e as portas bloqueadas podem não ser as do guia."
          }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Ativar STP no modo STP",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Todos os switches",
                codigo: `[S1] stp enable
[S1] stp mode stp
[S2] stp mode stp
[S3] stp mode stp
[S4] stp mode stp`
              },
              {
                tipo: "codigo",
                titulo: "Consulta",
                codigo: `[S1] display stp
[S1] display stp brief`
              },
              {
                tipo: "texto",
                html: "Por padrão o STP já está ativo e o modo é MSTP. Anote a raiz (“This bridge is the root”) e as portas ROOT, DESI e ALTE."
              }
            ]
          },
          {
            id: "p2",
            titulo: "S1 raiz, S2 raiz secundária",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Prioridades",
                codigo: `[S1] stp root primary
[S2] stp root secondary
[S1] display stp`
              },
              {
                tipo: "texto",
                html: "Com <code>stp root primary</code> a prioridade vira 0; com <code>secondary</code>, 4096 (não podem ser alteradas)."
              }
            ]
          },
          {
            id: "p3",
            titulo: "GE1/0/1 de S4 como porta raiz",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Custo",
                codigo: `[S4] interface GE 1/0/4
[S4-GE1/0/4] stp cost 50000
[S4-GE1/0/4] quit
[S4] display stp brief
[S4] display stp`
              }
            ]
          },
          {
            id: "p4",
            titulo: "Mudar para RSTP",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Todos os switches",
                codigo: `[S1] stp mode rstp
[S2] stp mode rstp
[S3] stp mode rstp
[S4] stp mode rstp`
              }
            ]
          },
          {
            id: "p5",
            titulo: "Portas de borda em S3",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Port group",
                codigo: `[S3] interface range GE 1/0/5 to GE 1/0/10
[S3-port-group] stp edged-port enable`
              },
              {
                tipo: "texto",
                html: "Se uma porta de borda receber BPDU, ela deixa de ser borda e o spanning tree é recalculado."
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Saídas esperadas",
            codigo: `[S1] display stp
Mode :RSTP
CIST Bridge :0.xxxx-xxxx-xxxx
CIST Root/ERPC :0.xxxx-xxxx-xxxx / 0 (This bridge is the root)

[S4] display stp
CIST Root/ERPC :0.xxxx-xxxx-xxxx / 40000
CIST RootPortId :128.1 (GE1/0/1)`
          },
          {
            tipo: "lista",
            itens: [
              "Identifique a raiz e os papéis das portas no seu ambiente.",
              "Desligue uma porta qualquer e confirme que o tráfego chega a todos os switches pelos links de backup.",
              "Quiz do lab: os dois links entre S1 e S2 não podem encaminhar ao mesmo tempo, senão há loop."
            ]
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Raiz diferente do guia antes do passo 2: normal, depende dos MACs.",
              "Na configuração de referência os comandos aparecem como <code>stp instance 0 root primary</code> e <code>stp instance 0 cost 50000</code>: é a forma salva dos comandos digitados.",
              "Modo STP e RSTP misturados entre switches atrasam a convergência: mude todos."
            ]
          }
        ]
      },
      {
        id: "lab04",
        titulo: "Lab 4 — Agregação de links Ethernet",
        nivel: "Intermediário",
        cap: "cap07",
        objetivo: "Configurar agregação manual e LACP estático, escolher os links ativos com prioridades, definir limites de links ativos, preempção e modo de balanceamento.",
        topologia: [
          { tipo: "texto", html: "S1 e S2 (ENSP-LSW) ligados por três links: GE1/0/2, GE1/0/3 e GE1/0/4 em cada lado." }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Agregação manual",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1 (interface por interface)",
                codigo: `[S1] interface Eth-Trunk 1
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
[S1-GE1/0/4] quit`
              },
              {
                tipo: "codigo",
                titulo: "S2 (em lote)",
                codigo: `[S2] interface Eth-Trunk 1
[S2-Eth-Trunk1] trunkport GE 1/0/2 to 1/0/4
[S2-Eth-Trunk1] quit
[S1] display eth-trunk 1`
              },
              { tipo: "texto", html: "Working Mode Normal = manual; Static = LACP estático; Dynamic = LACP dinâmico." }
            ]
          },
          {
            id: "p2",
            titulo: "LACP estático",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1 e S2",
                codigo: `[S1] interface Eth-Trunk 1
[S1-Eth-Trunk1] undo trunkport GE 1/0/2 to 1/0/4
[S1-Eth-Trunk1] mode lacp-static
[S1-Eth-Trunk1] trunkport GE 1/0/2 to 1/0/4
[S1-Eth-Trunk1] quit
[S2] interface Eth-Trunk 1
[S2-Eth-Trunk1] undo trunkport GE 1/0/2 to 1/0/4
[S2-Eth-Trunk1] mode lacp-static
[S2-Eth-Trunk1] trunkport GE 1/0/2 to 1/0/4
[S2-Eth-Trunk1] quit`
              },
              { tipo: "texto", html: "Antes de mudar o modo, o Eth-Trunk precisa estar sem membros." }
            ]
          },
          {
            id: "p3",
            titulo: "Links ativos, limites e preempção",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1 como Actor",
                codigo: `[S1] lacp priority 100
[S1] interface GE 1/0/2
[S1-GE1/0/2] lacp priority 40000
[S1-GE1/0/2] quit
[S1] interface Eth-Trunk 1
[S1-Eth-Trunk1] lacp max active-linknumber 2
[S1-Eth-Trunk1] least active-linknumber 2
[S1-Eth-Trunk1] lacp preempt enable
[S1-Eth-Trunk1] quit`
              },
              {
                tipo: "codigo",
                titulo: "Simular falhas",
                codigo: `[S1] interface GE 1/0/4
[S1-GE1/0/4] shutdown
[S1-GE1/0/4] quit
[S1] display eth-trunk 1
[S1] interface GE 1/0/3
[S1-GE1/0/3] shutdown
[S1-GE1/0/3] quit
[S1] display eth-trunk 1`
              },
              {
                tipo: "texto",
                html: "Menor valor = maior prioridade (padrão 32768). Com GE1/0/4 desligada, GE1/0/2 assume. Com GE1/0/3 também desligada sobra 1 link ativo (&lt; 2) e o Eth-Trunk cai; GE1/0/2 fica Up mas Unselect."
              }
            ]
          },
          {
            id: "p4",
            titulo: "Modo de balanceamento",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Religar e mudar para dst-ip",
                codigo: `[S1] interface GE 1/0/3
[S1-GE1/0/3] undo shutdown
[S1-GE1/0/3] quit
[S1] interface GE 1/0/4
[S1-GE1/0/4] undo shutdown
[S1-GE1/0/4] quit
[S1] display eth-trunk 1
[S1] interface Eth-Trunk 1
[S1-Eth-Trunk1] load-balance dst-ip
[S1-Eth-Trunk1] quit`
              },
              {
                tipo: "texto",
                html: "Espere uns 30 segundos antes de conferir: com a preempção, GE1/0/3 e GE1/0/4 voltam a ser ativas."
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Saída esperada (modo manual)",
            codigo: `[S1] display eth-trunk 1
Eth-Trunk1's state information is:
Working Mode: Normal Hash Arithmetic: src-dst-ip
Operating Status: up Number of Up Ports in Trunk: 3`
          },
          {
            tipo: "texto",
            html: "Quiz do lab: <code>least active-linknumber</code> deve ser menor ou igual a <code>lacp max active-linknumber</code>."
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Erro ao mudar o modo: ainda há interfaces membro (use <code>undo trunkport</code>).",
              "Só um lado no Eth-Trunk: o outro lado também precisa adicionar as interfaces.",
              "Uma interface só pode estar em um Eth-Trunk; um Eth-Trunk não pode ser membro de outro."
            ]
          }
        ]
      },
      {
        id: "lab05",
        titulo: "Lab 5 — Rotas diretas e comunicação entre VLANs",
        nivel: "Intermediário",
        cap: "cap09",
        objetivo: "Usar subinterfaces de terminação dot1q e interfaces VLANIF para comunicação entre VLANs, e entender esse encaminhamento.",
        topologia: [
          {
            tipo: "tabela",
            cabecalho: ["Ligação", "Uso"],
            linhas: [
              ["R1 GE0/0/1 — S1 GE1/0/1", "Trunk (VLANs 2 e 3) para as subinterfaces"],
              ["S1 GE1/0/5 — S3 GE1/0/1", "VLAN 2; S3 = 192.168.2.1/24, gateway .254"],
              ["S1 GE1/0/6 — S4 GE1/0/1", "VLAN 3; S4 = 192.168.3.1/24, gateway .254"]
            ]
          },
          { tipo: "texto", html: "R1 é ENSP-AR; S1, S3 e S4 são ENSP-LSW (S3 e S4 simulam terminais)." }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Terminais e VLANs",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S3 e S4",
                codigo: `<S3> system-view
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
[S4] ip route-static 0.0.0.0 0 192.168.3.254`
              },
              {
                tipo: "codigo",
                titulo: "S1",
                codigo: `[S1] vlan batch 2 3
[S1] interface GE 1/0/5
[S1-GE1/0/5] port link-type access
[S1-GE1/0/5] port default vlan 2
[S1-GE1/0/5] quit
[S1] interface GE 1/0/6
[S1-GE1/0/6] port link-type access
[S1-GE1/0/6] port default vlan 3
[S1-GE1/0/6] quit`
              },
              { tipo: "texto", html: "A rota padrão em S3/S4 equivale a configurar o gateway do terminal." }
            ]
          },
          {
            id: "p2",
            titulo: "Subinterfaces dot1q (router-on-a-stick)",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1 e R1",
                codigo: `[S1] interface GE 1/0/1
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
[R1-GE0/0/1.3] quit`
              },
              {
                tipo: "codigo",
                titulo: "Teste",
                codigo: `<S3> ping 192.168.3.1
<S3> tracert 192.168.3.1`
              },
              { tipo: "texto", html: "Recomenda-se usar o número da subinterface igual ao VLAN ID." }
            ]
          },
          {
            id: "p3",
            titulo: "Interfaces VLANIF",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Remover a etapa anterior",
                codigo: `[S1] interface GE 1/0/1
[S1-GE1/0/1] undo port trunk allow-pass vlan 2 3
[S1-GE1/0/1] quit
[R1] undo interface GE 0/0/1.2
[R1] undo interface GE 0/0/1.3`
              },
              {
                tipo: "codigo",
                titulo: "VLANIF em S1",
                codigo: `[S1] interface Vlanif 2
[S1-Vlanif2] ip address 192.168.2.254 24
[S1-Vlanif2] quit
[S1] interface Vlanif 3
[S1-Vlanif3] ip address 192.168.3.254 24
[S1-Vlanif3] quit`
              },
              { tipo: "texto", html: "A VLANIF só pode ser criada depois que a VLAN existe." }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Saída esperada",
            codigo: `<S3> tracert 192.168.3.1
 1 192.168.2.254 ...
 2 192.168.3.1 ...`
          },
          {
            tipo: "texto",
            html: "Quiz do lab: uma VLANIF fica Up quando qualquer interface física que deixa passar aquela VLAN está Up."
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Esqueceu a rota padrão em S3/S4: o ping para a outra VLAN não volta.",
              "VLANIF Down: nenhuma interface Up permite aquela VLAN.",
              "Subinterface sem <code>dot1q termination vid</code>: o tráfego com tag não é terminado."
            ]
          }
        ]
      },
//@en:fontes
      {
        titulo: "HCIA-Datacom V2.0 Lab Guide (eNSP Pro) — material/HCIA-Datacom-V2-0-Lab-Guide-ENSP-Pro.pdf",
        url: ""
      },
      {
        titulo: "Huawei Info-Finder: What Is eNSP Pro? How Do I Download and Install eNSP Pro?",
        url: "https://info.support.huawei.com/info-finder/encyclopedia/en/eNSP+Pro.html"
      },
      {
        titulo: "Huawei Enterprise Support: eNSP Pro (documentation and software download)",
        url: "https://support.huawei.com/enterprise/en/training-and-certification-service/ensp-pro-pid-260215817"
      },
//@en:guias
      {
        id: "intro",
        titulo: "Getting started with eNSP Pro",
        nivel: "Basic",
        cap: "cap03",
        objetivo: "Understand what eNSP Pro is, how to access it, build a topology (sandbox), connect and start devices, open the CLI and save your work, before starting the labs.",
        topologia: [
          {
            tipo: "texto",
            html: "The Lab Guide was written for the <strong>eNSP Pro V100R002C10SPC001</strong> simulator. The labs use these device types:"
          },
          {
            tipo: "tabela",
            cabecalho: ["Device in eNSP Pro", "Role in the labs", "Interfaces used"],
            linhas: [
              ["ENSP-AR", "Router (R1, R2...)", "GE0/0/x"],
              [
                "ENSP-LSW",
                "Switch (S1, S2..., Core1, ACC1...); also simulates terminals with interfaces in L3 mode",
                "GE1/0/x"
              ],
              ["ENSP-AC", "WLAN controller (WAC1)", "GE0/0/x"],
              ["ENSP-AP", "Access point (AP1)", "GE0/0/x"],
              ["STA / PC", "Terminals", "—"]
            ]
          },
          {
            tipo: "alerta",
            html: "Difference from the training material: the theory examples show interfaces such as GE0/0/0 and GE1/0/0; in the Lab Guide routers start at <strong>GE0/0/1</strong> and ENSP-LSW switches at <strong>GE1/0/1</strong>. Always follow the Lab Guide names in the simulator. The “Interfaces used” column was deduced from the lab commands (for the AC/AP, check your topology)."
          }
        ],
        passos: [
          {
            id: "o-que-e",
            titulo: "What eNSP Pro is",
            blocos: [
              {
                tipo: "texto",
                html: "eNSP Pro is the device simulator from Huawei’s data communication product line, used to train and practice the CLI. According to Huawei it comes in two editions:"
              },
              {
                tipo: "lista",
                itens: [
                  "<strong>Cloud</strong>: no installation; certified partners book the lab through the O3 Community “Online Simulator” page.",
                  "<strong>Standalone</strong>: a virtual machine image for a local PC running Windows (<code>…_Software_X8664_release.tar.gz</code>) or Linux (<code>…_Software_X8664_release.qcow2</code>).",
                  "The download is released to approved Huawei partners (eNSP Pro “Software Download” page on Huawei support)."
                ]
              },
              {
                tipo: "alerta",
                html: "Hardware requirements (CPU, memory, disk) are not in the Lab Guide or the Huawei page consulted: see the “Software Installation” section of the product documentation (to be confirmed in your version)."
              }
            ]
          },
          {
            id: "acesso",
            titulo: "Access and log in",
            blocos: [
              {
                tipo: "lista",
                itens: [
                  "Install the standalone edition following the “Software Installation” section of the documentation or the installation video.",
                  "Open it in a browser (Huawei recommends Google Chrome): on Windows, <code>https://192.168.X.X:8443</code>; on Linux, <code>https://ip-address:physical-port</code>.",
                  "Click <strong>Login</strong> in the upper right corner and sign in with your Uniportal account.",
                  "On first access, read and accept the license agreement and privacy policy."
                ],
                ordenada: true
              }
            ]
          },
          {
            id: "sandbox",
            titulo: "Build the topology (sandbox)",
            blocos: [
              {
                tipo: "texto",
                html: "In eNSP Pro the topology lives in a <strong>sandbox</strong>, which holds all the simulation data. You can create a new one or import an existing sandbox file."
              },
              {
                tipo: "lista",
                itens: [
                  "Create one sandbox per lab (suggestion: name it after the lab).",
                  "Add the lab devices (ENSP-AR, ENSP-LSW, ENSP-AC, ENSP-AP, STA) and rename them as in the Lab Guide (R1, S1, Core1...).",
                  "Connect the cables between the interfaces shown in each guide’s topology. You can also add text and graphics to the sandbox."
                ],
                ordenada: true
              },
              {
                tipo: "alerta",
                html: "Huawei only says that in the sandbox you can “add and connect devices and terminals”; the exact menu, button and cable type names are not in the material: to be confirmed in your version (see “Device Operation and Maintenance” in the eNSP Pro documentation)."
              }
            ]
          },
          {
            id: "iniciar",
            titulo: "Start the devices and open the CLI",
            blocos: [
              {
                tipo: "lista",
                itens: [
                  "Start the devices: the Lab Guide says to <strong>right-click the device and click Start</strong>.",
                  "Open the device CLI (console login). The exact way to open the terminal: to be confirmed in your version.",
                  "On the first login to ENSP-LSW, ENSP-AR and ENSP-AC you must create a password of 8 to 16 characters (the labs use <code>Huawei@123</code>)."
                ],
                ordenada: true
              },
              {
                tipo: "codigo",
                titulo: "First login",
                codigo: `Please configure the login password (8-16)
Enter Password: Huawei@123
Confirm Password: Huawei@123
Info: Save the password now. Please wait for a moment.`
              },
              {
                tipo: "alerta",
                html: "MACs, ESNs and DHCP-assigned IPs shown in the Lab Guide are dynamic: yours will differ. STP results also change with the MACs."
              }
            ]
          },
          {
            id: "salvar",
            titulo: "Save your work",
            blocos: [
              {
                tipo: "lista",
                itens: [
                  "In each device CLI, save the configuration with <code>save</code> (user view).",
                  "In eNSP Pro, <strong>export the sandbox file</strong>: it includes devices, graphics, text, cables and configurations, but not captured packets.",
                  "You can also export a device configuration file, or import one before starting the device."
                ]
              },
              {
                tipo: "codigo",
                titulo: "Save in the CLI",
                codigo: `<HUAWEI> save
Warning: The current configuration will be written to the device. Continue? [Y/N] : y`
              }
            ]
          },
          {
            id: "suporte",
            titulo: "Labs supported in the simulator",
            blocos: [
              { tipo: "texto", html: "Lab Guide compatibility table (real devices vs simulator):" },
              {
                tipo: "tabela",
                cabecalho: ["Lab", "Simulator"],
                linhas: [
                  ["1 to 14, 16 and 17", "Supported"],
                  ["2 VLAN", "Supported, except MAC address-based VLANs"],
                  ["15 Programming and automation", "Not supported (the lab is omitted in the eNSP Pro guide)"]
                ]
              },
              {
                tipo: "alerta",
                html: "The table extracted from the PDF is misaligned and shows “Not Supported” on the lab 11 row; lab 15 itself says it is the one that cannot be done in eNSP Pro, and lab 11 has a full simulator procedure. Treat lab 15 as the unsupported one."
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "lista",
            itens: [
              "The device starts and asks you to create the password on first login.",
              "The <code>&lt;HUAWEI&gt;</code> prompt appears after login.",
              "The exported sandbox file reopens with the same topology."
            ]
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "The device does not come back after <code>reboot</code>: the Lab Guide says to wait about 10 minutes; if it does not restart, right-click it and click <strong>Start</strong>.",
              "Password rejected on first login: use 8 to 16 characters.",
              "Results differ from the guide (MAC, root bridge, DHCP IP): expected, the values are dynamic."
            ]
          }
        ]
      },
      {
        id: "lab01",
        titulo: "Lab 1 — Basic operations on Huawei network devices",
        nivel: "Basic",
        cap: "cap03",
        objetivo: "Understand command views, common commands, online help, <code>undo</code>, shortcut keys, and saving, comparing and choosing the configuration file on Huawei YunShan OS.",
        topologia: [
          { tipo: "texto", html: "A single <strong>ENSP-AR</strong> router, new and unconfigured." }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Console login and password",
            blocos: [
              { tipo: "texto", html: "Start the router, open the CLI and set the login password." },
              {
                tipo: "codigo",
                titulo: "First login",
                codigo: `Please configure the login password (8-16)
Enter Password: Huawei@123
Confirm Password: Huawei@123`
              }
            ]
          },
          {
            id: "p2",
            titulo: "Device information",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Version",
                codigo: `<HUAWEI> display version`
              },
              {
                tipo: "texto",
                html: "The output shows Huawei YunShan OS, the model (AR6700), the software version and the uptime."
              },
              {
                tipo: "alerta",
                html: "The Lab Guide text says V600R024C00SPC100, but the output shown is V600R024C10SPC100. Go by what your device shows."
              }
            ]
          },
          {
            id: "p3",
            titulo: "Basic configuration, help and undo",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Name and interface",
                codigo: `<HUAWEI> system-view
[HUAWEI] sysname Datacom-Router
[Datacom-Router] interface GE 0/0/1
[Datacom-Router-GE0/0/1] undo portswitch
[Datacom-Router-GE0/0/1] ip address 192.168.1.1 24
[Datacom-Router-GE0/0/1] display this
[Datacom-Router-GE0/0/1] quit`
              },
              {
                tipo: "codigo",
                titulo: "Online help and Tab",
                codigo: `[Datacom-Router] inter            //Press Tab to complete the command.
[Datacom-Router-GE0/0/1] i?       //all keywords starting with i
[Datacom-Router-GE0/0/1] ip ?     //keywords that follow ip
[Datacom-Router-GE0/0/1] ip address 192.168.1.1 24 ?   //<cr>: press Enter to run`
              },
              {
                tipo: "codigo",
                titulo: "Move the IP to GE0/0/2 with undo",
                codigo: `[Datacom-Router] interface GE 0/0/1
[Datacom-Router-GE0/0/1] undo ip address
[Datacom-Router-GE0/0/1] quit
[Datacom-Router] interface GE 0/0/2
[Datacom-Router-GE0/0/2] ip address 192.168.1.1 24
[Datacom-Router-GE0/0/2] quit
[Datacom-Router] display current-configuration`
              },
              {
                tipo: "lista",
                itens: [
                  "On ENSP-AR, GE0/0/1 is already L3 by default; <code>undo portswitch</code> ensures L3 mode (<code>portswitch</code> switches to L2).",
                  "Remove the IP from GE0/0/1 before using it on GE0/0/2, or there is a conflict.",
                  "Abbreviations work if unique: <code>dis this</code>, <code>dis cu</code>, <code>d cu</code>.",
                  "At <code>---- More ----</code>: space = next screen, Enter = next line, Ctrl+C/Ctrl+Z = stop."
                ]
              }
            ]
          },
          {
            id: "p4",
            titulo: "Save and compare",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Save",
                codigo: `[Datacom-Router] quit
<Datacom-Router> save
Warning: The current configuration will be written to the device. Continue? [Y/N] : y
<Datacom-Router> compare configuration`
              },
              { tipo: "texto", html: "<code>return</code> or Ctrl+Z return to the user view from any view." }
            ]
          },
          {
            id: "p5",
            titulo: "File system and startup file",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Configuration file",
                codigo: `<Datacom-Router> save test.cfg
<Datacom-Router> dir
<Datacom-Router> startup saved-configuration test.cfg
<Datacom-Router> display startup
<Datacom-Router> reset saved-configuration`
              }
            ]
          },
          {
            id: "p6",
            titulo: "Restart",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Reboot",
                codigo: `<Datacom-Router> reboot
Warning: The current configuration will be saved to the next startup saved-configuration file. Continue? [Y/N]: y
Warning: The system will reboot. Continue? [Y/N]: y`
              },
              { tipo: "texto", html: "Wait about 10 minutes and log in with the password." }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Expected output",
            codigo: `<Datacom-Router> compare configuration
Info: The current configuration is the same as the next startup configuration file.

<Datacom-Router> display startup
Next startup saved-configuration file: flash:/test.cfg`
          },
          {
            tipo: "texto",
            html: "Lab quiz: the configuration survives <code>reset saved-configuration</code> because you confirmed saving before <code>reboot</code> (Y at the first prompt)."
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Error setting the IP on GE0/0/2: the same IP is still on GE0/0/1 (use <code>undo ip address</code>).",
              "Command “not found”: check the view (prompt &lt;&gt; = user, [ ] = system/interface).",
              "<code>startup saved-configuration</code> warns the file may be overwritten 30 minutes later because auto-save is enabled."
            ]
          }
        ]
      },
      {
        id: "lab02",
        titulo: "Lab 2 — VLAN configuration",
        nivel: "Basic",
        cap: "cap05",
        objetivo: "Create VLANs, configure access, trunk and hybrid interfaces, assign VLANs by interface and check the MAC table and VLANs.",
        topologia: [
          {
            tipo: "texto",
            html: "R1 (ENSP-AR) simulates a special PC; S1 and S2 (ENSP-LSW) are the switches; S3 and S4 (ENSP-LSW) simulate terminals with L3 interfaces. Links (deduced from the commands):"
          },
          {
            tipo: "tabela",
            cabecalho: ["Link", "Use"],
            linhas: [
              ["S1 GE1/0/2 — S2 GE1/0/2", "Trunk (VLANs 3 and 10)"],
              ["S1 GE1/0/5 — S3 GE1/0/1", "Access VLAN 3; S3 = 192.168.1.3/24"],
              ["S2 GE1/0/1 — R1 GE0/0/2", "VLAN 10 (later hybrid); R1 = 192.168.1.251/24"],
              ["S2 GE1/0/6 — S4 GE1/0/2", "Access VLAN 3 (later hybrid); S4 = 192.168.1.4/24"]
            ]
          },
          { tipo: "alerta", html: "The simulator does not support MAC address-based VLANs (interface-based only)." }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Names and L3 interfaces of the “terminals”",
            blocos: [
              {
                tipo: "texto",
                html: "Set the names (<code>sysname</code>) of R1, S1 to S4. On S3 and S4, change the interfaces to L3:"
              },
              {
                tipo: "codigo",
                titulo: "S3 and S4",
                codigo: `[S3] interface GE 1/0/1
[S3-GE1/0/1] undo portswitch
[S3-GE1/0/1] quit
[S4] interface GE 1/0/2
[S4-GE1/0/2] undo portswitch
[S4-GE1/0/2] quit`
              }
            ]
          },
          {
            id: "p2",
            titulo: "IPs and initial test",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Addresses",
                codigo: `[R1] interface GE0/0/2
[R1-GE0/0/2] ip address 192.168.1.251 24
[R1-GE0/0/2] quit
[S3] interface GE1/0/1
[S3-GE1/0/1] ip address 192.168.1.3 24
[S3-GE1/0/1] quit
[S4] interface GE1/0/2
[S4-GE1/0/2] ip address 192.168.1.4 24
[S4-GE1/0/2] quit`
              },
              {
                tipo: "codigo",
                titulo: "Tests",
                codigo: `[R1] ping 192.168.1.3
[R1] ping 192.168.1.4
[R1] display arp
[S2] display mac-address
<S2> reset mac-address`
              },
              { tipo: "texto", html: "The pings work: all interfaces are still in VLAN 1." }
            ]
          },
          {
            id: "p3",
            titulo: "Create VLANs",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1 and S2",
                codigo: `[S1] vlan batch 3 10
[S2] vlan batch 3 10`
              }
            ]
          },
          {
            id: "p4",
            titulo: "Access and trunk interfaces",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Access",
                codigo: `[S1] interface GE 1/0/5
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
[S2-GE1/0/6] quit`
              },
              {
                tipo: "codigo",
                titulo: "Trunk between S1 and S2",
                codigo: `[S1] interface GE1/0/2
[S1-GE1/0/2] port link-type trunk
[S1-GE1/0/2] port trunk allow-pass vlan 3 10
[S1-GE1/0/2] undo port trunk allow-pass vlan 1
[S1-GE1/0/2] quit
[S2] interface GE1/0/2
[S2-GE1/0/2] port link-type trunk
[S2-GE1/0/2] port trunk allow-pass vlan 3 10
[S2-GE1/0/2] undo port trunk allow-pass vlan 1
[S2-GE1/0/2] quit`
              },
              {
                tipo: "codigo",
                titulo: "Test on S4",
                codigo: `[S4] ping 192.168.1.3       //Reply (same VLAN 3)
[S4] ping 192.168.1.251     //Request time out (R1 is in VLAN 10)
<S4> reset arp all
<R1> reset arp all`
              }
            ]
          },
          {
            id: "p5",
            titulo: "S2 GE1/0/1 as hybrid",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Hybrid toward R1",
                codigo: `[S2] interface GE 1/0/1
[S2-GE1/0/1] port link-type hybrid
[S2-GE1/0/1] port hybrid pvid vlan 10
[S2-GE1/0/1] port hybrid untagged vlan 3 10
[S2-GE1/0/1] quit`
              },
              {
                tipo: "texto",
                html: "The ping from S4 to R1 still fails: the ARP request reaches R1 (leaves VLAN 3 untagged), but R1’s reply gets the VLAN 10 tag and does not reach S4 (VLAN 3). In <code>display arp</code>, R1 has already learned S4’s MAC."
              }
            ]
          },
          {
            id: "p6",
            titulo: "S2 GE1/0/6 as hybrid",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Hybrid toward S4",
                codigo: `[S2] interface GE 1/0/6
[S2-GE1/0/6] port link-type hybrid
[S2-GE1/0/6] port hybrid pvid vlan 3
[S2-GE1/0/6] port hybrid untagged vlan 3 10
[S2-GE1/0/6] quit`
              }
            ]
          },
          {
            id: "p7",
            titulo: "Check the VLANs",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Check",
                codigo: `[S1] display vlan
[S2] display vlan
[S1] display mac-address
[S2] display mac-address`
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Expected result",
            codigo: `<S4> ping 192.168.1.3       //Reply from 192.168.1.3
<S4> ping 192.168.1.251     //Reply from 192.168.1.251
<R1> ping 192.168.1.3       //Request time out`
          },
          {
            tipo: "texto",
            html: "Lab quiz: for R1 and S3 to talk, change S1 GE1/0/5 to hybrid and send VLAN 10 untagged."
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Forgot <code>undo portswitch</code> on S3/S4: the IP cannot be set on an L2 interface.",
              "Trunk without <code>allow-pass</code> for 3 and 10: neither VLAN crosses between S1 and S2.",
              "Ping fails due to old ARP entries: clear them with <code>reset arp all</code> before testing."
            ]
          }
        ]
      },
      {
        id: "lab03",
        titulo: "Lab 3 — Spanning tree protocol configuration",
        nivel: "Intermediate",
        cap: "cap06",
        objetivo: "Enable STP/RSTP, change the mode, control root bridge election with priorities, control port roles with cost and configure edge ports.",
        topologia: [
          {
            tipo: "texto",
            html: "Four ENSP-LSW switches (S1 to S4) with redundant links, including two links between S1 and S2. From the commands, S4 uses GE1/0/1 and GE1/0/4, and S3 has GE1/0/5 to GE1/0/10 connected only to terminals. Check the links in figure 3-1 of the Lab Guide."
          },
          {
            tipo: "alerta",
            html: "The STP result depends on the switches’ MACs, which differ in each environment: the root and blocked ports may not match the guide."
          }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Enable STP in STP mode",
            blocos: [
              {
                tipo: "codigo",
                titulo: "All switches",
                codigo: `[S1] stp enable
[S1] stp mode stp
[S2] stp mode stp
[S3] stp mode stp
[S4] stp mode stp`
              },
              {
                tipo: "codigo",
                titulo: "Check",
                codigo: `[S1] display stp
[S1] display stp brief`
              },
              {
                tipo: "texto",
                html: "By default STP is already on and the mode is MSTP. Note the root (“This bridge is the root”) and the ROOT, DESI and ALTE ports."
              }
            ]
          },
          {
            id: "p2",
            titulo: "S1 root, S2 secondary root",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Priorities",
                codigo: `[S1] stp root primary
[S2] stp root secondary
[S1] display stp`
              },
              {
                tipo: "texto",
                html: "With <code>stp root primary</code> the priority becomes 0; with <code>secondary</code>, 4096 (they cannot be changed)."
              }
            ]
          },
          {
            id: "p3",
            titulo: "S4 GE1/0/1 as root port",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Cost",
                codigo: `[S4] interface GE 1/0/4
[S4-GE1/0/4] stp cost 50000
[S4-GE1/0/4] quit
[S4] display stp brief
[S4] display stp`
              }
            ]
          },
          {
            id: "p4",
            titulo: "Change to RSTP",
            blocos: [
              {
                tipo: "codigo",
                titulo: "All switches",
                codigo: `[S1] stp mode rstp
[S2] stp mode rstp
[S3] stp mode rstp
[S4] stp mode rstp`
              }
            ]
          },
          {
            id: "p5",
            titulo: "Edge ports on S3",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Port group",
                codigo: `[S3] interface range GE 1/0/5 to GE 1/0/10
[S3-port-group] stp edged-port enable`
              },
              {
                tipo: "texto",
                html: "If an edge port receives a BPDU, it stops being an edge port and the spanning tree is recalculated."
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Expected output",
            codigo: `[S1] display stp
Mode :RSTP
CIST Bridge :0.xxxx-xxxx-xxxx
CIST Root/ERPC :0.xxxx-xxxx-xxxx / 0 (This bridge is the root)

[S4] display stp
CIST Root/ERPC :0.xxxx-xxxx-xxxx / 40000
CIST RootPortId :128.1 (GE1/0/1)`
          },
          {
            tipo: "lista",
            itens: [
              "Identify the root and port roles in your environment.",
              "Shut down any port and confirm traffic reaches all switches through the backup links.",
              "Lab quiz: the two links between S1 and S2 cannot forward at the same time, or there is a loop."
            ]
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Root differs from the guide before step 2: normal, it depends on the MACs.",
              "In the reference configuration the commands show as <code>stp instance 0 root primary</code> and <code>stp instance 0 cost 50000</code>: that is the saved form of the commands typed.",
              "Mixing STP and RSTP modes across switches slows convergence: change all of them."
            ]
          }
        ]
      },
      {
        id: "lab04",
        titulo: "Lab 4 — Ethernet link aggregation",
        nivel: "Intermediate",
        cap: "cap07",
        objetivo: "Configure manual and static LACP aggregation, choose active links with priorities, set active-link thresholds, preemption and load-balancing mode.",
        topologia: [
          {
            tipo: "texto",
            html: "S1 and S2 (ENSP-LSW) connected by three links: GE1/0/2, GE1/0/3 and GE1/0/4 on each side."
          }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Manual aggregation",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1 (interface by interface)",
                codigo: `[S1] interface Eth-Trunk 1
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
[S1-GE1/0/4] quit`
              },
              {
                tipo: "codigo",
                titulo: "S2 (in batch)",
                codigo: `[S2] interface Eth-Trunk 1
[S2-Eth-Trunk1] trunkport GE 1/0/2 to 1/0/4
[S2-Eth-Trunk1] quit
[S1] display eth-trunk 1`
              },
              { tipo: "texto", html: "Working Mode Normal = manual; Static = static LACP; Dynamic = dynamic LACP." }
            ]
          },
          {
            id: "p2",
            titulo: "Static LACP",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1 and S2",
                codigo: `[S1] interface Eth-Trunk 1
[S1-Eth-Trunk1] undo trunkport GE 1/0/2 to 1/0/4
[S1-Eth-Trunk1] mode lacp-static
[S1-Eth-Trunk1] trunkport GE 1/0/2 to 1/0/4
[S1-Eth-Trunk1] quit
[S2] interface Eth-Trunk 1
[S2-Eth-Trunk1] undo trunkport GE 1/0/2 to 1/0/4
[S2-Eth-Trunk1] mode lacp-static
[S2-Eth-Trunk1] trunkport GE 1/0/2 to 1/0/4
[S2-Eth-Trunk1] quit`
              },
              { tipo: "texto", html: "Before changing the mode, the Eth-Trunk must have no members." }
            ]
          },
          {
            id: "p3",
            titulo: "Active links, thresholds and preemption",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1 as Actor",
                codigo: `[S1] lacp priority 100
[S1] interface GE 1/0/2
[S1-GE1/0/2] lacp priority 40000
[S1-GE1/0/2] quit
[S1] interface Eth-Trunk 1
[S1-Eth-Trunk1] lacp max active-linknumber 2
[S1-Eth-Trunk1] least active-linknumber 2
[S1-Eth-Trunk1] lacp preempt enable
[S1-Eth-Trunk1] quit`
              },
              {
                tipo: "codigo",
                titulo: "Simulate failures",
                codigo: `[S1] interface GE 1/0/4
[S1-GE1/0/4] shutdown
[S1-GE1/0/4] quit
[S1] display eth-trunk 1
[S1] interface GE 1/0/3
[S1-GE1/0/3] shutdown
[S1-GE1/0/3] quit
[S1] display eth-trunk 1`
              },
              {
                tipo: "texto",
                html: "Lower value = higher priority (default 32768). With GE1/0/4 down, GE1/0/2 takes over. With GE1/0/3 also down only 1 active link is left (&lt; 2) and the Eth-Trunk goes down; GE1/0/2 stays Up but Unselect."
              }
            ]
          },
          {
            id: "p4",
            titulo: "Load-balancing mode",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Re-enable and change to dst-ip",
                codigo: `[S1] interface GE 1/0/3
[S1-GE1/0/3] undo shutdown
[S1-GE1/0/3] quit
[S1] interface GE 1/0/4
[S1-GE1/0/4] undo shutdown
[S1-GE1/0/4] quit
[S1] display eth-trunk 1
[S1] interface Eth-Trunk 1
[S1-Eth-Trunk1] load-balance dst-ip
[S1-Eth-Trunk1] quit`
              },
              {
                tipo: "texto",
                html: "Wait about 30 seconds before checking: with preemption, GE1/0/3 and GE1/0/4 become active again."
              }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Expected output (manual mode)",
            codigo: `[S1] display eth-trunk 1
Eth-Trunk1's state information is:
Working Mode: Normal Hash Arithmetic: src-dst-ip
Operating Status: up Number of Up Ports in Trunk: 3`
          },
          {
            tipo: "texto",
            html: "Lab quiz: <code>least active-linknumber</code> must be less than or equal to <code>lacp max active-linknumber</code>."
          }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Error changing the mode: there are still member interfaces (use <code>undo trunkport</code>).",
              "Only one side in the Eth-Trunk: the other side must add the interfaces too.",
              "An interface can be in only one Eth-Trunk; an Eth-Trunk cannot be a member of another."
            ]
          }
        ]
      },
      {
        id: "lab05",
        titulo: "Lab 5 — Direct routes and inter-VLAN communication",
        nivel: "Intermediate",
        cap: "cap09",
        objetivo: "Use dot1q termination sub-interfaces and VLANIF interfaces for inter-VLAN communication, and understand that forwarding.",
        topologia: [
          {
            tipo: "tabela",
            cabecalho: ["Link", "Use"],
            linhas: [
              ["R1 GE0/0/1 — S1 GE1/0/1", "Trunk (VLANs 2 and 3) for the sub-interfaces"],
              ["S1 GE1/0/5 — S3 GE1/0/1", "VLAN 2; S3 = 192.168.2.1/24, gateway .254"],
              ["S1 GE1/0/6 — S4 GE1/0/1", "VLAN 3; S4 = 192.168.3.1/24, gateway .254"]
            ]
          },
          { tipo: "texto", html: "R1 is ENSP-AR; S1, S3 and S4 are ENSP-LSW (S3 and S4 simulate terminals)." }
        ],
        passos: [
          {
            id: "p1",
            titulo: "Terminals and VLANs",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S3 and S4",
                codigo: `<S3> system-view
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
[S4] ip route-static 0.0.0.0 0 192.168.3.254`
              },
              {
                tipo: "codigo",
                titulo: "S1",
                codigo: `[S1] vlan batch 2 3
[S1] interface GE 1/0/5
[S1-GE1/0/5] port link-type access
[S1-GE1/0/5] port default vlan 2
[S1-GE1/0/5] quit
[S1] interface GE 1/0/6
[S1-GE1/0/6] port link-type access
[S1-GE1/0/6] port default vlan 3
[S1-GE1/0/6] quit`
              },
              { tipo: "texto", html: "The default route on S3/S4 is equivalent to configuring the terminal gateway." }
            ]
          },
          {
            id: "p2",
            titulo: "Dot1q sub-interfaces (router-on-a-stick)",
            blocos: [
              {
                tipo: "codigo",
                titulo: "S1 and R1",
                codigo: `[S1] interface GE 1/0/1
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
[R1-GE0/0/1.3] quit`
              },
              {
                tipo: "codigo",
                titulo: "Test",
                codigo: `<S3> ping 192.168.3.1
<S3> tracert 192.168.3.1`
              },
              { tipo: "texto", html: "It is recommended to use a sub-interface number equal to the VLAN ID." }
            ]
          },
          {
            id: "p3",
            titulo: "VLANIF interfaces",
            blocos: [
              {
                tipo: "codigo",
                titulo: "Remove the previous step",
                codigo: `[S1] interface GE 1/0/1
[S1-GE1/0/1] undo port trunk allow-pass vlan 2 3
[S1-GE1/0/1] quit
[R1] undo interface GE 0/0/1.2
[R1] undo interface GE 0/0/1.3`
              },
              {
                tipo: "codigo",
                titulo: "VLANIF on S1",
                codigo: `[S1] interface Vlanif 2
[S1-Vlanif2] ip address 192.168.2.254 24
[S1-Vlanif2] quit
[S1] interface Vlanif 3
[S1-Vlanif3] ip address 192.168.3.254 24
[S1-Vlanif3] quit`
              },
              { tipo: "texto", html: "The VLANIF can only be created after the VLAN exists." }
            ]
          }
        ],
        verificacao: [
          {
            tipo: "codigo",
            titulo: "Expected output",
            codigo: `<S3> tracert 192.168.3.1
 1 192.168.2.254 ...
 2 192.168.3.1 ...`
          },
          { tipo: "texto", html: "Lab quiz: a VLANIF goes Up when any physical interface that allows that VLAN is Up." }
        ],
        problemasComuns: [
          {
            tipo: "lista",
            itens: [
              "Forgot the default route on S3/S4: the ping to the other VLAN does not return.",
              "VLANIF Down: no Up interface allows that VLAN.",
              "Sub-interface without <code>dot1q termination vid</code>: tagged traffic is not terminated."
            ]
          }
        ]
      },
