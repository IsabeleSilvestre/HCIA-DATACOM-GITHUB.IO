//@en:capitulos
    /* ============================== CHAPTER 3 ============================== */
    {
      id: "cap03",
      numero: 3,
      titulo: "Network device operating systems",
      fonte: "HCIA-Datacom V2.0, course “Network Device Operating Systems”",
      introducao: "What a network operating system is (YunShan OS and VRP), login methods, command structure and views, help and shortcuts, basic configuration, the file system and configuration file management. The material uses a CloudEngine S5755-H switch running YunShan OS.",
      topicos: [
        {
          id: "so",
          titulo: "Network operating system: YunShan OS and VRP",
          blocos: [
            { tipo: "texto", html: "The network operating system is the “brain” installed on routers, switches and firewalls. Functions: manage the hardware, forward and route data, support protocols, provide security and access control, configuration and monitoring." },
            { tipo: "texto", html: "Huawei's systems are <strong>YunShan OS</strong> and <strong>VRP (Versatile Routing Platform)</strong>. Both offer a <strong>CLI</strong> and a <strong>web interface</strong>. Both check the version with <code>display version</code>." },
            { tipo: "lista", titulo: "Functions common to both systems", itens: [
              "Unified user and management interface.",
              "Implement the control plane and define the interface specifications of the forwarding plane.",
              "Handle communication between the forwarding plane and the control plane."
            ]}
          ]
        },
        {
          id: "login",
          titulo: "Login methods: console, Telnet, STelnet and web",
          blocos: [
            { tipo: "tabela", titulo: "CLI vs. web", cabecalho: ["", "CLI", "Web"], linhas: [
              ["Advantage", "Fine-grained management", "Intuitive graphical interface"],
              ["Limitation", "You must know the commands", "Only some functions"],
              ["How to access", "Console, Telnet or STelnet", "HTTPS"]
            ]},
            { tipo: "definicoes", itens: [
              ["Console port", "Serial port; every device has one. It connects to the PC's COM port with a console cable (local login). Enabled by default. <strong>Only 1 user at a time</strong> (the console user ID is always 0)."],
              ["Telnet / STelnet", "Remote login over the network. STelnet creates a more secure connection than Telnet. The device can act as client or server."],
              ["User interface", "Console (login through the console port) or <strong>VTY</strong> (login through Telnet/STelnet). Up to 21 simultaneous VTY users (varies by model and version)."],
              ["Console parameters", "<strong>9600 bit/s, 8 data bits, 1 stop bit, no parity, no flow control</strong>. Example tool: PuTTY, Serial connection."],
              ["First console login", "Asks you to create a password of 8 to 16 characters."]
            ]},
            { tipo: "lista", titulo: "First web login", ordenada: true, itens: [
              "Connect the PC to the switch's management port (or the first Ethernet port).",
              "Hold the <strong>MODE button for 6 seconds</strong>; when the MST indicator is steady green, the default IP <strong>192.168.1.253/24</strong> is active.",
              "Put the PC on the same network (e.g. 192.168.1.1/24).",
              "Open <code>https://192.168.1.253:8443</code> (HTTPS, default port 8443), create the administrator account and change the initial password."
            ]},
            { tipo: "texto", html: "The web interface has the Monitor, Object, Configure, Diagnose and System tabs, plus a button that opens the CLI console." },
            { tipo: "prova", itens: [
              "How many users can log in through the console at the same time: 1.",
              "Default console parameters: 9600, 8, 1, no parity, no flow control.",
              "Web login uses HTTPS; console, Telnet and STelnet lead to the CLI."
            ]}
          ]
        },
        {
          id: "estrutura",
          titulo: "Command structure and views",
          blocos: [
            { tipo: "texto", html: "A command has a <strong>command word</strong> (the operation, e.g. <code>display</code>, <code>reboot</code>), <strong>keywords</strong> (narrow down or extend the command) and a <strong>parameter list</strong> (name + value pairs), all separated by spaces. In <code>display ip interface GE1/0/1</code>: command word <code>display</code>, keyword <code>ip</code>, parameter <code>interface</code> with value <code>GE1/0/1</code>." },
            { tipo: "tabela", titulo: "Command views", cabecalho: ["View", "Prompt", "What it is for"], linhas: [
              ["User", "<code>&lt;HUAWEI&gt;</code>", "First view after login. Only query and tool commands (e.g. ping, telnet); no configuration"],
              ["System", "<code>[HUAWEI]</code>", "Global parameters and access to the other views (<code>system-view</code>)"],
              ["Interface", "<code>[HUAWEI-GE1/0/1]</code>", "Interface parameters: physical, data link and IP"],
              ["Protocol", "<code>[HUAWEI-ospf-1]</code>", "Protocol parameters, e.g. OSPF"]
            ]},
            { tipo: "codigo", titulo: "Moving between views", codigo:
`<HUAWEI> system-view
[HUAWEI] interface GE 1/0/1
[HUAWEI-GE1/0/1] ip address 192.168.1.1 24
[HUAWEI-GE1/0/1] quit
[HUAWEI] ospf 1
[HUAWEI-ospf-1] area 0
[HUAWEI-ospf-1-area-0.0.0.0] return
<HUAWEI>` },
            { tipo: "lista", itens: [
              "<code>quit</code> goes back to the previous view; <code>return</code> (or Ctrl+Z) goes back to the user view.",
              "From the user view you can only enter the system view.",
              "In <code>interface GE X/Y/Z</code>: X = slot, Y = subcard, Z = interface number."
            ]},
            { tipo: "prova", itens: [
              "Recognize the view by the prompt: &lt; &gt; = user, [ ] = system and the others.",
              "The user view has no configuration commands."
            ]}
          ]
        },
        {
          id: "privilegios",
          titulo: "Privilege levels",
          blocos: [
            { tipo: "texto", html: "Each command has a privilege level, and a user can only run commands at or below their own level. By default, commands and users range from <strong>0 to 3</strong>." },
            { tipo: "tabela", titulo: "Command levels", cabecalho: ["Level", "Name", "Examples"], linhas: [
              ["0", "Visit", "Diagnostics (ping, tracert), access to other devices, some display commands"],
              ["1", "Monitoring", "System maintenance, display commands"],
              ["2", "Configuration", "Service configuration, routing commands and commands of each layer"],
              ["3", "Management", "File system, FTP, TFTP, privilege settings, debugging"]
            ]},
            { tipo: "codigo", titulo: "Change a command's level", codigo:
`[HUAWEI] command-privilege level level view view-name command-key` },
            { tipo: "lista", itens: [
              "Changing the default levels is not recommended.",
              "Not every display command is level 1: <code>display current-configuration</code> and <code>display saved-configuration</code> are <strong>level 3</strong>."
            ]}
          ]
        },
        {
          id: "ajuda",
          titulo: "Command editing, help, errors and shortcuts",
          blocos: [
            { tipo: "definicoes", itens: [
              ["Incomplete keyword", "Type just enough to identify a unique command: <code>d cu</code>, <code>di cu</code> and <code>dis cu</code> all work for display current-configuration; <code>d c</code> is ambiguous."],
              ["Tab", "Completes the keyword. With several options, pressing Tab repeatedly cycles through them; if none exists, the input stays the same."],
              ["? (full help)", "<code>?</code> alone lists the commands of the view; <code>command ?</code> (with a space) lists keywords and parameters. <code>&lt;cr&gt;</code> means the command can be run with Enter."],
              ["? (partial help)", "<code>d?</code> (no space) lists the keywords that start with “d”."],
              ["undo", "Restores the default (<code>undo sysname</code>), disables a function (<code>undo sftp server enable</code>) or deletes a setting (<code>undo ip address</code>)."],
              ["History", "<code>display history-command [ all-users ]</code>; up arrow or Ctrl+P (previous) and down arrow or Ctrl+N (next). Default: 10 commands per user; maximum 256 (<code>history-command max-size</code>). Cleared with <code>reset history-command</code>."]
            ]},
            { tipo: "tabela", titulo: "Error messages", cabecalho: ["Message", "Meaning"], linhas: [
              ["Unrecognized command", "Command or keyword not found"],
              ["Wrong parameter", "Wrong parameter type or value out of range"],
              ["Incomplete command", "The command is incomplete"],
              ["Too many parameters", "Too many parameters"],
              ["Ambiguous command", "The input is not specific enough"]
            ]},
            { tipo: "tabela", titulo: "Shortcut keys", cabecalho: ["Shortcut", "Function"], linhas: [
              ["Ctrl+G (default)", "display current-configuration (user-defined shortcut)"],
              ["Ctrl+L (default)", "display ip routing-table (user-defined shortcut)"],
              ["Ctrl+O (default)", "undo debugging all (user-defined shortcut)"],
              ["Ctrl+A / Ctrl+E", "Start / end of the line"],
              ["Ctrl+C", "Stops the current function"],
              ["Ctrl+X / Ctrl+Y", "Deletes everything to the left / the character at the cursor and everything to the right"],
              ["Ctrl+Z", "Returns to the user view"]
            ]},
            { tipo: "texto", html: "The user-defined shortcuts are Ctrl+G, Ctrl+L, Ctrl+O and Ctrl+U (set with <code>hotkey</code>), and only management-level users can define them." },
            { tipo: "prova", itens: [
              "Difference between “command ?” (with a space) and “d?” (no space).",
              "The three uses of undo.",
              "Interpret error messages, especially Incomplete and Ambiguous."
            ]}
          ]
        },
        {
          id: "basicos",
          titulo: "Basic configuration after the first login",
          blocos: [
            { tipo: "codigo", titulo: "Login messages", codigo:
`[HUAWEI] header login information text
[HUAWEI] header shell information text
[HUAWEI] system login information disable` },
            { tipo: "codigo", titulo: "Date, time and name", codigo:
`<HUAWEI> clock timezone time-zone-name { add | minus } offset
<HUAWEI> clock datetime [ utc ] HH:MM:SS YYYY-MM-DD
[HUAWEI] sysname host-name` },
            { tipo: "codigo", titulo: "Management address", codigo:
`<HUAWEI> system-view
[HUAWEI] interface meth 0/0/0
[HUAWEI-MEth0/0/0] ip address 192.168.1.10 24
[HUAWEI-MEth0/0/0] quit
[HUAWEI] interface GE 1/0/1
[HUAWEI-GE1/0/1] undo portswitch
[HUAWEI-GE1/0/1] ip address 10.1.1.1 24` },
            { tipo: "lista", itens: [
              "<code>header login</code>: message shown when the connection is activated (before logging in). <code>header shell</code>: message after a successful login.",
              "By default the device uses the <strong>UTC</strong> time zone; <code>add</code> adds and <code>minus</code> subtracts the offset.",
              "Default name: <strong>HUAWEI</strong>; <code>undo sysname</code> restores it.",
              "Management address on the management interface (MEth) or on a regular interface; on the latter, <code>undo portswitch</code> changes the port from Layer 2 to Layer 3."
            ]},
            { tipo: "prova", itens: [
              "header login (before login) vs. header shell (after login).",
              "undo portswitch turns the interface into a Layer 3 interface."
            ]}
          ]
        },
        {
          id: "arquivos",
          titulo: "File system and storage media",
          blocos: [
            { tipo: "tabela", titulo: "File types", cabecalho: ["Type", "Common extension", "Function"], linhas: [
              ["System software", ".cc", "Essential to start and run the device"],
              ["Patch", ".pat", "Fixes urgent problems in the software"],
              ["Configuration", ".cfg, .zip, .dat", "Stores commands so the device starts with them"]
            ]},
            { tipo: "tabela", titulo: "Storage media", cabecalho: ["Medium", "Function"], linhas: [
              ["SDRAM", "Runtime information, like a computer's memory"],
              ["NVRAM", "Log cache, written to flash when the timer expires or the cache is full"],
              ["Flash", "Non-volatile: system software and configuration files"],
              ["SD card", "Non-volatile, memory expansion, on the main board"],
              ["USB", "Treated as an interface; used for upgrades and transfers"]
            ]},
            { tipo: "tabela", titulo: "File management methods", cabecalho: ["Method", "When to use"], linhas: [
              ["Local", "User logged in via console, Telnet or STelnet"],
              ["TFTP", "Labs, good network, no complex interaction"],
              ["FTP", "When security is not a requirement; widely used for upgrades"],
              ["SFTP", "High security: log download, configuration backup"],
              ["SCP", "High security with efficient upload/download"]
            ]},
            { tipo: "texto", html: "With the device as a <strong>server</strong>: local management and TFTP. As a <strong>client</strong>: FTP, SFTP and SCP." },
            { tipo: "codigo", titulo: "File and directory commands", codigo:
`pwd
cd [ directory ]
dir [ /all ]
mkdir directory
rmdir directory
more file-name
copy source-filename destination-filename
move source-filename destination-filename
rename old-name new-name
delete [ /unreserved ] filename
undelete filename
reset recycle-bin` },
            { tipo: "lista", itens: [
              "<code>rmdir</code> only removes an empty directory.",
              "<code>delete</code> without <code>/unreserved</code> sends the file to the recycle bin (it can be recovered with <code>undelete</code>); with <code>/unreserved</code> the deletion is permanent. <code>delete</code> does not delete directories."
            ]}
          ]
        },
        {
          id: "configuracao",
          titulo: "Configuration file management",
          blocos: [
            { tipo: "tabela", titulo: "Configuration types", cabecalho: ["Type", "What it is"], linhas: [
              ["Factory configuration", "Default file <strong>default.cfg</strong>, shipped with the device"],
              ["Predefined configuration", "<strong>*.defcfg</strong> file, read at startup to prepare the system"],
              ["Current configuration", "The configuration in effect while the device is running"],
              ["Next-startup configuration", "The file chosen to load at the next boot"]
            ]},
            { tipo: "codigo", titulo: "Check configurations", codigo:
`display startup
display current-configuration [ include-default ]
display this
display saved-configuration
display saved-configuration last
display saved-configuration time
display configuration configuration-file` },
            { tipo: "codigo", titulo: "Save and choose the startup file", codigo:
`<HUAWEI> save [ configuration-file ]
[HUAWEI] configuration file auto-save
<HUAWEI> startup saved-configuration vrpcfg.zip
<HUAWEI> display startup
<HUAWEI> reboot
<HUAWEI> reboot fast` },
            { tipo: "lista", itens: [
              "Without saving, changes are lost on restart.",
              "<strong>Auto-save</strong>: saves when the current configuration differs from the startup one and the interval is reached (default 30 min, 30 to 43200) or the delay expires (default 5 min); default CPU threshold 50%.",
              "<code>display this</code> shows only the configuration of the current view.",
              "<code>reboot</code> asks whether to save; <code>reboot fast</code> does not ask.",
              "With no file set for the next boot, the device uses default.cfg or the predefined one; with neither, it starts with an empty configuration.",
              "A .cfg file is text; .zip is a compressed .cfg; .dat is exported from a Huawei device and cannot be edited by hand."
            ]},
            { tipo: "tabela", titulo: "Clearing configurations", cabecalho: ["", "reset saved-configuration", "reset factory-configuration"], linhas: [
              ["What it does", "Clears the startup configuration", "Returns to factory settings after a restart"],
              ["Deletes", "Only service configurations", "Services, data files, BIOS password, stack, NETCONF database"],
              ["Keeps", "Stack settings and BIOS password", "System software, patch, module and license"],
              ["When to use", "Incompatible file after an upgrade, or device moving to another environment", "Serious configuration errors, decommissioning or migrating the device"]
            ]},
            { tipo: "lista", titulo: "System software upgrade", ordenada: true, itens: [
              "Upload the new software and patch to the root directory (e.g. via SFTP) and check with <code>dir</code>.",
              "Save the current configuration: <code>save</code>.",
              "Set the next-startup software: <code>startup system-software newbasicsoft.cc</code>.",
              "Set the configuration file: <code>startup saved-configuration vrpcfg.zip</code>.",
              "Set the patch: <code>startup patch newpatch.PAT all</code>.",
              "Check with <code>display startup</code> and restart with <code>reboot fast</code>; then verify with <code>display version</code>."
            ]},
            { tipo: "prova", itens: [
              "Command to choose the next-startup configuration file: <code>startup saved-configuration</code> (file name with extension).",
              "Difference between reset saved-configuration and reset factory-configuration.",
              "reboot vs. reboot fast."
            ]}
          ]
        }
      ]
    },
//@en:flashcards
    // Chapter 3
    { id: "c03-f01", cap: "cap03", topico: "so", frente: "What are Huawei's network operating systems?", verso: "YunShan OS and VRP (Versatile Routing Platform)." },
    { id: "c03-f02", cap: "cap03", topico: "login", frente: "What are the ways to access the CLI?", verso: "Console port (local), Telnet and STelnet (remote). The web interface uses HTTPS." },
    { id: "c03-f03", cap: "cap03", topico: "login", frente: "How many users can log in through the console port at the same time?", verso: "Only 1. The console user ID is always 0." },
    { id: "c03-f04", cap: "cap03", topico: "login", frente: "Default console connection parameters?", verso: "9600 bit/s, 8 data bits, 1 stop bit, no parity, no flow control." },
    { id: "c03-f05", cap: "cap03", topico: "login", frente: "How many simultaneous VTY users does the material mention?", verso: "Up to 21 (varies by model and version)." },
    { id: "c03-f06", cap: "cap03", topico: "login", frente: "Default IP and port for the first web login of the switch in the material?", verso: "https://192.168.1.253:8443 (IP 192.168.1.253/24, activated by holding MODE for 6 s)." },
    { id: "c03-f07", cap: "cap03", topico: "estrutura", frente: "Parts of a command?", verso: "Command word, keywords and parameter list (name + value), separated by spaces." },
    { id: "c03-f08", cap: "cap03", topico: "estrutura", frente: "What can you do in the user view?", verso: "Only queries and tools (display, ping, telnet). To configure, enter the system view with system-view." },
    { id: "c03-f09", cap: "cap03", topico: "estrutura", frente: "Difference between quit and return?", verso: "quit goes back one view; return (or Ctrl+Z) goes straight to the user view." },
    { id: "c03-f10", cap: "cap03", topico: "privilegios", frente: "The 4 command privilege levels?", verso: "0 visit, 1 monitoring, 2 configuration, 3 management." },
    { id: "c03-f11", cap: "cap03", topico: "privilegios", frente: "What level is display current-configuration?", verso: "Level 3 (management), just like display saved-configuration." },
    { id: "c03-f12", cap: "cap03", topico: "ajuda", frente: "Three uses of the undo command?", verso: "Restore a default (undo sysname), disable a function (undo sftp server enable) and delete a setting (undo ip address)." },
    { id: "c03-f13", cap: "cap03", topico: "ajuda", frente: "Difference between “display ?” and “d?”?", verso: "With a space (full help) it lists the next keywords and parameters. Without a space (partial help) it lists keywords starting with those characters." },
    { id: "c03-f14", cap: "cap03", topico: "ajuda", frente: "How many commands does the history keep by default?", verso: "10 per user; configurable up to 256." },
    { id: "c03-f15", cap: "cap03", topico: "basicos", frente: "header login vs. header shell?", verso: "header login: message when the connection is activated, before logging in. header shell: message after a successful login." },
    { id: "c03-f16", cap: "cap03", topico: "basicos", frente: "What is undo portswitch for?", verso: "It changes the interface from Layer 2 to Layer 3 so it can get an IP address." },
    { id: "c03-f17", cap: "cap03", topico: "arquivos", frente: "Extensions of system software, patch and configuration files?", verso: "System software .cc; patch .pat; configuration .cfg, .zip or .dat." },
    { id: "c03-f18", cap: "cap03", topico: "arquivos", frente: "delete with and without /unreserved?", verso: "Without it: the file goes to the recycle bin (recover with undelete). With /unreserved: permanent deletion." },
    { id: "c03-f19", cap: "cap03", topico: "configuracao", frente: "How do you set the next-startup configuration file?", verso: "startup saved-configuration file-name (with extension). Check with display startup." },
    { id: "c03-f20", cap: "cap03", topico: "configuracao", frente: "reboot vs. reboot fast?", verso: "reboot asks whether to save the configuration; reboot fast restarts without asking." },
    { id: "c03-f21", cap: "cap03", topico: "configuracao", frente: "reset saved-configuration vs. reset factory-configuration?", verso: "The first clears only the service configurations of the startup file. The second returns to factory settings, also deleting stack, BIOS password and data files." },
//@en:questoes
    // Chapter 3
    { id: "c03-q01", cap: "cap03", topico: "login", tipo: "unica", fonte: "Material quiz (adapted)",
      enunciado: "How many users can be logged in at the same time through the console port of a Huawei device?",
      opcoes: ["1", "5", "15", "21"], correta: [0],
      explicacao: "Only one user can log in through the console port at a time; that is why the console user ID is always 0. The number 21 refers to VTY interfaces." },
    { id: "c03-q02", cap: "cap03", topico: "configuracao", tipo: "lacuna", fonte: "Material quiz (adapted)",
      enunciado: "To set the next-startup configuration file, use the command ______ followed by the file name with extension.",
      correta: ["startup saved-configuration"],
      explicacao: "The command <code>startup saved-configuration configuration-file</code> sets the next-startup configuration file. Check it with <code>display startup</code>." },
    { id: "c03-q03", cap: "cap03", topico: "login", tipo: "unica", fonte: "Generated from the material",
      enunciado: "What is the default rate of a console port connection?",
      opcoes: ["4800 bit/s", "9600 bit/s", "19200 bit/s", "115200 bit/s"], correta: [1],
      explicacao: "Default parameters: 9600 bit/s, 8 data bits, 1 stop bit, no parity and no flow control." },
    { id: "c03-q04", cap: "cap03", topico: "estrutura", tipo: "vf", fonte: "Generated from the material",
      enunciado: "In the user view you can run configuration commands, such as setting an interface's IP address.",
      correta: false,
      explicacao: "False. The user view only offers queries and tools (display, ping, telnet). To configure, you must enter the system view with <code>system-view</code>." },
    { id: "c03-q05", cap: "cap03", topico: "estrutura", tipo: "unica", fonte: "Generated from the material",
      enunciado: "From <code>[HUAWEI-ospf-1-area-0.0.0.0]</code>, which command takes you straight to the user view?",
      opcoes: ["<code>quit</code>", "<code>return</code>", "<code>system-view</code>", "<code>undo</code>"], correta: [1],
      explicacao: "<code>return</code> (or Ctrl+Z) goes straight back to the user view. <code>quit</code> goes back only one view." },
    { id: "c03-q06", cap: "cap03", topico: "privilegios", tipo: "unica", fonte: "Generated from the material",
      enunciado: "What is the privilege level of the <code>display current-configuration</code> command?",
      opcoes: ["0 (visit)", "1 (monitoring)", "2 (configuration)", "3 (management)"], correta: [3],
      explicacao: "Not every display command is level 1. The material points out that <code>display current-configuration</code> and <code>display saved-configuration</code> are level 3." },
    { id: "c03-q07", cap: "cap03", topico: "ajuda", tipo: "unica", fonte: "Generated from the material",
      enunciado: "When you type <code>&lt;HUAWEI&gt; d c</code>, which error does the system return?",
      opcoes: ["Unrecognized command", "Incomplete command", "Ambiguous command", "Too many parameters"], correta: [2],
      explicacao: "“d c” matches more than one command, so it is ambiguous. “d cu”, on the other hand, uniquely identifies display current-configuration." },
    { id: "c03-q08", cap: "cap03", topico: "ajuda", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "What is the <code>undo</code> command used for?",
      opcoes: ["Restoring a default setting", "Disabling a function", "Deleting a setting", "Restarting the device"], correta: [0, 1, 2],
      explicacao: "Examples from the material: <code>undo sysname</code> (restores the default), <code>undo sftp server enable</code> (disables) and <code>undo ip address</code> (deletes). Restarting is done with <code>reboot</code>." },
    { id: "c03-q09", cap: "cap03", topico: "basicos", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which command sets the message shown after a user logs in successfully?",
      opcoes: ["<code>header login</code>", "<code>header shell</code>", "<code>sysname</code>", "<code>system login information disable</code>"], correta: [1],
      explicacao: "<code>header shell</code> sets the message after login; <code>header login</code> is shown when the connection is activated, before login." },
    { id: "c03-q10", cap: "cap03", topico: "basicos", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "To use a regular interface as the management address, you must change it from Layer 2 to Layer 3 with the command ______.",
      correta: ["undo portswitch"],
      explicacao: "<code>undo portswitch</code> changes the interface mode from Layer 2 to Layer 3, so an IP address can be configured." },
    { id: "c03-q11", cap: "cap03", topico: "arquivos", tipo: "unica", fonte: "Generated from the material",
      enunciado: "What is the common extension of the system software file?",
      opcoes: [".cfg", ".pat", ".cc", ".dat"], correta: [2],
      explicacao: "System software: .cc. Patch: .pat. Configuration: .cfg, .zip or .dat." },
    { id: "c03-q12", cap: "cap03", topico: "configuracao", tipo: "vf", fonte: "Generated from the material",
      enunciado: "The <code>reboot fast</code> command asks whether you want to save the configuration before restarting.",
      correta: false,
      explicacao: "False. <code>reboot</code> asks whether to save; <code>reboot fast</code> restarts without asking." },
    { id: "c03-q13", cap: "cap03", topico: "configuracao", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "Which items are NOT deleted by <code>reset factory-configuration</code>?",
      opcoes: ["System software", "License", "Stack configuration", "BIOS password"], correta: [0, 1],
      explicacao: "reset factory-configuration deletes services, stack, BIOS password, NETCONF database and data files, but keeps the next-startup system software, patch, module and license." },
