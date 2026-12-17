//@pt:capitulos
    /* ============================== CAPÍTULO 21 ============================== */
    {
      id: "cap21",
      numero: 21,
      titulo: "Programação e automação de redes",
      fonte: "HCIA-Datacom V2.0, curso “Network Programming and Automation”",
      introducao: "Por que automatizar a operação de redes, tipos de linguagem de programação, fundamentos de Python (execução, convenções, funções, módulos, classes) e como usar o módulo paramiko para entrar num dispositivo por SSH e executar comandos.",
      topicos: [
        {
          id: "automacao",
          titulo: "Desafios da O&M tradicional e automação",
          blocos: [
            { tipo: "texto", html: "Na O&amp;M tradicional o engenheiro entra em cada dispositivo, digita comandos e confere a configuração: trabalho manual, lento, ineficiente e difícil de auditar. Exemplos: upgrade periódico de milhares de dispositivos, auditoria anual (ex.: todos com STelnet e spanning tree) e troca de contas e senhas a cada três meses." },
            { tipo: "tabela", titulo: "Software de gerência de rede", cabecalho: ["Vantagens", "Desvantagens"], linhas: [
              ["Os protocolos (SNMP, NETCONF, RESTCONF) escondem as diferenças de CLI entre fabricantes", "Cada fabricante tem seu sistema; às vezes um por fabricante"],
              ["Operações em lote (upgrades, mudanças de configuração)", "Atualizado cerca de uma vez por ano: pouca flexibilidade"],
              ["—", "Ainda é preciso entrar na plataforma; o fluxo não fica mais simples"]
            ]},
            { tipo: "definicoes", itens: [
              ["Automação de rede", "Automatizar implantação, operação e O&amp;M com ferramentas, reduzindo a intervenção humana."],
              ["Ansible", "Ferramenta aberta em Python; usa SSH para configuração em lote e orquestração."],
              ["SaltStack", "Gerência de configuração em Python, cliente/servidor (Master e Minions)."],
              ["Puppet", "Ferramenta em Ruby; usa HTTPS e exige agente em cada nó."],
              ["Chef", "Gerência de configuração com infraestrutura como código."],
              ["Shell script", "Arquivo com comandos de shell executados em sequência."]
            ]},
            { tipo: "lista", itens: [
              "A automação compensa em tarefas grandes e repetitivas (inspeções de rotina); mudanças ocasionais ou únicas podem não valer o tempo de escrever o script.",
              "Abordagem do curso: escrever um arquivo de configuração em formato de linha de comando e um programa Python que o envia aos dispositivos por SSH/Telnet (automação no nível do dispositivo)."
            ]},
            { tipo: "prova", itens: [
              "Automação é mais útil em tarefas repetitivas e em grande volume.",
              "Ansible usa SSH; Puppet exige agente."
            ]}
          ]
        },
        {
          id: "linguagens",
          titulo: "Linguagens de programação e Python",
          blocos: [
            { tipo: "tabela", titulo: "Compiladas x interpretadas", cabecalho: ["", "Compiladas", "Interpretadas"], linhas: [
              ["Antes de executar", "Compiladas para linguagem de máquina (executável)", "Traduzidas linha a linha em tempo de execução"],
              ["Caminho", "Compilador → assembler → linker (bibliotecas) → loader → CPU", "Compilador gera bytecode → máquina virtual (JVM, PVM) interpreta"],
              ["Portabilidade", "Baixa: executável de x86 não roda em ARM", "Alta: a máquina virtual esconde a CPU"],
              ["Exemplos", "C, C++, Go", "Java, Python"]
            ]},
            { tipo: "texto", html: "Por nível: <strong>linguagem de máquina</strong> (0 e 1), <strong>assembly</strong> (símbolos como MOV e ADD) — as duas de baixo nível — e linguagens de <strong>alto nível</strong> (C, C++, Java, Python...), que precisam ser traduzidas para linguagem de máquina." },
            { tipo: "definicoes", itens: [
              ["Python", "Linguagem de alto nível, totalmente aberta, criada por Guido van Rossum. Interpretada e de <strong>tipagem dinâmica</strong> (não declara tipos)."],
              ["Vantagens", "Sintaxe elegante e legível; programação procedural e orientada a objetos; muitas bibliotecas; “linguagem cola”, conversa com código de outras linguagens."],
              ["Desvantagem", "Execução mais lenta, por ser interpretada."],
              ["Execução", "O código-fonte vira bytecode (<strong>.pyc</strong>), que a <strong>PVM</strong> interpreta; a PVM não precisa ser instalada à parte."],
              ["Modos", "<strong>Interativo</strong> (direto no prompt do interpretador) ou <strong>script</strong> (arquivo .py rodado no interpretador ou em IDEs como IDLE, PyCharm, Visual Studio, Anaconda)."]
            ]},
            { tipo: "alerta", html: "O material chama Java e Python de linguagens interpretadas, mas também mostra que as duas primeiro compilam para <strong>bytecode</strong> e depois a máquina virtual o executa. Para a prova, siga a classificação do material: Python <strong>não</strong> é linguagem compilada." },
            { tipo: "prova", itens: [
              "Python não é compilada (afirmação do quiz: falsa).",
              "C, C++ e Go são compiladas; Java e Python, interpretadas."
            ]}
          ]
        },
        {
          id: "python",
          titulo: "Convenções e estruturas do Python",
          blocos: [
            { tipo: "lista", titulo: "Convenções de código", itens: [
              "Ponto e vírgula no fim da linha é permitido, mas não use para separar comandos; <strong>um comando por linha</strong>.",
              "Parênteses podem continuar uma linha longa; evite parênteses desnecessários e espaços dentro deles.",
              "Linhas em branco separam funções e blocos.",
              "Identificadores: letras, dígitos e _ ; <strong>não começam com dígito</strong>; diferenciam maiúsculas. Ex.: <code>4_passwd</code> gera SyntaxError.",
              "<strong>Indentação</strong> define o bloco: use <strong>4 espaços</strong> por nível; erro gera IndentationError.",
              "Comentário de uma linha com <code>#</code>; de várias linhas entre aspas triplas."
            ]},
            { tipo: "codigo", titulo: "Estrutura de um arquivo-fonte", codigo:
`#!/usr/bin/env python
#-*- coding:utf-8 -*-
"""Document description (docstring)
This document is used to...
"""
import time` },
            { tipo: "codigo", titulo: "Função, módulo e classe (exemplos do material)", codigo:
`# demo.py
def sit():
    print('A dog is now sitting')
sit()

# test.py
import demo
demo.sit()

class Dog():
    def sit(self):
        print("A dog is now sitting.")
Richard = Dog()
Richard.sit()
print(type(Richard.sit))
print(type(Dog.sit))` },
            { tipo: "definicoes", itens: [
              ["Declarações do arquivo", "Interpretador (desnecessária no Windows), codificação (o Python 3 usa UTF-8 por padrão), docstring e <code>import</code> no topo."],
              ["Função", "Bloco reutilizável definido com <code>def</code>."],
              ["Módulo", "Arquivo .py feito para ser importado; normalmente sem função main. No exemplo, importar o demo já imprime uma linha, e a chamada <code>demo.sit()</code> imprime outra."],
              ["Classe e método", "Classe (<code>class</code>) é o molde de objetos. Função definida dentro da classe vira <strong>método</strong> na instância e recebe <code>self</code>: <code>type(Richard.sit)</code> é method; <code>type(Dog.sit)</code> é function."]
            ]},
            { tipo: "prova", itens: [
              "Identificador não pode começar com dígito.",
              "4 espaços por nível de indentação."
            ]}
          ]
        },
        {
          id: "paramiko",
          titulo: "Paramiko e a classe SSHClient",
          blocos: [
            { tipo: "texto", html: "O <strong>paramiko</strong> é um módulo Python que implementa o <strong>SSHv2</strong>, com autenticação por senha ou chave pública, para executar comandos e transferir arquivos com segurança. Tem classes de autenticação e chaves e classes de protocolo SSH. Na prática, quase sempre basta a classe <strong>SSHClient</strong>, que encapsula Transport, Channel e SFTPClient." },
            { tipo: "codigo", titulo: "Uso típico", codigo:
`client=paramiko.client.SSHClient()
client.connect (hostname='192.168.56.100', port=22, username='client', password='123456')
stdin,stdout,stderr=client.exec_command ('dis cu')` },
            { tipo: "tabela", titulo: "Métodos comuns", cabecalho: ["Método", "Função"], linhas: [
              ["connect()", "Conecta e autentica no servidor; só <code>hostname</code> é obrigatório; <code>port</code> padrão 22; também username, password, key_filename, pkey"],
              ["set_missing_host_key_policy()", "Política para servidores com chave de host desconhecida"],
              ["exec_command()", "Executa <strong>um</strong> comando por vez; devolve stdin, stdout e stderr"],
              ["invoke_shell()", "Abre um shell interativo; permite enviar <strong>vários</strong> comandos com send() e ler com recv()"],
              ["close()", "Fecha a conexão"]
            ]},
            { tipo: "tabela", titulo: "Políticas de chave desconhecida", cabecalho: ["Política", "Comportamento"], linhas: [
              ["AutoAddPolicy", "Adiciona host e chave automaticamente, sem pedir confirmação"],
              ["WarningPolicy", "Aceita a conexão e registra um aviso do Python"],
              ["RejectPolicy", "Rejeita a conexão; é a <strong>política padrão</strong>"]
            ]},
            { tipo: "codigo", titulo: "Métodos em uso", codigo:
`client.set_missing_host_key_policy(paramiko.client.AutoAddPolicy())
stdin,stdout,stderr = client.exec_command('dis cu')
print(stdout.read().decode())
cli = client.invoke_shell()
cli.send('screen-length 0 temporary\\n')
cli.send('display current-configuration\\n')
print (cli.recv(65535).decode('utf-8'))` },
            { tipo: "lista", itens: [
              "stdin envia dados (stdin.write()); stdout lê a saída (read() ou readlines()); stderr lê os erros.",
              "<code>recv(65535)</code> define o tamanho do buffer; <code>decode('utf-8')</code> transforma bytes em texto."
            ]},
            { tipo: "prova", itens: [
              "Políticas válidas: AutoAddPolicy, WarningPolicy e RejectPolicy (padrão). “AutoDelPolicy” não existe.",
              "exec_command = um comando; invoke_shell = vários."
            ]}
          ]
        },
        {
          id: "exemplo",
          titulo: "Exemplo: login SSH com RSA usando paramiko",
          blocos: [
            { tipo: "lista", titulo: "Roteiro", ordenada: true, itens: [
              "Habilitar o STelnet no switch (servidor 192.168.56.100/24 em GE1/0/0).",
              "Criar o usuário local e o usuário SSH com autenticação RSA.",
              "Gerar o par de chaves no cliente.",
              "Cadastrar a chave pública no servidor e atribuí-la ao usuário.",
              "Escrever o código Python.",
              "Executar e verificar."
            ]},
            { tipo: "codigo", titulo: "Servidor", codigo:
`[SSH Server] interface GE 1/0/0
[SSH Server-GE1/0/0] ip add 192.168.56.100 24
[SSH Server] stelnet server enable
[SSH Server] ssh server-source all-interface
[SSH Server] user-interface vty 0 4
[SSH Server-ui-vty0-4] authentication-mode aaa
[SSH Server-ui-vty0-4] protocol inbound ssh
[SSH Server] aaa
[SSH Server-aaa] local-user client password irreversible-cipher Huawei@123
[SSH Server-aaa] local-user client privilege level 3
[SSH Server-aaa] local-user client service-type ssh
[SSH Server] ssh user client
[SSH Server] ssh user client authentication-type rsa
[SSH Server] ssh user client service-type stelnet
[SSH Server] rsa peer-public-key rsa01 encoding-type openssh
[SSH Server-rsa-public-key] public-key-code begin
[SSH Server-rsa-public-key-rsa-key-code] ssh-rsa AAAAB3NzaC1y......
[SSH Server-key-code] peer-public-key end
[SSH Server] ssh user client assign rsa-key rsa01` },
            { tipo: "codigo", titulo: "Cliente (Windows 11)", codigo:
`C:\\Users\\example01> ssh-keygen -t rsa -b 4096
C:\\Users\\example01> type .ssh\\id_rsa.pub` },
            { tipo: "codigo", titulo: "Código Python do material", codigo:
`import paramiko
import time
ssh = paramiko.SSHClient()
ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
ssh.connect(hostname='192.168.56.100',port=22,username='client',
key_filename=r'C:\\Users\\exampleuser\\.ssh\\id_rsa')
cli = ssh.invoke_shell()
cli.send('screen-length 0 temporary\\n')
cli.send('display cu\\n')
time.sleep(3)
dis_cu = cli.recv(999999).decode()
print(dis_cu)
ssh.close()` },
            { tipo: "lista", itens: [
              "<code>ssh-keygen -t rsa -b 4096</code>: chave RSA de 4096 bits (privada id_rsa e pública id_rsa.pub).",
              "<code>screen-length 0 temporary</code> desliga a paginação da saída; <code>time.sleep(3)</code> espera a saída chegar.",
              "Na verificação, a saída mostra o prompt <code>&lt;SSH Server&gt;</code> e a configuração atual."
            ]},
            { tipo: "alerta", html: "No material, a chave é gerada em <code>C:\\Users\\example01\\.ssh\\id_rsa</code>, mas o código Python aponta para <code>C:\\Users\\exampleuser\\.ssh\\id_rsa</code>. Use o caminho real onde a sua chave foi salva." },
            { tipo: "prova", itens: [
              "Ordem do exemplo: STelnet → usuários → par de chaves → chave pública no servidor → código → verificação.",
              "ssh user client assign rsa-key rsa01 associa a chave ao usuário."
            ]}
          ]
        }
      ]
    },
//@en:capitulos
    /* ============================== CHAPTER 21 ============================== */
    {
      id: "cap21",
      numero: 21,
      titulo: "Network programming and automation",
      fonte: "HCIA-Datacom V2.0, course “Network Programming and Automation”",
      introducao: "Why automate network operations, types of programming languages, Python basics (execution, conventions, functions, modules, classes) and how to use the paramiko module to log in to a device over SSH and run commands.",
      topicos: [
        {
          id: "automacao",
          titulo: "Challenges of traditional O&M and automation",
          blocos: [
            { tipo: "texto", html: "In traditional O&amp;M the engineer logs in to each device, types commands and checks the configuration: manual, slow, inefficient work that is hard to audit. Examples: periodic upgrades of thousands of devices, an annual audit (e.g. all devices with STelnet and spanning tree) and changing accounts and passwords every three months." },
            { tipo: "tabela", titulo: "Network management software", cabecalho: ["Advantages", "Disadvantages"], linhas: [
              ["The protocols (SNMP, NETCONF, RESTCONF) hide CLI differences between vendors", "Each vendor has its own system; sometimes one per vendor"],
              ["Batch operations (upgrades, configuration changes)", "Updated about once a year: little flexibility"],
              ["—", "You still have to log in to the platform; the workflow does not get simpler"]
            ]},
            { tipo: "definicoes", itens: [
              ["Network automation", "Automating deployment, operation and O&amp;M with tools, reducing human intervention."],
              ["Ansible", "Open-source tool in Python; uses SSH for batch configuration and orchestration."],
              ["SaltStack", "Configuration management in Python, client/server (Master and Minions)."],
              ["Puppet", "Tool in Ruby; uses HTTPS and needs an agent on each node."],
              ["Chef", "Configuration management with infrastructure as code."],
              ["Shell script", "A file of shell commands run in sequence."]
            ]},
            { tipo: "lista", itens: [
              "Automation pays off for large, repetitive tasks (routine inspections); occasional or one-off changes may not be worth the time to write the script.",
              "The course's approach: write a configuration file in command-line format and a Python program that sends it to the devices over SSH/Telnet (device-level automation)."
            ]},
            { tipo: "prova", itens: [
              "Automation is most useful for repetitive, high-volume tasks.",
              "Ansible uses SSH; Puppet needs an agent."
            ]}
          ]
        },
        {
          id: "linguagens",
          titulo: "Programming languages and Python",
          blocos: [
            { tipo: "tabela", titulo: "Compiled vs. interpreted", cabecalho: ["", "Compiled", "Interpreted"], linhas: [
              ["Before running", "Compiled into machine language (executable)", "Translated line by line at runtime"],
              ["Path", "Compiler → assembler → linker (libraries) → loader → CPU", "Compiler produces bytecode → virtual machine (JVM, PVM) interprets it"],
              ["Portability", "Low: an x86 executable does not run on ARM", "High: the virtual machine hides the CPU"],
              ["Examples", "C, C++, Go", "Java, Python"]
            ]},
            { tipo: "texto", html: "By level: <strong>machine language</strong> (0s and 1s), <strong>assembly</strong> (symbols such as MOV and ADD) — both low-level — and <strong>high-level</strong> languages (C, C++, Java, Python...), which must be translated into machine language." },
            { tipo: "definicoes", itens: [
              ["Python", "A fully open-source high-level language created by Guido van Rossum. Interpreted and <strong>dynamically typed</strong> (no type declarations)."],
              ["Advantages", "Elegant, readable syntax; procedural and object-oriented programming; many libraries; a “glue language” that interfaces with code in other languages."],
              ["Disadvantage", "Slower execution, because it is interpreted."],
              ["Execution", "Source code becomes bytecode (<strong>.pyc</strong>), which the <strong>PVM</strong> interprets; the PVM does not need to be installed separately."],
              ["Modes", "<strong>Interactive</strong> (directly at the interpreter prompt) or <strong>script</strong> (a .py file run by the interpreter or in IDEs such as IDLE, PyCharm, Visual Studio, Anaconda)."]
            ]},
            { tipo: "alerta", html: "The material calls Java and Python interpreted languages, but also shows that both first compile to <strong>bytecode</strong>, which the virtual machine then runs. For the exam, follow the material's classification: Python is <strong>not</strong> a compiled language." },
            { tipo: "prova", itens: [
              "Python is not compiled (quiz statement: false).",
              "C, C++ and Go are compiled; Java and Python, interpreted."
            ]}
          ]
        },
        {
          id: "python",
          titulo: "Python conventions and structures",
          blocos: [
            { tipo: "lista", titulo: "Coding conventions", itens: [
              "A semicolon at the end of a line is allowed, but do not use it to separate statements; <strong>one statement per line</strong>.",
              "Parentheses can continue a long line; avoid unnecessary parentheses and spaces inside them.",
              "Blank lines separate functions and blocks.",
              "Identifiers: letters, digits and _ ; <strong>must not start with a digit</strong>; case-sensitive. E.g. <code>4_passwd</code> raises SyntaxError.",
              "<strong>Indentation</strong> defines the block: use <strong>4 spaces</strong> per level; errors raise IndentationError.",
              "Single-line comment with <code>#</code>; multi-line between triple quotes."
            ]},
            { tipo: "codigo", titulo: "Source file structure", codigo:
`#!/usr/bin/env python
#-*- coding:utf-8 -*-
"""Document description (docstring)
This document is used to...
"""
import time` },
            { tipo: "codigo", titulo: "Function, module and class (examples from the material)", codigo:
`# demo.py
def sit():
    print('A dog is now sitting')
sit()

# test.py
import demo
demo.sit()

class Dog():
    def sit(self):
        print("A dog is now sitting.")
Richard = Dog()
Richard.sit()
print(type(Richard.sit))
print(type(Dog.sit))` },
            { tipo: "definicoes", itens: [
              ["File declarations", "Interpreter (unnecessary on Windows), encoding (Python 3 uses UTF-8 by default), docstring and <code>import</code> at the top."],
              ["Function", "A reusable block defined with <code>def</code>."],
              ["Module", "A .py file meant to be imported; usually without a main function. In the example, importing demo already prints one line, and the call <code>demo.sit()</code> prints another."],
              ["Class and method", "A class (<code>class</code>) is the blueprint for objects. A function defined inside the class becomes a <strong>method</strong> on the instance and receives <code>self</code>: <code>type(Richard.sit)</code> is method; <code>type(Dog.sit)</code> is function."]
            ]},
            { tipo: "prova", itens: [
              "An identifier cannot start with a digit.",
              "4 spaces per indentation level."
            ]}
          ]
        },
        {
          id: "paramiko",
          titulo: "Paramiko and the SSHClient class",
          blocos: [
            { tipo: "texto", html: "<strong>Paramiko</strong> is a Python module that implements <strong>SSHv2</strong>, with password or public key authentication, to run commands and transfer files securely. It has authentication and key classes and SSH protocol classes. In practice, the <strong>SSHClient</strong> class is almost always enough; it wraps Transport, Channel and SFTPClient." },
            { tipo: "codigo", titulo: "Typical use", codigo:
`client=paramiko.client.SSHClient()
client.connect (hostname='192.168.56.100', port=22, username='client', password='123456')
stdin,stdout,stderr=client.exec_command ('dis cu')` },
            { tipo: "tabela", titulo: "Common methods", cabecalho: ["Method", "Function"], linhas: [
              ["connect()", "Connects and authenticates with the server; only <code>hostname</code> is mandatory; <code>port</code> defaults to 22; also username, password, key_filename, pkey"],
              ["set_missing_host_key_policy()", "Policy for servers with an unknown host key"],
              ["exec_command()", "Runs <strong>one</strong> command at a time; returns stdin, stdout and stderr"],
              ["invoke_shell()", "Opens an interactive shell; lets you send <strong>several</strong> commands with send() and read with recv()"],
              ["close()", "Closes the connection"]
            ]},
            { tipo: "tabela", titulo: "Unknown host key policies", cabecalho: ["Policy", "Behavior"], linhas: [
              ["AutoAddPolicy", "Adds the host and key automatically, without asking for confirmation"],
              ["WarningPolicy", "Accepts the connection and logs a Python warning"],
              ["RejectPolicy", "Rejects the connection; it is the <strong>default policy</strong>"]
            ]},
            { tipo: "codigo", titulo: "Methods in use", codigo:
`client.set_missing_host_key_policy(paramiko.client.AutoAddPolicy())
stdin,stdout,stderr = client.exec_command('dis cu')
print(stdout.read().decode())
cli = client.invoke_shell()
cli.send('screen-length 0 temporary\\n')
cli.send('display current-configuration\\n')
print (cli.recv(65535).decode('utf-8'))` },
            { tipo: "lista", itens: [
              "stdin sends data (stdin.write()); stdout reads the output (read() or readlines()); stderr reads errors.",
              "<code>recv(65535)</code> sets the buffer size; <code>decode('utf-8')</code> turns bytes into text."
            ]},
            { tipo: "prova", itens: [
              "Valid policies: AutoAddPolicy, WarningPolicy and RejectPolicy (default). “AutoDelPolicy” does not exist.",
              "exec_command = one command; invoke_shell = several."
            ]}
          ]
        },
        {
          id: "exemplo",
          titulo: "Example: SSH login with RSA using paramiko",
          blocos: [
            { tipo: "lista", titulo: "Roadmap", ordenada: true, itens: [
              "Enable STelnet on the switch (server 192.168.56.100/24 on GE1/0/0).",
              "Create the local user and the SSH user with RSA authentication.",
              "Generate the key pair on the client.",
              "Add the public key to the server and assign it to the user.",
              "Write the Python code.",
              "Run and verify."
            ]},
            { tipo: "codigo", titulo: "Server", codigo:
`[SSH Server] interface GE 1/0/0
[SSH Server-GE1/0/0] ip add 192.168.56.100 24
[SSH Server] stelnet server enable
[SSH Server] ssh server-source all-interface
[SSH Server] user-interface vty 0 4
[SSH Server-ui-vty0-4] authentication-mode aaa
[SSH Server-ui-vty0-4] protocol inbound ssh
[SSH Server] aaa
[SSH Server-aaa] local-user client password irreversible-cipher Huawei@123
[SSH Server-aaa] local-user client privilege level 3
[SSH Server-aaa] local-user client service-type ssh
[SSH Server] ssh user client
[SSH Server] ssh user client authentication-type rsa
[SSH Server] ssh user client service-type stelnet
[SSH Server] rsa peer-public-key rsa01 encoding-type openssh
[SSH Server-rsa-public-key] public-key-code begin
[SSH Server-rsa-public-key-rsa-key-code] ssh-rsa AAAAB3NzaC1y......
[SSH Server-key-code] peer-public-key end
[SSH Server] ssh user client assign rsa-key rsa01` },
            { tipo: "codigo", titulo: "Client (Windows 11)", codigo:
`C:\\Users\\example01> ssh-keygen -t rsa -b 4096
C:\\Users\\example01> type .ssh\\id_rsa.pub` },
            { tipo: "codigo", titulo: "The material's Python code", codigo:
`import paramiko
import time
ssh = paramiko.SSHClient()
ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
ssh.connect(hostname='192.168.56.100',port=22,username='client',
key_filename=r'C:\\Users\\exampleuser\\.ssh\\id_rsa')
cli = ssh.invoke_shell()
cli.send('screen-length 0 temporary\\n')
cli.send('display cu\\n')
time.sleep(3)
dis_cu = cli.recv(999999).decode()
print(dis_cu)
ssh.close()` },
            { tipo: "lista", itens: [
              "<code>ssh-keygen -t rsa -b 4096</code>: a 4096-bit RSA key (private id_rsa and public id_rsa.pub).",
              "<code>screen-length 0 temporary</code> turns off output paging; <code>time.sleep(3)</code> waits for the output to arrive.",
              "In the verification, the output shows the <code>&lt;SSH Server&gt;</code> prompt and the current configuration."
            ]},
            { tipo: "alerta", html: "In the material, the key is generated in <code>C:\\Users\\example01\\.ssh\\id_rsa</code>, but the Python code points to <code>C:\\Users\\exampleuser\\.ssh\\id_rsa</code>. Use the real path where your key was saved." },
            { tipo: "prova", itens: [
              "Example order: STelnet → users → key pair → public key on the server → code → verification.",
              "ssh user client assign rsa-key rsa01 binds the key to the user."
            ]}
          ]
        }
      ]
    },
//@pt:flashcards
    // Capítulo 21
    { id: "c21-f01", cap: "cap21", topico: "automacao", frente: "Três problemas típicos da O&M manual citados no material?", verso: "Upgrade em lote de milhares de dispositivos, auditoria de configuração e troca periódica de contas e senhas." },
    { id: "c21-f02", cap: "cap21", topico: "automacao", frente: "Desvantagens do software de gerência de rede?", verso: "Um sistema por fabricante, atualização lenta (cerca de uma vez por ano) e ainda é preciso entrar na plataforma." },
    { id: "c21-f03", cap: "cap21", topico: "automacao", frente: "Quando a automação de rede compensa?", verso: "Em tarefas grandes e repetitivas, como inspeções de rotina. Mudanças únicas podem não valer o script." },
    { id: "c21-f04", cap: "cap21", topico: "automacao", frente: "Ansible x Puppet?", verso: "Ansible: em Python, usa SSH, sem agente. Puppet: em Ruby, usa HTTPS e exige agente em cada nó." },
    { id: "c21-f05", cap: "cap21", topico: "linguagens", frente: "Linguagem compilada x interpretada?", verso: "Compilada: vira executável antes de rodar (C, C++, Go), pouco portável. Interpretada: traduzida em tempo de execução por máquina virtual (Java, Python), portável." },
    { id: "c21-f06", cap: "cap21", topico: "linguagens", frente: "Linguagens de baixo nível?", verso: "Linguagem de máquina (0 e 1) e assembly (MOV, ADD)." },
    { id: "c21-f07", cap: "cap21", topico: "linguagens", frente: "Como o Python executa o código?", verso: "O código vira bytecode (.pyc) e a PVM o interpreta em instruções de máquina." },
    { id: "c21-f08", cap: "cap21", topico: "linguagens", frente: "O que significa Python ter tipagem dinâmica?", verso: "O tipo do objeto é definido em tempo de execução; não é preciso declarar tipos." },
    { id: "c21-f09", cap: "cap21", topico: "python", frente: "Regras dos identificadores em Python?", verso: "Letras, dígitos e _, sem começar com dígito; diferenciam maiúsculas; senão, SyntaxError." },
    { id: "c21-f10", cap: "cap21", topico: "python", frente: "Indentação recomendada em Python?", verso: "4 espaços por nível; indentação errada gera IndentationError." },
    { id: "c21-f11", cap: "cap21", topico: "python", frente: "Comentários em Python?", verso: "Uma linha: # ... Várias linhas: entre aspas triplas (''' ou \"\"\")." },
    { id: "c21-f12", cap: "cap21", topico: "python", frente: "Função x método?", verso: "Função: bloco definido com def. Método: função definida dentro de uma classe, chamada pela instância, que recebe self." },
    { id: "c21-f13", cap: "cap21", topico: "paramiko", frente: "O que é o paramiko?", verso: "Módulo Python que implementa SSHv2, com autenticação por senha ou chave pública." },
    { id: "c21-f14", cap: "cap21", topico: "paramiko", frente: "Único parâmetro obrigatório de connect() e porta padrão?", verso: "hostname; a porta padrão é 22." },
    { id: "c21-f15", cap: "cap21", topico: "paramiko", frente: "Três políticas de set_missing_host_key_policy e a padrão?", verso: "AutoAddPolicy, WarningPolicy e RejectPolicy (padrão)." },
    { id: "c21-f16", cap: "cap21", topico: "paramiko", frente: "exec_command() x invoke_shell()?", verso: "exec_command: um comando por vez, devolve stdin, stdout e stderr. invoke_shell: shell interativo, vários comandos com send() e recv()." },
    { id: "c21-f17", cap: "cap21", topico: "exemplo", frente: "Comando que associa a chave pública RSA ao usuário SSH?", verso: "ssh user client assign rsa-key rsa01." },
    { id: "c21-f18", cap: "cap21", topico: "exemplo", frente: "Para que serve screen-length 0 temporary no script?", verso: "Desliga a paginação da saída para receber a configuração inteira." },
//@en:flashcards
    // Chapter 21
    { id: "c21-f01", cap: "cap21", topico: "automacao", frente: "Three typical manual O&M problems mentioned in the material?", verso: "Batch upgrades of thousands of devices, configuration audits and periodic changes of accounts and passwords." },
    { id: "c21-f02", cap: "cap21", topico: "automacao", frente: "Disadvantages of network management software?", verso: "One system per vendor, slow updates (about once a year) and you still have to log in to the platform." },
    { id: "c21-f03", cap: "cap21", topico: "automacao", frente: "When does network automation pay off?", verso: "For large, repetitive tasks such as routine inspections. One-off changes may not be worth the script." },
    { id: "c21-f04", cap: "cap21", topico: "automacao", frente: "Ansible vs. Puppet?", verso: "Ansible: in Python, uses SSH, agentless. Puppet: in Ruby, uses HTTPS and needs an agent on each node." },
    { id: "c21-f05", cap: "cap21", topico: "linguagens", frente: "Compiled vs. interpreted language?", verso: "Compiled: becomes an executable before running (C, C++, Go), poorly portable. Interpreted: translated at runtime by a virtual machine (Java, Python), portable." },
    { id: "c21-f06", cap: "cap21", topico: "linguagens", frente: "Low-level languages?", verso: "Machine language (0s and 1s) and assembly (MOV, ADD)." },
    { id: "c21-f07", cap: "cap21", topico: "linguagens", frente: "How does Python run code?", verso: "The code becomes bytecode (.pyc) and the PVM interprets it into machine instructions." },
    { id: "c21-f08", cap: "cap21", topico: "linguagens", frente: "What does it mean that Python is dynamically typed?", verso: "The object's type is determined at runtime; there is no need to declare types." },
    { id: "c21-f09", cap: "cap21", topico: "python", frente: "Rules for Python identifiers?", verso: "Letters, digits and _, not starting with a digit; case-sensitive; otherwise, SyntaxError." },
    { id: "c21-f10", cap: "cap21", topico: "python", frente: "Recommended indentation in Python?", verso: "4 spaces per level; wrong indentation raises IndentationError." },
    { id: "c21-f11", cap: "cap21", topico: "python", frente: "Comments in Python?", verso: "Single line: # ... Multiple lines: between triple quotes (''' or \"\"\")." },
    { id: "c21-f12", cap: "cap21", topico: "python", frente: "Function vs. method?", verso: "Function: a block defined with def. Method: a function defined inside a class, called on the instance, which receives self." },
    { id: "c21-f13", cap: "cap21", topico: "paramiko", frente: "What is paramiko?", verso: "A Python module that implements SSHv2, with password or public key authentication." },
    { id: "c21-f14", cap: "cap21", topico: "paramiko", frente: "Only mandatory parameter of connect() and default port?", verso: "hostname; the default port is 22." },
    { id: "c21-f15", cap: "cap21", topico: "paramiko", frente: "Three set_missing_host_key_policy policies and the default?", verso: "AutoAddPolicy, WarningPolicy and RejectPolicy (default)." },
    { id: "c21-f16", cap: "cap21", topico: "paramiko", frente: "exec_command() vs. invoke_shell()?", verso: "exec_command: one command at a time, returns stdin, stdout and stderr. invoke_shell: interactive shell, several commands with send() and recv()." },
    { id: "c21-f17", cap: "cap21", topico: "exemplo", frente: "Command that binds the RSA public key to the SSH user?", verso: "ssh user client assign rsa-key rsa01." },
    { id: "c21-f18", cap: "cap21", topico: "exemplo", frente: "What is screen-length 0 temporary for in the script?", verso: "It turns off output paging so the whole configuration is received." },
//@pt:questoes
    // Capítulo 21
    { id: "c21-q01", cap: "cap21", topico: "linguagens", tipo: "vf", fonte: "Quiz do material",
      enunciado: "Python é uma linguagem compilada.",
      correta: false,
      explicacao: "Falso. Segundo o material, Python é interpretada: o código vira bytecode e a PVM o interpreta em tempo de execução." },
    { id: "c21-q02", cap: "cap21", topico: "paramiko", tipo: "unica", fonte: "Quiz do material",
      enunciado: "Qual das alternativas NÃO é uma política de set_missing_host_key_policy no paramiko?",
      opcoes: ["AutoAddPolicy", "WarningPolicy", "RejectPolicy", "AutoDelPolicy"], correta: [3],
      explicacao: "As políticas são AutoAddPolicy, WarningPolicy e RejectPolicy (a padrão). AutoDelPolicy não existe." },
    { id: "c21-q03", cap: "cap21", topico: "automacao", tipo: "vf", fonte: "Gerada a partir do material",
      enunciado: "A automação de rede compensa em qualquer cenário, inclusive mudanças pontuais feitas uma única vez.",
      correta: false,
      explicacao: "Falso. O material diz que mudanças ocasionais ou únicas podem não valer o tempo de escrever o script; a automação rende em tarefas repetitivas e em grande volume." },
    { id: "c21-q04", cap: "cap21", topico: "automacao", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Qual ferramenta de automação é escrita em Ruby, usa HTTPS e exige um agente em cada nó gerenciado?",
      opcoes: ["Ansible", "SaltStack", "Puppet", "Chef"], correta: [2],
      explicacao: "Puppet. Ansible usa SSH (em Python); SaltStack usa Master/Minions (em Python); Chef trabalha com infraestrutura como código." },
    { id: "c21-q05", cap: "cap21", topico: "linguagens", tipo: "multipla", fonte: "Gerada a partir do material",
      enunciado: "Segundo o material, quais destas são linguagens compiladas?",
      opcoes: ["C", "C++", "Go", "Python"], correta: [0, 1, 2],
      explicacao: "C, C++ e Go são compiladas; Java e Python são citadas como interpretadas." },
    { id: "c21-q06", cap: "cap21", topico: "python", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Qual destes identificadores Python gera SyntaxError?",
      opcoes: ["User_ID", "user_id", "4_passwd", "Count"], correta: [2],
      explicacao: "Identificadores não podem começar com dígito; 4_passwd é inválido." },
    { id: "c21-q07", cap: "cap21", topico: "python", tipo: "lacuna", fonte: "Gerada a partir do material",
      enunciado: "A recomendação do material é usar ______ espaços para cada nível de indentação em Python.",
      correta: ["4", "quatro"],
      explicacao: "Quatro espaços por nível; indentação errada gera IndentationError." },
    { id: "c21-q08", cap: "cap21", topico: "paramiko", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Qual método do SSHClient abre um shell interativo que permite enviar vários comandos em sequência?",
      opcoes: ["connect()", "exec_command()", "invoke_shell()", "close()"], correta: [2],
      explicacao: "invoke_shell() abre o shell; os comandos vão com send() e a saída é lida com recv(). exec_command() executa um comando por vez." },
    { id: "c21-q09", cap: "cap21", topico: "paramiko", tipo: "lacuna", fonte: "Gerada a partir do material",
      enunciado: "No método connect() do paramiko, o único parâmetro obrigatório é o ______.",
      correta: ["hostname"],
      explicacao: "hostname é obrigatório; port tem padrão 22 e username, password e key_filename ficam vazios por padrão." },
    { id: "c21-q10", cap: "cap21", topico: "exemplo", tipo: "multipla", fonte: "Gerada a partir do material",
      enunciado: "No exemplo de login com RSA, quais configurações são feitas no servidor?",
      opcoes: ["stelnet server enable", "ssh user client authentication-type rsa", "rsa peer-public-key rsa01 encoding-type openssh", "ssh-keygen -t rsa -b 4096"], correta: [0, 1, 2],
      explicacao: "O <code>ssh-keygen</code> roda no cliente (Windows) para gerar o par de chaves; os outros três comandos são do servidor." },
//@en:questoes
    // Chapter 21
    { id: "c21-q01", cap: "cap21", topico: "linguagens", tipo: "vf", fonte: "Material quiz",
      enunciado: "Python is a compiled language.",
      correta: false,
      explicacao: "False. According to the material, Python is interpreted: the code becomes bytecode and the PVM interprets it at runtime." },
    { id: "c21-q02", cap: "cap21", topico: "paramiko", tipo: "unica", fonte: "Material quiz",
      enunciado: "Which of the following is NOT a set_missing_host_key_policy policy in paramiko?",
      opcoes: ["AutoAddPolicy", "WarningPolicy", "RejectPolicy", "AutoDelPolicy"], correta: [3],
      explicacao: "The policies are AutoAddPolicy, WarningPolicy and RejectPolicy (the default). AutoDelPolicy does not exist." },
    { id: "c21-q03", cap: "cap21", topico: "automacao", tipo: "vf", fonte: "Generated from the material",
      enunciado: "Network automation pays off in every scenario, including one-off changes made only once.",
      correta: false,
      explicacao: "False. The material says occasional or one-off changes may not be worth the time to write the script; automation pays off for repetitive, high-volume tasks." },
    { id: "c21-q04", cap: "cap21", topico: "automacao", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which automation tool is written in Ruby, uses HTTPS and needs an agent on each managed node?",
      opcoes: ["Ansible", "SaltStack", "Puppet", "Chef"], correta: [2],
      explicacao: "Puppet. Ansible uses SSH (in Python); SaltStack uses Master/Minions (in Python); Chef works with infrastructure as code." },
    { id: "c21-q05", cap: "cap21", topico: "linguagens", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "According to the material, which of these are compiled languages?",
      opcoes: ["C", "C++", "Go", "Python"], correta: [0, 1, 2],
      explicacao: "C, C++ and Go are compiled; Java and Python are cited as interpreted." },
    { id: "c21-q06", cap: "cap21", topico: "python", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which of these Python identifiers raises SyntaxError?",
      opcoes: ["User_ID", "user_id", "4_passwd", "Count"], correta: [2],
      explicacao: "Identifiers cannot start with a digit; 4_passwd is invalid." },
    { id: "c21-q07", cap: "cap21", topico: "python", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "The material recommends using ______ spaces for each indentation level in Python.",
      correta: ["4", "four"],
      explicacao: "Four spaces per level; wrong indentation raises IndentationError." },
    { id: "c21-q08", cap: "cap21", topico: "paramiko", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which SSHClient method opens an interactive shell that lets you send several commands in sequence?",
      opcoes: ["connect()", "exec_command()", "invoke_shell()", "close()"], correta: [2],
      explicacao: "invoke_shell() opens the shell; commands go with send() and output is read with recv(). exec_command() runs one command at a time." },
    { id: "c21-q09", cap: "cap21", topico: "paramiko", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "In paramiko's connect() method, the only mandatory parameter is ______.",
      correta: ["hostname"],
      explicacao: "hostname is mandatory; port defaults to 22 and username, password and key_filename are empty by default." },
    { id: "c21-q10", cap: "cap21", topico: "exemplo", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "In the RSA login example, which configurations are done on the server?",
      opcoes: ["stelnet server enable", "ssh user client authentication-type rsa", "rsa peer-public-key rsa01 encoding-type openssh", "ssh-keygen -t rsa -b 4096"], correta: [0, 1, 2],
      explicacao: "<code>ssh-keygen</code> runs on the client (Windows) to generate the key pair; the other three commands are on the server." },
//@pt:glossario
    { termo: "Paramiko", nome: "Paramiko", definicao: "Módulo Python que implementa SSHv2; a classe SSHClient conecta, executa comandos e abre shells.", cap: "cap21" },
    { termo: "PVM", nome: "Python Virtual Machine", definicao: "Interpreta o bytecode (.pyc) do Python em instruções de máquina.", cap: "cap21" },
    { termo: "Ansible", nome: "Ansible", definicao: "Ferramenta aberta de automação em Python que usa SSH para configuração em lote.", cap: "cap21" },
    { termo: "API", nome: "Application Programming Interface", definicao: "Conjunto de funções predefinidas que permite a sistemas diferentes se comunicarem sem conhecer a implementação interna.", cap: "cap21" },
//@en:glossario
    { termo: "Paramiko", nome: "Paramiko", definicao: "Python module that implements SSHv2; the SSHClient class connects, runs commands and opens shells.", cap: "cap21" },
    { termo: "PVM", nome: "Python Virtual Machine", definicao: "Interprets Python bytecode (.pyc) into machine instructions.", cap: "cap21" },
    { termo: "Ansible", nome: "Ansible", definicao: "Open-source automation tool in Python that uses SSH for batch configuration.", cap: "cap21" },
    { termo: "API", nome: "Application Programming Interface", definicao: "A set of predefined functions that lets different systems communicate without knowing the internal implementation.", cap: "cap21" },
//@pt:comandos
    { tema: "Automação com paramiko (servidor)", cap: "cap21", itens: [
      { cmd: "ssh user client authentication-type rsa", desc: "Usuário SSH com autenticação por chave RSA." },
      { cmd: "rsa peer-public-key rsa01 encoding-type openssh", desc: "Cadastra a chave pública do cliente (formato OpenSSH)." },
      { cmd: "public-key-code begin", desc: "Início da colagem da chave pública." },
      { cmd: "peer-public-key end", desc: "Fim da chave pública." },
      { cmd: "ssh user client assign rsa-key rsa01", desc: "Atribui a chave ao usuário SSH." },
      { cmd: "screen-length 0 temporary", desc: "Desliga a paginação da saída na sessão atual." },
      { cmd: "ssh-keygen -t rsa -b 4096", desc: "Gera par de chaves RSA de 4096 bits no cliente (Windows)." }
    ]},
//@en:comandos
    { tema: "Automation with paramiko (server)", cap: "cap21", itens: [
      { cmd: "ssh user client authentication-type rsa", desc: "SSH user with RSA key authentication." },
      { cmd: "rsa peer-public-key rsa01 encoding-type openssh", desc: "Adds the client's public key (OpenSSH format)." },
      { cmd: "public-key-code begin", desc: "Start of pasting the public key." },
      { cmd: "peer-public-key end", desc: "End of the public key." },
      { cmd: "ssh user client assign rsa-key rsa01", desc: "Assigns the key to the SSH user." },
      { cmd: "screen-length 0 temporary", desc: "Turns off output paging in the current session." },
      { cmd: "ssh-keygen -t rsa -b 4096", desc: "Generates a 4096-bit RSA key pair on the client (Windows)." }
    ]},
//@pt:comparacoes
    { titulo: "Métodos do SSHClient", cap: "cap21", cabecalho: ["", "exec_command()", "invoke_shell()"], linhas: [
      ["Comandos", "Um por chamada", "Vários, com send()"],
      ["Retorno", "stdin, stdout, stderr", "Canal; saída lida com recv()"],
      ["Uso", "Consultas pontuais", "Sequência de comandos na CLI"]
    ]},
//@en:comparacoes
    { titulo: "SSHClient methods", cap: "cap21", cabecalho: ["", "exec_command()", "invoke_shell()"], linhas: [
      ["Commands", "One per call", "Several, with send()"],
      ["Returns", "stdin, stdout, stderr", "Channel; output read with recv()"],
      ["Use", "One-off queries", "Sequences of CLI commands"]
    ]},
