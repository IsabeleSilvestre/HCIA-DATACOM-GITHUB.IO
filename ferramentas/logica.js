/* =========================================================================
   LÓGICA DO SITE — normalmente não é preciso editar daqui para baixo
   Seções: 0 utilitários e idioma (I18N) · 1 estado · 2 tema e idioma · 3 rotas
           4 painel · 5 resumos · 5b eNSP Pro · 6 flashcards · 7 questionário
           8 resultados · 9 extras · 10 eventos
   ========================================================================= */
(function () {
'use strict';

/* ------------------------------------------------------------------ 0. TEXTOS DA INTERFACE (I18N)
   Todo texto fixo da interface fica aqui, nos dois idiomas, com as MESMAS chaves.
   Valores podem ser texto ou função (para textos com números/plural).        */
const I18N = {
  pt: {
    'site.titulo': 'HCIA-Datacom V2 — Estudos',
    'site.inicio': 'Início',
    'site.secoes': 'Seções do site',
    'nav.painel': 'Início', 'nav.resumos': 'Resumos', 'nav.ensp': 'eNSP Pro', 'nav.flashcards': 'Flashcards',
    'nav.questionario': 'Questionário', 'nav.resultados': 'Resultados', 'nav.extras': 'Extras',
    'nav.quizAndamento': 'Questionário em andamento',
    // Animações dos resumos
    'anim.selo': 'Animação', 'anim.tocar': '▶ Reproduzir', 'anim.pausar': '⏸ Pausar', 'anim.repetir': '↺ Repetir',
    'anim.inicio': 'Voltar ao primeiro passo', 'anim.anterior': 'Passo anterior', 'anim.proximo': 'Próximo passo',
    'anim.passo': (i, n) => `Passo ${i} de ${n}`, 'anim.vazia': 'vazia',
    // Abas Simulado e Mock
    'nav.simulado': 'Simulado', 'nav.mock': 'Mock', 'nav.provaAndamento': 'Prova em andamento',
    'pv.titulo.simulado': 'Simulado', 'pv.titulo.mock': 'Mock',
    'pv.sub.simulado': n => `${n} questões transcritas das capturas de um simulado (material/simulado). Quase nenhuma captura mostrava o gabarito: nesses casos a resposta foi conferida no material do curso, e a questão leva a etiqueta “Gabarito conferido no material”.`,
    'pv.sub.mock': n => `${n} questões do mock (material/mock), com o gabarito mostrado nas próprias capturas. As explicações foram escritas a partir do material do curso.`,
    'pv.total': 'Questões', 'pv.gabCaptura': 'Gabarito da captura', 'pv.gabMaterial': 'Gabarito pelo material',
    'pv.capitulos': 'Capítulos cobertos', 'pv.ultima': 'Última nota', 'pv.melhor': 'Melhor nota',
    'pv.gabVisivelTitulo': 'O gabarito desta questão aparece na captura original.',
    'pv.gabMaterialTitulo': 'O gabarito desta questão não aparecia na captura; a resposta foi definida pelo conteúdo do material do curso.',
    'pv.comoFazer': 'Como fazer', 'pv.modoNome.prova': 'Prova', 'pv.modoNome.treino': 'Treino',
    'pv.modoProvaSub': 'correção só no final', 'pv.modoTreinoSub': 'correção a cada questão',
    'pv.ordem': 'Ordem das questões', 'pv.ordemOriginal': 'Original', 'pv.ordemAleatoria': 'Embaralhada',
    'pv.qtd': n => `Quantidade de questões (máximo ${n})`,
    'pv.dicaQtd': 'Com a ordem original e menos questões, a prova começa pela primeira. Embaralhe para sortear questões de todo o banco.',
    'pv.comecar': (modo, n) => `Começar ${modo === 'treino' ? 'treino' : 'prova'} com ${n} ${n === 1 ? 'questão' : 'questões'}`,
    'pv.historico': 'Tentativas anteriores', 'pv.historicoVazio': 'Você ainda não fez esta prova.',
    'pv.verResultado': 'Ver resultado',
    'pv.linhaHist': (data, modo, a, tot, p) => `${data}, ${modo}: ${a} de ${tot} (${p}%)`,
    'pv.questaoDe': (tit, modo, i, n) => `${tit} (${modo.toLowerCase()}): questão ${i} de ${n}`,
    'pv.finalizar': 'Finalizar e ver resultado',
    'pv.legenda': 'Azul: respondida. Contorno: questão atual.',
    'pv.figAlt': 'Figura da questão (topologia ou saída de comando)',
    'pv.confirmaFinalizar': 'Finalizar a prova e ver o resultado?',
    'pv.confirmaSemResp': n => `Ainda ${n === 1 ? 'há 1 questão' : `há ${n} questões`} sem resposta, que contam como erradas. Finalizar mesmo assim?`,
    'pv.confirmaSairTreino': 'Nenhuma questão foi corrigida. Sair do treino sem salvar resultado?',
    'pv.resTitulo': tit => `Resultado: ${tit}`,
    'pv.resFeito': (modo, data) => `${modo} feito em ${data}.`,
    'pv.irInicio': 'Início da prova', 'pv.novaTentativa': 'Nova tentativa',
    'pv.erradasN': 'Erradas', 'pv.emBranco': 'Em branco',
    'pv.diagTitulo': 'Diagnóstico',
    'pv.diag.bom': p => `${p}% de acerto: bom nível. Revise os temas que ainda falharam, refaça as erradas e repita a prova em alguns dias com a ordem embaralhada para confirmar que o resultado se mantém.`,
    'pv.diag.medio': p => `${p}% de acerto: perto da meta de 80%. Siga o plano abaixo, um capítulo por vez (resumo, flashcards e questões do capítulo), e refaça as erradas antes de tentar de novo.`,
    'pv.diag.fraco': p => `${p}% de acerto: a base ainda precisa de reforço. Volte aos resumos dos capítulos do plano abaixo, na ordem indicada, e treine as questões de cada capítulo antes de refazer a prova.`,
    'pv.plano': 'Plano de estudo sugerido',
    'pv.planoSub': lim => `Capítulos com acerto abaixo de ${lim}%, do que mais tirou pontos para o que menos tirou. Siga na ordem.`,
    'pv.planoVazio': lim => `Nenhum capítulo ficou abaixo de ${lim}%. Para subir ainda mais, use as sugestões abaixo.`,
    'pv.planoAcerto': (a, tot, p) => `${a} de ${tot} (${p}%)`,
    'pv.planoTopicos': 'Tópicos com erro:',
    'pv.treinarCap': 'Treinar questões', 'pv.lab': 'Lab eNSP Pro',
    'pv.extras': 'Outras sugestões',
    'pv.refazerErradas': n => `Refaça ${n === 1 ? 'a questão errada' : `as ${n} questões erradas`} em modo treino, lendo a explicação de cada uma.`,
    'pv.refazer': 'Refazer erradas',
    'pv.emBrancoDica': n => `${n === 1 ? '1 questão ficou' : `${n} questões ficaram`} em branco. Na prova, responda tudo: questão em branco sempre conta como erro.`,
    'pv.fazerCompleta': 'Faça a prova completa, em modo prova, para ter uma nota comparável entre tentativas.',
    'pv.outraProva': tit => `Teste também o que aprendeu na aba ${tit}.`,
    'pv.erradas': n => `Questões erradas ou em branco (${n})`,
    'pv.nenhumaErrada': 'Nenhuma questão errada nesta tentativa.',
    'tema.claro': 'Mudar para o tema claro', 'tema.escuro': 'Mudar para o tema escuro', 'tema.aria': 'Alternar tema claro/escuro',
    'idioma.titulo': 'Mudar para inglês', 'idioma.aria': 'Idioma: português. Mudar para inglês',
    'idioma.mudou': 'Idioma: português',

    'geral.capitulo': n => `Capítulo ${n}`,
    'geral.geral': 'Geral',
    'geral.copiar': 'Copiar',
    'geral.comandos': 'Comandos',
    'geral.copiado': 'Comando copiado',
    'geral.naoCopiou': 'Não foi possível copiar. Selecione o texto manualmente.',
    'geral.salvarBloqueado': 'O navegador bloqueou o salvamento. Use Extras > Backup para exportar.',
    'geral.aConfirmar': 'a confirmar',
    'geral.aConfirmarTitulo': 'Ainda não confirmado pelo material',
    'geral.fonte': f => `Fonte: ${f}`,
    'geral.provaTitulo': 'Costuma cair na prova',
    'geral.abrir': 'Abrir',
    'geral.revisar': 'Revisar',
    'geral.resumo': 'Resumo',
    'geral.exemplo': 'exemplo',
    'geral.conteudoExemplo': 'Conteúdo de exemplo.',

    // Painel
    'painel.titulo': 'Seu progresso',
    'painel.sub': 'Resumo do que você já estudou e do que falta. Tudo fica salvo neste navegador.',
    'painel.semArmazenamento': 'Este navegador não está permitindo salvar o progresso. Exporte um backup em Extras &gt; Backup ao final de cada sessão.',
    'painel.temExemplo': 'Parte do conteúdo ainda é de exemplo e será trocada pelo material oficial.',
    'painel.capsEstudados': 'Capítulos estudados',
    'painel.cardsDominados': 'Flashcards dominados',
    'painel.acertoQuiz': 'Acerto nos questionários',
    'painel.questoesResp': 'Questões já respondidas',
    'painel.labsEnsp': 'Labs do eNSP Pro concluídos',
    'painel.de': n => ` de ${n}`,
    'painel.porCapitulo': 'Por capítulo',
    'painel.colCapitulo': 'Capítulo', 'painel.colStatus': 'Status', 'painel.colCards': 'Cards dominados', 'painel.colAcerto': 'Acerto',
    'painel.estudado': 'Estudado', 'painel.pendente': 'Pendente',
    'painel.btnFlashcards': 'Flashcards', 'painel.btnTreinar': 'Treinar',
    'painel.nenhumCap': 'Nenhum capítulo cadastrado.',
    'painel.proximoPasso': 'Próximo passo',
    'painel.estudarCap': n => `Estudar o capítulo ${n}`,
    'painel.abrirResumo': 'Abrir resumo',
    'painel.todosEstudados': 'Todos os capítulos estão marcados como estudados.',
    'painel.cardsHoje': n => `${n} flashcard${n === 1 ? '' : 's'} para revisar hoje`,
    'painel.simuladoCrono': 'Simulado com cronômetro',
    'painel.montar': 'Montar',
    'painel.proximoLab': t => `Praticar no eNSP Pro: ${t}`,
    'painel.continuar': 'Continuar',
    'painel.ultimas': 'Últimas tentativas',
    'painel.nenhumaTentativa': 'Nenhum questionário feito ainda.',
    'painel.verAnalise': 'Ver análise',

    // Resumos
    'resumos.nenhum': 'Nenhum capítulo cadastrado ainda.',
    'resumos.capitulo': 'Capítulo',
    'resumos.capitulos': 'Capítulos',
    'resumos.estudado': 'Estudado',
    'resumos.btnEstudado': '✓ Estudado',
    'resumos.btnMarcar': 'Marcar como estudado',
    'resumos.marcadoToast': 'Capítulo marcado como estudado',
    'resumos.anotacoes': 'Minhas anotações',
    'resumos.anotacoesSub': 'Salvas automaticamente. Também aparecem em Extras &gt; Anotações.',
    'resumos.anotacoesPh': 'Dúvidas, macetes, o que errei...',
    'resumos.flashcardsCap': 'Flashcards deste capítulo',
    'resumos.treinar': 'Treinar questões',
    'resumos.praticar': 'Praticar no eNSP Pro',
    'nota.salvando': 'Salvando…', 'nota.salvo': 'Salvo ✓',

    // eNSP Pro
    'ensp.titulo': 'eNSP Pro',
    'ensp.sub': 'Laboratórios guiados para praticar no simulador, com base no Lab Guide oficial. Marque cada passo concluído: o progresso fica salvo.',
    'ensp.guias': 'Guias',
    'ensp.guia': 'Guia',
    'ensp.nenhum': 'Nenhum guia do eNSP Pro cadastrado ainda.',
    'ensp.objetivo': 'Objetivo',
    'ensp.topologia': 'Topologia',
    'ensp.passos': 'Passo a passo',
    'ensp.passo': n => `Passo ${n}`,
    'ensp.concluiPasso': 'Concluí este passo',
    'ensp.verificacao': 'Verificação',
    'ensp.problemas': 'Erros comuns',
    'ensp.progresso': (a, t) => `${a} de ${t} passos`,
    'ensp.concluido': 'Concluído',
    'ensp.teoria': n => `Teoria: capítulo ${n}`,
    'ensp.limpar': 'Desmarcar todos os passos',
    'ensp.limparConfirma': 'Desmarcar todos os passos deste guia?',
    'ensp.fontes': 'Fontes',
    'ensp.anterior': 'Guia anterior',
    'ensp.proximo': 'Próximo guia',
    'ensp.labConcluido': 'Lab concluído. Bom trabalho!',

    // Flashcards
    'fc.titulo': 'Flashcards',
    'fc.sub': 'Acertou, o cartão volta mais tarde (1, 3, 7, 15 e 30 dias). Errou, ele volta para a fila de hoje. Um cartão fica "dominado" após 3 acertos seguidos.',
    'fc.capitulo': 'Capítulo', 'fc.todosCaps': 'Todos os capítulos',
    'fc.status': 'Status', 'fc.todos': 'Todos', 'fc.naoseiNovos': 'Não sei (inclui novos)',
    'fc.modo': 'Modo', 'fc.todosCartoes': 'Todos os cartões', 'fc.soDevidos': 'Só os de revisão de hoje', 'fc.soErrei': 'Só os que errei',
    'fc.embaralhar': 'Embaralhar', 'fc.recomecar': 'Recomeçar',
    'fc.st.naosei': 'Não sei', 'fc.st.quase': 'Quase', 'fc.st.dominado': 'Dominado',
    'fc.revisarHoje': 'Para revisar hoje',
    'fc.nenhumErrado': 'Nenhum cartão errado com esses filtros. Bom sinal.',
    'fc.nenhum': 'Nenhum cartão com esses filtros.',
    'fc.mostrarTodos': 'Mostrar todos os cartões',
    'fc.sessaoConcluida': 'Sessão concluída',
    'fc.resumoSessao': (a, e, n) => `${a} acerto${a === 1 ? '' : 's'} e ${e} erro${e === 1 ? '' : 's'} em ${n} cartões.`,
    'fc.revisarErrados': 'Revisar só os que errei',
    'fc.aria': 'Cartão. Clique para virar.',
    'fc.dicaVirar': 'Clique ou aperte <kbd>Espaço</kbd> para ver a resposta',
    'fc.verNoResumo': 'Ver no resumo',
    'fc.errei': '✗ Errei', 'fc.virar': 'Virar', 'fc.acertei': '✓ Acertei',
    'fc.info': (i, n, a, e) => `Cartão ${i} de ${n}. Nesta sessão: ${a} acertos, ${e} erros.`,

    // Questionário
    'q.tipo.unica': 'Escolha única', 'q.tipo.multipla': 'Múltipla escolha', 'q.tipo.vf': 'Verdadeiro ou falso', 'q.tipo.lacuna': 'Lacuna',
    'q.titulo': 'Questionário',
    'q.sub': 'No treino você vê a resposta e a explicação na hora. No simulado o cronômetro corre e a correção vem no final.',
    'q.modo': 'Modo', 'q.treino': 'Treino', 'q.treinoSub': 'feedback imediato',
    'q.simulado': 'Simulado', 'q.simuladoSub': 'cronômetro, correção no final',
    'q.capsTemas': 'Capítulos e temas', 'q.nenhumaQuestao': 'Nenhuma questão cadastrada.',
    'q.marcarTodos': 'Marcar todos', 'q.desmarcarTodos': 'Desmarcar todos',
    'q.tipos': 'Tipos de questão',
    'q.quais': 'Quais questões', 'q.f.todas': 'Todas', 'q.f.novas': 'Só as que nunca respondi',
    'q.f.erradas': 'Só as que errei da última vez', 'q.f.marcadas': 'Só as marcadas para revisar',
    'q.quantidade': n => `Quantidade (máx. ${n})`,
    'q.tempoMin': 'Tempo (minutos)',
    'q.comecar': (modo, n) => `Começar ${modo === 'simulado' ? 'simulado' : 'treino'} com ${n} questões`,
    'q.marcadasTitulo': n => `Marcadas para revisar (${n})`,
    'q.remover': 'Remover',
    'q.treinarMarcadas': 'Treinar só as marcadas',
    'q.marcadasVazio': 'Durante o questionário, use "Marcar para revisar" nas questões que quiser rever depois.',
    'q.nenhumaFiltro': 'Nenhuma questão encontrada com esses filtros.',
    'q.tempoEsgotado': 'Tempo esgotado. Simulado finalizado.',
    'q.verdadeiro': 'Verdadeiro', 'q.falso': 'Falso', 'q.letraV': 'V', 'q.letraF': 'F',
    'q.semResposta': 'sem resposta', 'q.ou': ' ou ',
    'q.lacunaPh': 'Digite a resposta e aperte Enter',
    'q.instr.unica': 'Selecione uma alternativa.', 'q.instr.multipla': 'Mais de uma alternativa correta. Selecione todas.',
    'q.instr.vf': 'A afirmação é verdadeira ou falsa?', 'q.instr.lacuna': 'Complete a lacuna.',
    'q.correto': 'Correto.', 'q.incorreto': 'Incorreto.', 'q.respCorreta': 'Resposta correta:',
    'q.revisarResumo': (c, tp) => `Revisar no resumo: ${c}, ${tp}`,
    'q.encerrar': 'Encerrar e ver resultado', 'q.verResultado': 'Ver resultado', 'q.proxima': 'Próxima',
    'q.confirmar': 'Confirmar resposta', 'q.anterior': '← Anterior', 'q.proximaSeta': 'Próxima →',
    'q.finalizarSimulado': 'Finalizar simulado',
    'q.questaoDe': (modo, i, n) => `${modo === 'treino' ? 'Treino' : 'Simulado'}: questão ${i} de ${n}`,
    'q.marcada': 'Marcada para revisar', 'q.marcar': 'Marcar para revisar',
    'q.navegar': 'Navegar entre questões', 'q.questaoN': n => `Questão ${n}`,
    'q.legenda': 'Azul: respondida. Ponto laranja: marcada para revisar.',
    'q.escolhaAntes': 'Escolha uma resposta antes de confirmar.',
    'q.confirmaSemResp': 'Você ainda não confirmou nenhuma resposta. Encerrar sem gerar resultado?',
    'q.confirmaSemRespSim': n => `Há ${n} questão(ões) sem resposta, que contam como erro. Finalizar mesmo assim?`,
    'q.confirmaFinalizar': 'Finalizar o simulado?',

    // Resultados
    'res.titulo': 'Resultado e análise',
    'res.vazio': 'A análise aparece aqui quando você termina um questionário.',
    'res.fazer': 'Fazer um questionário',
    'res.modo.treino': 'Treino', 'res.modo.simulado': 'Simulado',
    'res.feitoEm': (modo, data, esg) => `${modo} feito em ${data}${esg ? ', finalizado por tempo esgotado' : ''}.`,
    'res.outras': 'Outras tentativas',
    'res.deAcerto': 'de acerto',
    'res.nota': 'Nota', 'res.notaValor': (a, t) => `${a} de ${t}`,
    'res.tempo': 'Tempo gasto', 'res.media': 'Média por questão',
    'res.referencia': p => `Referência de ${p}%`, 'res.atingida': 'Atingida', 'res.naoAtingida': 'Não atingida',
    'res.porCap': 'Desempenho por capítulo', 'res.porTopico': 'Por tópico',
    'res.fracos': 'Temas mais fracos',
    'res.reviseTopico': (c, tp) => `Revise o ${c}, tópico “${tp}”`,
    'res.nenhumFraco': p => `Nenhum tópico abaixo de ${p}% nesta tentativa.`,
    'res.proximos': 'Próximos passos',
    'res.refacaErradas': n => `Refaça as ${n} questões que você errou, em modo treino.`,
    'res.refazerErradas': 'Refazer erradas',
    'res.releia': (c, tit) => `Releia o resumo e refaça os flashcards do ${c}${tit ? ` (${tit})` : ''}.`,
    'res.labCap': tit => `Pratique no eNSP Pro: ${tit}.`,
    'res.bomTreino': 'Bom desempenho no treino. Teste-se agora com o cronômetro.',
    'res.montarSimulado': 'Montar simulado',
    'res.avance': n => `Avance para o capítulo ${n}.`,
    'res.mantenha': 'Mantenha a revisão com os flashcards do dia e simulados periódicos.',
    'res.cardsHoje': n => `Há ${n} flashcards para revisar hoje.`,
    'res.continue': 'Continue revisando os flashcards e faça um novo questionário.',
    'res.erradas': n => `Questões erradas (${n})`,
    'res.suaResp': 'Sua resposta', 'res.correta': 'Correta',
    'res.nenhumaErrada': 'Você não errou nenhuma questão nesta tentativa.',
    'res.aria': p => `${p}% de acerto`,

    // Extras
    'ext.titulo': 'Extras',
    'ext.glossario': 'Glossário', 'ext.comandos': 'Comandos VRP', 'ext.comparacoes': 'Comparações',
    'ext.anotacoes': 'Anotações', 'ext.plano': 'Plano de estudos', 'ext.backup': 'Backup',
    'ext.glosExemplo': 'Termos marcados com "a confirmar" ainda não foram conferidos com o material.',
    'ext.glosBusca': 'Buscar sigla ou termo (ex.: OSPF, VLAN)', 'ext.glosAria': 'Buscar no glossário',
    'ext.glosNada': 'Nenhum termo encontrado.',
    'ext.cmdExemplo': 'Temas marcados com "a confirmar" ainda não foram conferidos com o material.',
    'ext.cmdBusca': 'Buscar comando ou descrição (ex.: vlan, ospf, save)', 'ext.cmdAria': 'Buscar comando',
    'ext.cmdNada': 'Nenhum comando encontrado.',
    'ext.compNada': 'Nenhuma tabela cadastrada.',
    'ext.notaCap': 'Capítulo', 'ext.notaPh': 'Escreva suas anotações deste capítulo...',
    'ext.capsComNotas': 'Capítulos com anotações', 'ext.nenhumaNota': 'Nenhuma anotação ainda.',
    'ext.planoProgresso': 'Progresso do plano', 'ext.planoDe': (a, t) => `${a} de ${t}`,
    'ext.planoPorCap': 'Por capítulo', 'ext.planoAuto': 'Estas tarefas são marcadas sozinhas conforme o seu progresso.',
    'ext.planoLer': 'Ler o resumo e marcar como estudado',
    'ext.planoDominar': (m, a, t) => `Dominar ${m}% dos flashcards (${a}/${t})`,
    'ext.planoAcertar': (m, a, t) => `Acertar ${m}% das questões na última tentativa (${a}/${t})`,
    'ext.planoEnsp': 'Laboratórios no eNSP Pro',
    'ext.planoEnspSub': 'Marcadas sozinhas quando você conclui todos os passos do guia.',
    'ext.planoLab': (tit, a, t) => `Concluir “${tit}” (${a}/${t} passos)`,
    'ext.minhas': 'Minhas tarefas', 'ext.excluir': 'Excluir', 'ext.minhasVazio': 'Adicione tarefas próprias abaixo.',
    'ext.novaTarefaPh': 'Ex.: Montar laboratório de VLAN no simulador', 'ext.novaTarefaAria': 'Nova tarefa', 'ext.adicionar': 'Adicionar',
    'ext.bkTitulo': 'Salvar e restaurar progresso',
    'ext.bkAuto': 'Seu progresso é salvo automaticamente neste navegador.',
    'ext.bkSemAuto': '<strong>Este navegador não está salvando o progresso automaticamente.</strong> Exporte um backup ao final de cada sessão.',
    'ext.bkExplica': 'Para passar para outro computador ou celular, ou para não perder nada ao limpar o navegador, exporte um arquivo JSON e importe no outro lugar. O idioma e o tema escolhidos também vão no backup.',
    'ext.bkTamanho': (kb, t, c) => `Tamanho atual dos dados: ${kb} KB. ${t} tentativas, ${c} cartões praticados.`,
    'ext.bkExportar': 'Exportar progresso (.json)', 'ext.bkImportar': 'Importar progresso',
    'ext.apagarTitulo': 'Apagar progresso',
    'ext.apagarSub': 'Apaga anotações, flashcards, resultados, passos do eNSP Pro e o plano deste navegador. O conteúdo de estudo, o idioma e o tema não são afetados.',
    'ext.apagarBtn': 'Apagar todo o progresso',
    'ext.apagarConfirma': 'Apagar todo o progresso salvo neste navegador? Isso não pode ser desfeito.',
    'ext.apagado': 'Progresso apagado',
    'ext.exportado': 'Progresso exportado', 'ext.importado': 'Progresso importado',
    'ext.invalido': 'Arquivo inválido: escolha um JSON exportado por este site.'
  },

  en: {
    'site.titulo': 'HCIA-Datacom V2 — Study',
    'site.inicio': 'Home',
    'site.secoes': 'Site sections',
    'nav.painel': 'Home', 'nav.resumos': 'Summaries', 'nav.ensp': 'eNSP Pro', 'nav.flashcards': 'Flashcards',
    'nav.questionario': 'Quiz', 'nav.resultados': 'Results', 'nav.extras': 'Extras',
    'nav.quizAndamento': 'Quiz in progress',
    // Summary animations
    'anim.selo': 'Animation', 'anim.tocar': '▶ Play', 'anim.pausar': '⏸ Pause', 'anim.repetir': '↺ Replay',
    'anim.inicio': 'Back to the first step', 'anim.anterior': 'Previous step', 'anim.proximo': 'Next step',
    'anim.passo': (i, n) => `Step ${i} of ${n}`, 'anim.vazia': 'empty',
    // Simulado and Mock tabs
    'nav.simulado': 'Practice exam', 'nav.mock': 'Mock', 'nav.provaAndamento': 'Exam in progress',
    'pv.titulo.simulado': 'Practice exam', 'pv.titulo.mock': 'Mock',
    'pv.sub.simulado': n => `${n} questions transcribed from screenshots of a practice exam (material/simulado). Almost no screenshot showed the answer: in those cases the answer was checked against the course material, and the question carries the label “Answer checked against the material”.`,
    'pv.sub.mock': n => `${n} questions from the mock exam (material/mock), with the answer key shown in the screenshots themselves. The explanations were written from the course material.`,
    'pv.total': 'Questions', 'pv.gabCaptura': 'Answer from screenshot', 'pv.gabMaterial': 'Answer from material',
    'pv.capitulos': 'Chapters covered', 'pv.ultima': 'Last score', 'pv.melhor': 'Best score',
    'pv.gabVisivelTitulo': 'The answer to this question is shown in the original screenshot.',
    'pv.gabMaterialTitulo': 'The answer to this question was not shown in the screenshot; it was set from the course material.',
    'pv.comoFazer': 'How to take it', 'pv.modoNome.prova': 'Exam', 'pv.modoNome.treino': 'Practice',
    'pv.modoProvaSub': 'graded at the end', 'pv.modoTreinoSub': 'graded after each question',
    'pv.ordem': 'Question order', 'pv.ordemOriginal': 'Original', 'pv.ordemAleatoria': 'Shuffled',
    'pv.qtd': n => `Number of questions (up to ${n})`,
    'pv.dicaQtd': 'With the original order and fewer questions, the exam starts from the first one. Shuffle to draw questions from the whole bank.',
    'pv.comecar': (modo, n) => `Start ${modo === 'treino' ? 'practice' : 'exam'} with ${n} question${n === 1 ? '' : 's'}`,
    'pv.historico': 'Previous attempts', 'pv.historicoVazio': 'You have not taken this exam yet.',
    'pv.verResultado': 'See result',
    'pv.linhaHist': (data, modo, a, tot, p) => `${data}, ${modo}: ${a} of ${tot} (${p}%)`,
    'pv.questaoDe': (tit, modo, i, n) => `${tit} (${modo.toLowerCase()}): question ${i} of ${n}`,
    'pv.finalizar': 'Finish and see result',
    'pv.legenda': 'Blue: answered. Outline: current question.',
    'pv.figAlt': 'Question figure (topology or command output)',
    'pv.confirmaFinalizar': 'Finish the exam and see the result?',
    'pv.confirmaSemResp': n => `${n === 1 ? '1 question is' : `${n} questions are`} still unanswered and will count as wrong. Finish anyway?`,
    'pv.confirmaSairTreino': 'No question was graded. Leave practice without saving a result?',
    'pv.resTitulo': tit => `Result: ${tit}`,
    'pv.resFeito': (modo, data) => `${modo} taken on ${data}.`,
    'pv.irInicio': 'Exam start page', 'pv.novaTentativa': 'New attempt',
    'pv.erradasN': 'Wrong', 'pv.emBranco': 'Blank',
    'pv.diagTitulo': 'Diagnosis',
    'pv.diag.bom': p => `${p}% correct: a good level. Review the topics that still failed, redo the wrong questions and repeat the exam in a few days in shuffled order to confirm the result holds.`,
    'pv.diag.medio': p => `${p}% correct: close to the 80% goal. Follow the plan below one chapter at a time (summary, flashcards and the chapter's questions) and redo the wrong questions before trying again.`,
    'pv.diag.fraco': p => `${p}% correct: the basics still need work. Go back to the summaries of the chapters in the plan below, in the order shown, and practice each chapter's questions before retaking the exam.`,
    'pv.plano': 'Suggested study plan',
    'pv.planoSub': lim => `Chapters below ${lim}% correct, from the one that cost the most points to the one that cost the least. Follow them in order.`,
    'pv.planoVazio': lim => `No chapter fell below ${lim}%. To go further, use the suggestions below.`,
    'pv.planoAcerto': (a, tot, p) => `${a} of ${tot} (${p}%)`,
    'pv.planoTopicos': 'Topics with mistakes:',
    'pv.treinarCap': 'Practice questions', 'pv.lab': 'eNSP Pro lab',
    'pv.extras': 'Other suggestions',
    'pv.refazerErradas': n => `Redo ${n === 1 ? 'the wrong question' : `the ${n} wrong questions`} in practice mode, reading each explanation.`,
    'pv.refazer': 'Redo wrong ones',
    'pv.emBrancoDica': n => `${n === 1 ? '1 question was' : `${n} questions were`} left blank. In the exam, answer everything: a blank question always counts as wrong.`,
    'pv.fazerCompleta': 'Take the full exam in exam mode to get a score you can compare between attempts.',
    'pv.outraProva': tit => `Also test what you learned in the ${tit} tab.`,
    'pv.erradas': n => `Wrong or blank questions (${n})`,
    'pv.nenhumaErrada': 'No wrong questions in this attempt.',
    'tema.claro': 'Switch to light theme', 'tema.escuro': 'Switch to dark theme', 'tema.aria': 'Toggle light/dark theme',
    'idioma.titulo': 'Switch to Portuguese', 'idioma.aria': 'Language: English. Switch to Portuguese',
    'idioma.mudou': 'Language: English',

    'geral.capitulo': n => `Chapter ${n}`,
    'geral.geral': 'General',
    'geral.copiar': 'Copy',
    'geral.comandos': 'Commands',
    'geral.copiado': 'Command copied',
    'geral.naoCopiou': 'Could not copy. Select the text manually.',
    'geral.salvarBloqueado': 'The browser blocked saving. Use Extras > Backup to export.',
    'geral.aConfirmar': 'to be confirmed',
    'geral.aConfirmarTitulo': 'Not yet confirmed against the material',
    'geral.fonte': f => `Source: ${f}`,
    'geral.provaTitulo': 'Likely on the exam',
    'geral.abrir': 'Open',
    'geral.revisar': 'Review',
    'geral.resumo': 'Summary',
    'geral.exemplo': 'example',
    'geral.conteudoExemplo': 'Example content.',

    'painel.titulo': 'Your progress',
    'painel.sub': 'An overview of what you have studied and what is left. Everything is saved in this browser.',
    'painel.semArmazenamento': 'This browser is not allowing progress to be saved. Export a backup in Extras &gt; Backup at the end of each session.',
    'painel.temExemplo': 'Some content is still an example and will be replaced by the official material.',
    'painel.capsEstudados': 'Chapters studied',
    'painel.cardsDominados': 'Flashcards mastered',
    'painel.acertoQuiz': 'Quiz accuracy',
    'painel.questoesResp': 'Questions answered',
    'painel.labsEnsp': 'eNSP Pro labs completed',
    'painel.de': n => ` of ${n}`,
    'painel.porCapitulo': 'By chapter',
    'painel.colCapitulo': 'Chapter', 'painel.colStatus': 'Status', 'painel.colCards': 'Cards mastered', 'painel.colAcerto': 'Accuracy',
    'painel.estudado': 'Studied', 'painel.pendente': 'Pending',
    'painel.btnFlashcards': 'Flashcards', 'painel.btnTreinar': 'Practice',
    'painel.nenhumCap': 'No chapters yet.',
    'painel.proximoPasso': 'Next step',
    'painel.estudarCap': n => `Study chapter ${n}`,
    'painel.abrirResumo': 'Open summary',
    'painel.todosEstudados': 'All chapters are marked as studied.',
    'painel.cardsHoje': n => `${n} flashcard${n === 1 ? '' : 's'} to review today`,
    'painel.simuladoCrono': 'Timed mock exam',
    'painel.montar': 'Set up',
    'painel.proximoLab': t => `Practice in eNSP Pro: ${t}`,
    'painel.continuar': 'Continue',
    'painel.ultimas': 'Recent attempts',
    'painel.nenhumaTentativa': 'No quizzes taken yet.',
    'painel.verAnalise': 'View analysis',

    'resumos.nenhum': 'No chapters yet.',
    'resumos.capitulo': 'Chapter',
    'resumos.capitulos': 'Chapters',
    'resumos.estudado': 'Studied',
    'resumos.btnEstudado': '✓ Studied',
    'resumos.btnMarcar': 'Mark as studied',
    'resumos.marcadoToast': 'Chapter marked as studied',
    'resumos.anotacoes': 'My notes',
    'resumos.anotacoesSub': 'Saved automatically. They also appear in Extras &gt; Notes.',
    'resumos.anotacoesPh': 'Questions, tricks, what I got wrong...',
    'resumos.flashcardsCap': 'Flashcards for this chapter',
    'resumos.treinar': 'Practice questions',
    'resumos.praticar': 'Practice in eNSP Pro',
    'nota.salvando': 'Saving…', 'nota.salvo': 'Saved ✓',

    'ensp.titulo': 'eNSP Pro',
    'ensp.sub': 'Guided labs to practice in the simulator, based on the official Lab Guide. Tick each step you finish: your progress is saved.',
    'ensp.guias': 'Guides',
    'ensp.guia': 'Guide',
    'ensp.nenhum': 'No eNSP Pro guides yet.',
    'ensp.objetivo': 'Objective',
    'ensp.topologia': 'Topology',
    'ensp.passos': 'Step by step',
    'ensp.passo': n => `Step ${n}`,
    'ensp.concluiPasso': 'I finished this step',
    'ensp.verificacao': 'Verification',
    'ensp.problemas': 'Common mistakes',
    'ensp.progresso': (a, t) => `${a} of ${t} steps`,
    'ensp.concluido': 'Completed',
    'ensp.teoria': n => `Theory: chapter ${n}`,
    'ensp.limpar': 'Untick all steps',
    'ensp.limparConfirma': 'Untick all steps in this guide?',
    'ensp.fontes': 'Sources',
    'ensp.anterior': 'Previous guide',
    'ensp.proximo': 'Next guide',
    'ensp.labConcluido': 'Lab completed. Well done!',

    'fc.titulo': 'Flashcards',
    'fc.sub': 'Got it right? The card comes back later (1, 3, 7, 15 and 30 days). Got it wrong? It goes back to today\'s queue. A card is "mastered" after 3 correct answers in a row.',
    'fc.capitulo': 'Chapter', 'fc.todosCaps': 'All chapters',
    'fc.status': 'Status', 'fc.todos': 'All', 'fc.naoseiNovos': 'Don\'t know (includes new)',
    'fc.modo': 'Mode', 'fc.todosCartoes': 'All cards', 'fc.soDevidos': 'Only today\'s reviews', 'fc.soErrei': 'Only the ones I missed',
    'fc.embaralhar': 'Shuffle', 'fc.recomecar': 'Restart',
    'fc.st.naosei': 'Don\'t know', 'fc.st.quase': 'Almost', 'fc.st.dominado': 'Mastered',
    'fc.revisarHoje': 'To review today',
    'fc.nenhumErrado': 'No missed cards with these filters. Good sign.',
    'fc.nenhum': 'No cards with these filters.',
    'fc.mostrarTodos': 'Show all cards',
    'fc.sessaoConcluida': 'Session complete',
    'fc.resumoSessao': (a, e, n) => `${a} right and ${e} wrong out of ${n} cards.`,
    'fc.revisarErrados': 'Review only the ones I missed',
    'fc.aria': 'Card. Click to flip.',
    'fc.dicaVirar': 'Click or press <kbd>Space</kbd> to see the answer',
    'fc.verNoResumo': 'See in summary',
    'fc.errei': '✗ Missed', 'fc.virar': 'Flip', 'fc.acertei': '✓ Got it',
    'fc.info': (i, n, a, e) => `Card ${i} of ${n}. This session: ${a} right, ${e} wrong.`,

    'q.tipo.unica': 'Single choice', 'q.tipo.multipla': 'Multiple choice', 'q.tipo.vf': 'True or false', 'q.tipo.lacuna': 'Fill in the blank',
    'q.titulo': 'Quiz',
    'q.sub': 'In practice mode you see the answer and explanation right away. In mock exam mode the timer runs and grading comes at the end.',
    'q.modo': 'Mode', 'q.treino': 'Practice', 'q.treinoSub': 'instant feedback',
    'q.simulado': 'Mock exam', 'q.simuladoSub': 'timer, graded at the end',
    'q.capsTemas': 'Chapters and topics', 'q.nenhumaQuestao': 'No questions yet.',
    'q.marcarTodos': 'Select all', 'q.desmarcarTodos': 'Clear all',
    'q.tipos': 'Question types',
    'q.quais': 'Which questions', 'q.f.todas': 'All', 'q.f.novas': 'Only ones I have never answered',
    'q.f.erradas': 'Only ones I got wrong last time', 'q.f.marcadas': 'Only ones flagged for review',
    'q.quantidade': n => `Number of questions (max. ${n})`,
    'q.tempoMin': 'Time (minutes)',
    'q.comecar': (modo, n) => `Start ${modo === 'simulado' ? 'mock exam' : 'practice'} with ${n} questions`,
    'q.marcadasTitulo': n => `Flagged for review (${n})`,
    'q.remover': 'Remove',
    'q.treinarMarcadas': 'Practice flagged only',
    'q.marcadasVazio': 'During a quiz, use "Flag for review" on the questions you want to revisit later.',
    'q.nenhumaFiltro': 'No questions match these filters.',
    'q.tempoEsgotado': 'Time is up. Mock exam finished.',
    'q.verdadeiro': 'True', 'q.falso': 'False', 'q.letraV': 'T', 'q.letraF': 'F',
    'q.semResposta': 'no answer', 'q.ou': ' or ',
    'q.lacunaPh': 'Type the answer and press Enter',
    'q.instr.unica': 'Select one option.', 'q.instr.multipla': 'More than one option is correct. Select all of them.',
    'q.instr.vf': 'Is the statement true or false?', 'q.instr.lacuna': 'Fill in the blank.',
    'q.correto': 'Correct.', 'q.incorreto': 'Incorrect.', 'q.respCorreta': 'Correct answer:',
    'q.revisarResumo': (c, tp) => `Review in summary: ${c}, ${tp}`,
    'q.encerrar': 'Stop and see result', 'q.verResultado': 'See result', 'q.proxima': 'Next',
    'q.confirmar': 'Confirm answer', 'q.anterior': '← Previous', 'q.proximaSeta': 'Next →',
    'q.finalizarSimulado': 'Finish mock exam',
    'q.questaoDe': (modo, i, n) => `${modo === 'treino' ? 'Practice' : 'Mock exam'}: question ${i} of ${n}`,
    'q.marcada': 'Flagged for review', 'q.marcar': 'Flag for review',
    'q.navegar': 'Jump to question', 'q.questaoN': n => `Question ${n}`,
    'q.legenda': 'Blue: answered. Orange dot: flagged for review.',
    'q.escolhaAntes': 'Choose an answer before confirming.',
    'q.confirmaSemResp': 'You have not confirmed any answer yet. Stop without creating a result?',
    'q.confirmaSemRespSim': n => `${n} question(s) have no answer and will count as wrong. Finish anyway?`,
    'q.confirmaFinalizar': 'Finish the mock exam?',

    'res.titulo': 'Results and analysis',
    'res.vazio': 'The analysis shows up here when you finish a quiz.',
    'res.fazer': 'Take a quiz',
    'res.modo.treino': 'Practice', 'res.modo.simulado': 'Mock exam',
    'res.feitoEm': (modo, data, esg) => `${modo} taken on ${data}${esg ? ', ended because time ran out' : ''}.`,
    'res.outras': 'Other attempts',
    'res.deAcerto': 'correct',
    'res.nota': 'Score', 'res.notaValor': (a, t) => `${a} of ${t}`,
    'res.tempo': 'Time spent', 'res.media': 'Average per question',
    'res.referencia': p => `${p}% benchmark`, 'res.atingida': 'Reached', 'res.naoAtingida': 'Not reached',
    'res.porCap': 'Performance by chapter', 'res.porTopico': 'By topic',
    'res.fracos': 'Weakest topics',
    'res.reviseTopico': (c, tp) => `Review ${c}, topic “${tp}”`,
    'res.nenhumFraco': p => `No topic below ${p}% in this attempt.`,
    'res.proximos': 'Next steps',
    'res.refacaErradas': n => `Redo the ${n} questions you got wrong, in practice mode.`,
    'res.refazerErradas': 'Redo wrong ones',
    'res.releia': (c, tit) => `Reread the summary and redo the flashcards for ${c}${tit ? ` (${tit})` : ''}.`,
    'res.labCap': tit => `Practice in eNSP Pro: ${tit}.`,
    'res.bomTreino': 'Good practice score. Now test yourself against the clock.',
    'res.montarSimulado': 'Set up mock exam',
    'res.avance': n => `Move on to chapter ${n}.`,
    'res.mantenha': 'Keep reviewing with the daily flashcards and regular mock exams.',
    'res.cardsHoje': n => `${n} flashcards to review today.`,
    'res.continue': 'Keep reviewing the flashcards and take another quiz.',
    'res.erradas': n => `Wrong answers (${n})`,
    'res.suaResp': 'Your answer', 'res.correta': 'Correct',
    'res.nenhumaErrada': 'You did not get any question wrong in this attempt.',
    'res.aria': p => `${p}% correct`,

    'ext.titulo': 'Extras',
    'ext.glossario': 'Glossary', 'ext.comandos': 'VRP commands', 'ext.comparacoes': 'Comparisons',
    'ext.anotacoes': 'Notes', 'ext.plano': 'Study plan', 'ext.backup': 'Backup',
    'ext.glosExemplo': 'Terms marked "to be confirmed" have not been checked against the material yet.',
    'ext.glosBusca': 'Search acronym or term (e.g. OSPF, VLAN)', 'ext.glosAria': 'Search the glossary',
    'ext.glosNada': 'No terms found.',
    'ext.cmdExemplo': 'Groups marked "to be confirmed" have not been checked against the material yet.',
    'ext.cmdBusca': 'Search command or description (e.g. vlan, ospf, save)', 'ext.cmdAria': 'Search commands',
    'ext.cmdNada': 'No commands found.',
    'ext.compNada': 'No tables yet.',
    'ext.notaCap': 'Chapter', 'ext.notaPh': 'Write your notes for this chapter...',
    'ext.capsComNotas': 'Chapters with notes', 'ext.nenhumaNota': 'No notes yet.',
    'ext.planoProgresso': 'Plan progress', 'ext.planoDe': (a, t) => `${a} of ${t}`,
    'ext.planoPorCap': 'By chapter', 'ext.planoAuto': 'These tasks are ticked automatically as you progress.',
    'ext.planoLer': 'Read the summary and mark it as studied',
    'ext.planoDominar': (m, a, t) => `Master ${m}% of the flashcards (${a}/${t})`,
    'ext.planoAcertar': (m, a, t) => `Get ${m}% of the questions right on the last attempt (${a}/${t})`,
    'ext.planoEnsp': 'eNSP Pro labs',
    'ext.planoEnspSub': 'Ticked automatically when you finish every step of the guide.',
    'ext.planoLab': (tit, a, t) => `Finish “${tit}” (${a}/${t} steps)`,
    'ext.minhas': 'My tasks', 'ext.excluir': 'Delete', 'ext.minhasVazio': 'Add your own tasks below.',
    'ext.novaTarefaPh': 'E.g. Build a VLAN lab in the simulator', 'ext.novaTarefaAria': 'New task', 'ext.adicionar': 'Add',
    'ext.bkTitulo': 'Save and restore progress',
    'ext.bkAuto': 'Your progress is saved automatically in this browser.',
    'ext.bkSemAuto': '<strong>This browser is not saving progress automatically.</strong> Export a backup at the end of each session.',
    'ext.bkExplica': 'To move to another computer or phone, or to avoid losing anything when clearing the browser, export a JSON file and import it elsewhere. Your chosen language and theme are included in the backup.',
    'ext.bkTamanho': (kb, t, c) => `Current data size: ${kb} KB. ${t} attempts, ${c} cards practiced.`,
    'ext.bkExportar': 'Export progress (.json)', 'ext.bkImportar': 'Import progress',
    'ext.apagarTitulo': 'Erase progress',
    'ext.apagarSub': 'Erases notes, flashcards, results, eNSP Pro steps and the plan in this browser. Study content, language and theme are not affected.',
    'ext.apagarBtn': 'Erase all progress',
    'ext.apagarConfirma': 'Erase all progress saved in this browser? This cannot be undone.',
    'ext.apagado': 'Progress erased',
    'ext.exportado': 'Progress exported', 'ext.importado': 'Progress imported',
    'ext.invalido': 'Invalid file: choose a JSON exported by this site.'
  }
};

/* ------------------------------------------------------------------ 0b. UTILITÁRIOS */
const $  = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const DIA = 86400000;
const LETRAS = 'ABCDEFGHIJ';
const STATUS_CLASSE = { naosei: 'err', quase: 'warn', dominado: 'ok' };
const IDIOMAS = ['pt', 'en'];

const idioma = () => (IDIOMAS.includes(E.idioma) ? E.idioma : 'pt');
const D = () => DADOS[idioma()] || DADOS.pt;              // conteúdo no idioma atual
const LOCALE = () => (idioma() === 'en' ? 'en-US' : 'pt-BR');
function t(k, ...a) {
  let v = I18N[idioma()][k];
  if (v === undefined) { console.warn('[i18n] chave ausente:', k); v = I18N.pt[k]; }
  if (v === undefined) return k;
  return typeof v === 'function' ? v(...a) : v;
}
const fmtNum = (n, casas = 0) => Number(n).toLocaleString(LOCALE(), { minimumFractionDigits: casas, maximumFractionDigits: casas });

const capPorId = id => D().capitulos.find(c => c.id === id);
const topicoPorId = (capId, topId) => capPorId(capId)?.topicos.find(x => x.id === topId);
const questaoPorId = id => D().questoes.find(q => q.id === id);
const cardPorId = id => D().flashcards.find(c => c.id === id);
const rotuloCap = id => { const c = capPorId(id); return c ? t('geral.capitulo', c.numero) : (id || t('geral.geral')); };
const tituloTopico = (capId, topId) => topicoPorId(capId, topId)?.titulo || (topId || t('geral.geral'));
const linkResumo = (cap, top) => `#resumos/${cap}${top ? '/' + top : ''}`;
const linkEnsp = (guia, passo) => `#ensp/${guia}${passo ? '/' + passo : ''}`;
const normalizar = s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
const textoPuro = html => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent; };
const pct = (a, tot) => tot ? Math.round(a / tot * 100) : 0;
const ordemCap = id => capPorId(id)?.numero ?? 999;

function embaralhar(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function fmtTempo(seg) {
  seg = Math.max(0, Math.round(seg));
  const h = Math.floor(seg / 3600), m = Math.floor(seg % 3600 / 60), s = seg % 60;
  return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0');
}
const fmtData = ts => new Date(ts).toLocaleString(LOCALE(), { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' });

function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove('show'), 2600);
}
async function copiarTexto(txt) {
  try { await navigator.clipboard.writeText(txt); toast(t('geral.copiado')); }
  catch (e) {
    const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast(t('geral.copiado')); } catch (_) { toast(t('geral.naoCopiou')); }
    ta.remove();
  }
}
const vazio = (msg, acao = '') => `<div class="card vazio"><p>${msg}</p>${acao}</div>`;
const avisoExemploMini = () => `<span class="tag warn" title="${esc(t('geral.aConfirmarTitulo'))}">${t('geral.aConfirmar')}</span>`;

/* ------------------------------------------------------------------ 1. ESTADO E ARMAZENAMENTO */
const CHAVE = 'hcia-datacom-v2:progresso';
const estadoPadrao = () => ({
  versao: 1,
  capsEstudados: {},     // { cap01: timestamp }
  cards: {},             // { idCard: { caixa, proxima, acertos, erros, ultima } }
  historicoQuestoes: {}, // { idQuestao: { acertos, erros, ultima: true|false } }
  marcadas: {},          // { idQuestao: true }
  tentativas: [],        // resultados (mais recente primeiro, máx. 30)
  anotacoes: {},         // { cap01: "texto" }
  plano: {},             // { idTarefa: true }
  planoExtra: [],        // [{ id, tarefa }] criadas por você
  ensp: {},              // { idGuia: { idPasso: timestamp } }
  provas: { simulado: [], mock: [] }, // resultados das abas Simulado e Mock (máx. 20 cada)
  tema: null,            // 'light' | 'dark' | null (segue o sistema)
  idioma: 'pt'           // 'pt' | 'en'
});
let E = estadoPadrao();
let armazenamentoOk = true;

function normalizarEstado() {
  if (!IDIOMAS.includes(E.idioma)) E.idioma = 'pt';
  if (!E.ensp || typeof E.ensp !== 'object' || Array.isArray(E.ensp)) E.ensp = {};
  if (!E.provas || typeof E.provas !== 'object' || Array.isArray(E.provas)) E.provas = {};
  ['simulado', 'mock'].forEach(p => { if (!Array.isArray(E.provas[p])) E.provas[p] = []; });
}
function carregar() {
  try {
    localStorage.setItem(CHAVE + ':teste', '1'); localStorage.removeItem(CHAVE + ':teste');
    const s = localStorage.getItem(CHAVE);
    if (s) E = Object.assign(estadoPadrao(), JSON.parse(s));
  } catch (e) { armazenamentoOk = false; }
  normalizarEstado();
}
function salvar() {
  if (!armazenamentoOk) return;
  try { localStorage.setItem(CHAVE, JSON.stringify(E)); }
  catch (e) { armazenamentoOk = false; toast(t('geral.salvarBloqueado')); }
}

/* ------------------------------------------------------------------ 2. TEMA E IDIOMA */
function temaEscuroAtivo() {
  return E.tema ? E.tema === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
}
function aplicarTema() {
  if (E.tema) document.documentElement.dataset.theme = E.tema;
  else delete document.documentElement.dataset.theme;
  const b = $('#btn-tema'); const escuro = temaEscuroAtivo();
  b.textContent = escuro ? '☀' : '☾';
  b.title = escuro ? t('tema.claro') : t('tema.escuro');
  b.setAttribute('aria-label', t('tema.aria'));
}
// Atualiza os textos fixos do HTML (marcados com data-i18n) e o <html lang>.
function aplicarIdioma() {
  document.documentElement.lang = idioma() === 'en' ? 'en' : 'pt-BR';
  document.title = t('site.titulo');
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  const b = $('#btn-idioma');
  b.textContent = idioma().toUpperCase();
  b.title = t('idioma.titulo');
  b.setAttribute('aria-label', t('idioma.aria'));
  aplicarTema();
}
function trocarIdioma() {
  E.idioma = idioma() === 'pt' ? 'en' : 'pt';
  salvar(); aplicarIdioma(); render(); toast(t('idioma.mudou'));
}

/* ------------------------------------------------------------------ 3. ROTAS (navegação por #hash) */
const ABAS = ['painel', 'resumos', 'ensp', 'flashcards', 'questionario', 'simulado', 'mock', 'resultados', 'extras'];
const RENDER = {};
let abaAnterior = null;

function rotaAtual() {
  const partes = decodeURIComponent(location.hash.replace(/^#/, '')).split('/').filter(Boolean);
  const aba = ABAS.includes(partes[0]) ? partes[0] : 'painel';
  return { aba, p: partes.slice(1) };
}
function render() {
  const { aba, p } = rotaAtual();
  document.querySelectorAll('.aba').forEach(s => { s.hidden = s.id !== 'aba-' + aba; });
  document.querySelectorAll('.nav a').forEach(a => {
    a.classList.toggle('ativo', a.dataset.aba === aba);
    if (a.dataset.aba === 'questionario') a.innerHTML = esc(t('nav.questionario')) + (Q ? `<span class="ponto" title="${esc(t('nav.quizAndamento'))}"></span>` : '');
    if (PROVAS.includes(a.dataset.aba)) a.innerHTML = esc(t('nav.' + a.dataset.aba)) + (PV[a.dataset.aba] ? `<span class="ponto" title="${esc(t('nav.provaAndamento'))}"></span>` : '');
  });
  RENDER[aba](p);
  iniciarAnimacoes();
  const rolarPara = (aba === 'resumos' && p[1]) || (aba === 'ensp' && p[1]);
  if (aba !== abaAnterior && !rolarPara) window.scrollTo(0, 0);
  abaAnterior = aba;
}

/* ------------------------------------------------------------------ 4. PAINEL */
function statusCard(id) {
  const c = E.cards[id];
  if (!c || c.caixa === 0) return 'naosei';
  return c.caixa >= 3 ? 'dominado' : 'quase';
}
const cardDevido = id => (E.cards[id]?.proxima || 0) <= Date.now();

function statsCapitulo(capId) {
  const cards = D().flashcards.filter(c => c.cap === capId);
  const dom = cards.filter(c => statusCard(c.id) === 'dominado').length;
  const qs = D().questoes.filter(q => q.cap === capId);
  let resp = 0, certasUlt = 0, ac = 0, er = 0;
  qs.forEach(q => { const h = E.historicoQuestoes[q.id]; if (h) { resp++; ac += h.acertos; er += h.erros; if (h.ultima) certasUlt++; } });
  return { cards: cards.length, dom, qs: qs.length, resp, certasUlt, pctAcerto: ac + er ? pct(ac, ac + er) : null };
}

RENDER.painel = () => {
  const el = $('#aba-painel');
  const caps = D().capitulos;
  const estudados = caps.filter(c => E.capsEstudados[c.id]).length;
  const totalCards = D().flashcards.length;
  const dominados = D().flashcards.filter(c => statusCard(c.id) === 'dominado').length;
  const devidos = D().flashcards.filter(c => cardDevido(c.id)).length;
  let sa = 0, st = 0; E.tentativas.forEach(x => { sa += x.acertos; st += x.total; });
  const media = st ? pct(sa, st) : null;
  const respondidas = D().questoes.filter(q => E.historicoQuestoes[q.id]).length;
  const proxCap = caps.find(c => !E.capsEstudados[c.id]);
  const temExemplo = caps.some(c => c.exemplo);
  const guias = guiasEnsp();
  const labsFeitos = guias.filter(g => progressoGuia(g).completo).length;
  const proxLab = guias.find(g => !progressoGuia(g).completo);
  const de = n => `<small>${t('painel.de', fmtNum(n))}</small>`;

  const linhasCaps = caps.map(c => {
    const s = statsCapitulo(c.id);
    return `<tr>
      <td><a href="${linkResumo(c.id)}">${c.numero}. ${esc(c.titulo)}</a>${c.exemplo ? ` <span class="tag warn">${t('geral.exemplo')}</span>` : ''}</td>
      <td>${E.capsEstudados[c.id] ? `<span class="tag ok">${t('painel.estudado')}</span>` : `<span class="tag">${t('painel.pendente')}</span>`}</td>
      <td>${s.dom}/${s.cards}</td>
      <td>${s.pctAcerto === null ? '<span class="muted">—</span>' : s.pctAcerto + '%'}</td>
      <td><div class="linha-acoes">
        <a class="btn btn-peq" href="#flashcards/${c.id}">${t('painel.btnFlashcards')}</a>
        <button class="btn btn-peq" data-acao="q-cap" data-cap="${c.id}" ${s.qs ? '' : 'disabled'}>${t('painel.btnTreinar')}</button>
      </div></td></tr>`;
  }).join('');

  const ultimas = E.tentativas.slice(0, 6).map(x => `<li>
      <span><strong>${x.pct}%</strong> <span class="muted">(${x.acertos}/${x.total})</span> ${t('res.modo.' + (x.modo === 'simulado' ? 'simulado' : 'treino'))}<br><span class="muted pequeno">${fmtData(x.data)}, ${fmtTempo(x.tempoSeg)}</span></span>
      <a class="btn btn-peq" href="#resultados/${x.id}">${t('painel.verAnalise')}</a></li>`).join('');

  el.innerHTML = `
    <div class="cab-pagina"><h1>${t('painel.titulo')}</h1>
      <p>${t('painel.sub')}</p></div>
    ${!armazenamentoOk ? `<div class="aviso-exemplo">${t('painel.semArmazenamento')}</div>` : ''}
    ${temExemplo ? `<div class="aviso-exemplo">${t('painel.temExemplo')}</div>` : ''}
    <div class="grid-stats">
      <div class="card stat"><div class="rotulo">${t('painel.capsEstudados')}</div><div class="valor">${fmtNum(estudados)}${de(caps.length)}</div><div class="barra-prog ok"><i style="width:${pct(estudados, caps.length)}%"></i></div></div>
      <div class="card stat"><div class="rotulo">${t('painel.cardsDominados')}</div><div class="valor">${fmtNum(dominados)}${de(totalCards)}</div><div class="barra-prog ok"><i style="width:${pct(dominados, totalCards)}%"></i></div></div>
      <div class="card stat"><div class="rotulo">${t('painel.acertoQuiz')}</div><div class="valor">${media === null ? '—' : media + '%'}</div><div class="barra-prog ${media >= 80 ? 'ok' : ''}"><i style="width:${media || 0}%"></i></div></div>
      <div class="card stat"><div class="rotulo">${t('painel.questoesResp')}</div><div class="valor">${fmtNum(respondidas)}${de(D().questoes.length)}</div><div class="barra-prog"><i style="width:${pct(respondidas, D().questoes.length)}%"></i></div></div>
      ${guias.length ? `<div class="card stat"><div class="rotulo">${t('painel.labsEnsp')}</div><div class="valor">${fmtNum(labsFeitos)}${de(guias.length)}</div><div class="barra-prog ok"><i style="width:${pct(labsFeitos, guias.length)}%"></i></div></div>` : ''}
    </div>
    <div class="grid-2">
      <div class="card">
        <h2>${t('painel.porCapitulo')}</h2>
        <div class="tabela-wrap"><table>
          <thead><tr><th>${t('painel.colCapitulo')}</th><th>${t('painel.colStatus')}</th><th>${t('painel.colCards')}</th><th>${t('painel.colAcerto')}</th><th></th></tr></thead>
          <tbody>${linhasCaps || `<tr><td colspan="5" class="muted">${t('painel.nenhumCap')}</td></tr>`}</tbody>
        </table></div>
      </div>
      <div>
        <div class="card">
          <h2>${t('painel.proximoPasso')}</h2>
          <ul class="lista-simples">
            ${proxCap ? `<li><span>${t('painel.estudarCap', proxCap.numero)}</span><a class="btn btn-peq btn-primario" href="${linkResumo(proxCap.id)}">${t('painel.abrirResumo')}</a></li>` : `<li><span>${t('painel.todosEstudados')}</span></li>`}
            <li><span>${t('painel.cardsHoje', devidos)}</span><a class="btn btn-peq" href="#flashcards/todos/devidos">${t('geral.revisar')}</a></li>
            ${proxLab ? `<li><span>${esc(t('painel.proximoLab', proxLab.titulo))} <span class="muted pequeno">(${t('ensp.progresso', progressoGuia(proxLab).feitos, progressoGuia(proxLab).total)})</span></span><a class="btn btn-peq" href="${linkEnsp(proxLab.id)}">${t('painel.continuar')}</a></li>` : ''}
            <li><span>${t('painel.simuladoCrono')}</span><a class="btn btn-peq" href="#questionario">${t('painel.montar')}</a></li>
          </ul>
        </div>
        <div class="card">
          <h2>${t('painel.ultimas')}</h2>
          ${ultimas ? `<ul class="lista-simples">${ultimas}</ul>` : `<p class="muted">${t('painel.nenhumaTentativa')}</p>`}
        </div>
      </div>
    </div>`;
};

/* ------------------------------------------------------------------ 5a. ÍCONES E ANIMAÇÕES DOS RESUMOS */
// Blocos de resumo:
//   { tipo: "icones", itens: [["switch", "Nome", "Descrição"], ...] }   legenda de ícones
//   { tipo: "animacao", id: "a-...", titulo: "...", passos: ["legenda do passo 1", ...] }
// O desenho de cada animação (dispositivos, ligações e o que se move em cada passo) fica em
// ANIMACOES[id]; as legendas ficam nos dados de cada idioma, uma por passo.
// Textos dentro do desenho que dependem do idioma usam { pt: '...', en: '...' }.
const ICONES = {
  pc: '<rect x="5" y="7" width="38" height="26" rx="3" fill="#3d4b5c"/><rect x="8" y="10" width="32" height="20" rx="1.5" fill="#9fd0ff"/><path d="M19 33h10l2 6H17z" fill="#3d4b5c"/><rect x="13" y="39" width="22" height="3" rx="1.5" fill="#3d4b5c"/>',
  notebook: '<rect x="9" y="10" width="30" height="21" rx="2.5" fill="#3d4b5c"/><rect x="12" y="13" width="24" height="15" rx="1" fill="#9fd0ff"/><path d="M4 33h40l-3 5H7z" fill="#3d4b5c"/>',
  servidor: '<rect x="11" y="3" width="26" height="42" rx="3" fill="#2a5d8f"/><rect x="15" y="9" width="18" height="5" rx="1" fill="#cfe6ff"/><rect x="15" y="18" width="18" height="5" rx="1" fill="#cfe6ff"/><rect x="15" y="27" width="18" height="5" rx="1" fill="#cfe6ff"/><circle cx="24" cy="39" r="2" fill="#7df0a8"/>',
  switch: '<rect x="2" y="2" width="44" height="44" rx="7" fill="#1d63b0"/><g fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 18h25M30 12l6 6-6 6"/><path d="M37 30H12M18 24l-6 6 6 6"/></g>',
  core: '<rect x="2" y="2" width="44" height="44" rx="7" fill="#1d63b0"/><g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M24 9v30M9 24h30"/><path d="M19 14l5-5 5 5M19 34l5 5 5-5M14 19l-5 5 5 5M34 19l5 5-5 5"/></g>',
  roteador: '<rect x="2" y="2" width="44" height="44" rx="7" fill="#1d63b0"/><path d="M24 8l16 16-16 16L8 24z" fill="none" stroke="#fff" stroke-width="2.8" stroke-linejoin="round"/><text x="24" y="29.5" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="15" fill="#fff">R</text>',
  firewall: '<rect x="2" y="2" width="44" height="44" rx="7" fill="#1d63b0"/><g fill="#f08a24"><rect x="25" y="9" width="8" height="6" rx="1"/><rect x="34" y="9" width="6" height="6" rx="1"/><rect x="25" y="17" width="4" height="6" rx="1"/><rect x="30" y="17" width="10" height="6" rx="1"/><rect x="25" y="25" width="8" height="6" rx="1"/><rect x="34" y="25" width="6" height="6" rx="1"/><rect x="25" y="33" width="4" height="6" rx="1"/><rect x="30" y="33" width="10" height="6" rx="1"/></g><g fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 16h11M15 12l4 4-4 4M8 32h11M15 28l4 4-4 4"/></g>',
  ap: '<rect x="2" y="2" width="44" height="44" rx="7" fill="#1d63b0"/><g fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><path d="M24 22l-6 18M24 22l6 18M20 34h8"/><path d="M17 15a9 9 0 0 0 0 12M31 15a9 9 0 0 1 0 12M12 11a15 15 0 0 0 0 20M36 11a15 15 0 0 1 0 20"/></g><circle cx="24" cy="21" r="3" fill="#fff"/>',
  wac: '<rect x="2" y="2" width="44" height="44" rx="7" fill="#1d63b0"/><g fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 15h15M20 11l4 4-4 4M9 24h15M20 20l4 4-4 4M9 33h15M20 29l4 4-4 4"/><path d="M30 10v28M36 13v22"/></g>',
  nuvem: '<path d="M14 38h22a9 9 0 0 0 1.5-17.9A12 12 0 0 0 14.6 17 10.5 10.5 0 0 0 14 38z" fill="#1d63b0"/><path d="M15 30h18" stroke="#9fd0ff" stroke-width="2.4" stroke-linecap="round"/>'
};
const NOMES_ICONE = Object.keys(ICONES);
let iconesInjetados = false;
function injetarIcones() {
  if (iconesInjetados) return; iconesInjetados = true;
  const d = document.createElement('div');
  d.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${NOMES_ICONE.map(k => `<symbol id="ic-${k}" viewBox="0 0 48 48">${ICONES[k]}</symbol>`).join('')}</defs></svg>`;
  document.body.prepend(d.firstChild);
}
const svgIcone = (k, tam = 44) => `<svg class="ic" width="${tam}" height="${tam}" viewBox="0 0 48 48" aria-hidden="true"><use href="#ic-${k}"/></svg>`;
const txtL = v => (v && typeof v === 'object') ? (v[idioma()] ?? v.pt) : (v ?? '');

const ANIMACOES = {}; // preenchido pela seção 5b (cenas)
const ANIM_INST = new Map();
let animSeq = 0;
const movimentoReduzido = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };

function renderIcones(b) {
  return `<div class="icones-grade">${b.itens.map(([k, nome, desc]) => `<div class="icone-item">${svgIcone(k, 48)}<div><strong>${nome}</strong>${desc ? `<span>${desc}</span>` : ''}</div></div>`).join('')}</div>`;
}

function renderAnimacao(b) {
  const def = ANIMACOES[b.id];
  if (!def) return '';
  const id = 'anim-' + (++animSeq);
  ANIM_INST.set(id, { def, passos: b.passos, i: 0, tocando: false, raf: null, timer: null });
  return `<figure class="anim" id="${id}">
    <figcaption class="anim-titulo"><span class="anim-selo">${t('anim.selo')}</span> ${esc(b.titulo || '')}</figcaption>
    <div class="anim-palco"><svg class="anim-svg" viewBox="0 0 ${def.w} ${def.h}" role="img" aria-label="${esc(b.titulo || '')}">${cenaEstatica(def)}<g class="anim-din"></g></svg></div>
    <div class="anim-paineis"></div>
    <div class="anim-legenda" aria-live="polite"></div>
    <div class="anim-ctrl">
      <button class="btn btn-peq" data-acao="anim-ini" data-anim="${id}" aria-label="${esc(t('anim.inicio'))}" title="${esc(t('anim.inicio'))}">⏮</button>
      <button class="btn btn-peq" data-acao="anim-ant" data-anim="${id}" aria-label="${esc(t('anim.anterior'))}" title="${esc(t('anim.anterior'))}">◀</button>
      <button class="btn btn-peq btn-primario anim-play" data-acao="anim-play" data-anim="${id}">${t('anim.tocar')}</button>
      <button class="btn btn-peq" data-acao="anim-prox" data-anim="${id}" aria-label="${esc(t('anim.proximo'))}" title="${esc(t('anim.proximo'))}">▶</button>
      <span class="anim-pontos"></span>
    </div>
  </figure>`;
}

// Geometria: centro de cada nó e pontos das ligações (com deslocamento para ligações paralelas)
function pontoNo(def, id) {
  if (id && typeof id === 'object') return { x: id.x, y: id.y };
  const n = def.nos[id]; return n ? { x: n.x, y: n.y } : null;
}
function deslocar(a, b, off) {
  if (!off) return [a, b];
  const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L * off, ny = dx / L * off;
  return [{ x: a.x + nx, y: a.y + ny }, { x: b.x + nx, y: b.y + ny }];
}
function chaveLink(l) { return `${l[0]}-${l[1]}${l[2]?.off ? '#' + l[2].off : ''}`; }

function cenaEstatica(def) {
  const zonas = (def.zonas || []).map(z => `<g class="anim-zona ${z.cls || ''}"><rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="12"/>${z.r ? `<text x="${z.x + 10}" y="${z.y + 18}">${esc(txtL(z.r))}</text>` : ''}</g>`).join('');
  const links = (def.links || []).map(l => {
    const [a, b] = deslocar(pontoNo(def, l[0]), pontoNo(def, l[1]), l[2]?.off);
    const o = l[2] || {};
    const mx = (a.x + b.x) / 2 + (o.rdx || 0), my = (a.y + b.y) / 2 + (o.rdy || -6);
    return `<g class="anim-link ${o.cls || ''}" data-link="${chaveLink(l)}"><line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>${o.r ? `<text class="anim-rot-link" x="${mx}" y="${my}" text-anchor="middle">${esc(txtL(o.r))}</text>` : ''}</g>`;
  }).join('');
  const nos = Object.entries(def.nos).map(([id, n]) => {
    const tam = n.tam || 44;
    return `<g class="anim-no" data-no="${id}"><use href="#ic-${n.ic}" x="${n.x - tam / 2}" y="${n.y - tam / 2}" width="${tam}" height="${tam}"/>
      ${n.r ? `<text class="anim-rot" x="${n.x + (n.rdx || 0)}" y="${n.y + tam / 2 + 15 + (n.rdy || 0)}" text-anchor="middle">${esc(txtL(n.r))}</text>` : ''}
      ${n.s ? `<text class="anim-sub" x="${n.x + (n.rdx || 0)}" y="${n.y + tam / 2 + 28 + (n.rdy || 0)}" text-anchor="middle">${esc(txtL(n.s))}</text>` : ''}</g>`;
  }).join('');
  return zonas + links + nos;
}

// Pacote: fila de "chips" (cabeçalhos e dados) desenhada em torno de (0,0)
function svgPacote(p) {
  const chips = (p.cab || []).map(c => Array.isArray(c) ? { t: txtL(c[0]), c: c[1] || '' } : { t: txtL(c), c: '' });
  const larg = chips.map(c => Math.max(22, c.t.length * 6.6 + 12));
  const total = larg.reduce((a, b) => a + b, 0);
  let x = -total / 2;
  const g = chips.map((c, i) => { const s = `<rect class="ch ${c.c}" x="${x}" y="-9" width="${larg[i]}" height="18" rx="4"/><text class="ch-t" x="${x + larg[i] / 2}" y="4" text-anchor="middle">${esc(c.t)}</text>`; x += larg[i]; return s; }).join('');
  return `<g class="anim-pac ${p.cls || ''}" data-mw="${(total / 2 + 4).toFixed(1)}" opacity="0">${g}</g>`;
}
// Rota: lista de nós (ou pontos {x, y}); "off" desloca a rota de dois pontos para uma ligação paralela
function rotaPontos(def, p) {
  const pts = p.rota.map(r => pontoNo(def, r));
  return (p.off && pts.length === 2) ? deslocar(pts[0], pts[1], p.off) : pts;
}
function posNaRota(pts, f, dy) {
  const seg = []; let L = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y); seg.push(d); L += d; }
  let s = f * L; const s0 = s;
  for (let i = 0; i < seg.length; i++) {
    if (s <= seg[i] || i === seg.length - 1) { const r = seg[i] ? Math.min(1, s / seg[i]) : 1; return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * r, y: pts[i].y + (pts[i + 1].y - pts[i].y) * r + dy, L, s: s0 }; }
    s -= seg[i];
  }
  return { x: pts[0].x, y: pts[0].y + dy, L, s: 0 };
}

function marcaSvg(def, m) {
  const n = pontoNo(def, m.no); if (!n) return '';
  const x = n.x + (m.dx ?? 32), y = n.y + (m.dy ?? 4);
  if (m.t === 'x') return `<g class="anim-marca x ${m.fim ? 'fim' : ''}"><circle cx="${x}" cy="${y}" r="10"/><path d="M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8"/></g>`;
  if (m.t === 'ok') return `<g class="anim-marca ok ${m.fim ? 'fim' : ''}"><circle cx="${x}" cy="${y}" r="10"/><path d="M${x - 5} ${y}l3.5 3.5 6-7"/></g>`;
  const txt = txtL(m.v); const w = txt.length * 6.4 + 14;
  return `<g class="anim-marca nota ${m.cls || ''} ${m.fim ? 'fim' : ''}"><rect x="${x - w / 2}" y="${y - 11}" width="${w}" height="20" rx="6"/><text x="${x}" y="${y + 3}" text-anchor="middle">${esc(txt)}</text></g>`;
}

function painelHtml(p) {
  return `<div class="anim-painel"><div class="anim-painel-tit">${esc(txtL(p.titulo))}</div>
    <table><thead><tr>${p.cols.map(c => `<th>${esc(txtL(c))}</th>`).join('')}</tr></thead>
    <tbody>${p.linhas.length ? p.linhas.map((l, i) => `<tr class="${(p.novo || []).includes(i) ? 'novo' : ''}">${l.map(c => `<td>${esc(txtL(c))}</td>`).join('')}</tr>`).join('')
      : `<tr><td colspan="${p.cols.length}" class="muted">${t('anim.vazia')}</td></tr>`}</tbody></table></div>`;
}

function mostrarPasso(id, i, animar) {
  const inst = ANIM_INST.get(id); const fig = document.getElementById(id);
  if (!inst || !fig) return;
  const { def } = inst; const n = def.passos.length;
  inst.i = Math.max(0, Math.min(n - 1, i));
  cancelAnimationFrame(inst.raf); clearTimeout(inst.timer);
  const ps = def.passos[inst.i];
  fig.querySelectorAll('.anim-link').forEach(g => { g.classList.remove('bloq', 'falha', 'ativo', 'tunel', 'alerta'); });
  Object.entries(ps.links || {}).forEach(([k, est]) => fig.querySelector(`[data-link="${k}"]`)?.classList.add(...est.split(' ')));
  fig.querySelectorAll('.anim-no').forEach(g => g.classList.toggle('foco', (ps.foco || []).includes(g.dataset.no)));
  const din = fig.querySelector('.anim-din');
  const pacs = ps.pacotes || [];
  din.innerHTML = (ps.marcas || []).map(m => marcaSvg(def, m)).join('') + pacs.map(svgPacote).join('');
  fig.querySelector('.anim-paineis').innerHTML = (ps.paineis || []).map(painelHtml).join('');
  fig.querySelector('.anim-legenda').innerHTML = `<span class="anim-n">${t('anim.passo', inst.i + 1, n)}</span> ${inst.passos[inst.i] || ''}`;
  fig.querySelector('.anim-pontos').innerHTML = def.passos.map((_, k) => `<button class="${k === inst.i ? 'atual' : ''}" data-acao="anim-ir" data-anim="${id}" data-i="${k}" aria-label="${esc(t('anim.passo', k + 1, n))}"></button>`).join('');
  const play = fig.querySelector('.anim-play');
  play.textContent = inst.tocando ? t('anim.pausar') : (inst.i === n - 1 && inst.fimVisto ? t('anim.repetir') : t('anim.tocar'));
  const gs = [...din.querySelectorAll('.anim-pac')];
  const rotas = pacs.map(p => rotaPontos(def, p));
  const colocar = (k, f) => {
    const pos = posNaRota(rotas[k], f, pacs[k].dy ?? -18);
    const mw = Math.min(def.w / 2, Number(gs[k].getAttribute('data-mw')) || 0);  // o pacote não sai da área do desenho
    const x = Math.max(mw, Math.min(def.w - mw, pos.x));
    // perto de um dispositivo nas pontas da rota, o pacote sobe para não cobrir o ícone
    const r = pacs[k].rota, perto = Math.min(typeof r[0] === 'string' ? pos.s : 1e9, typeof r[r.length - 1] === 'string' ? pos.L - pos.s : 1e9);
    const y = pos.y - (pos.L && pacs[k].dy === undefined ? 20 * Math.max(0, 1 - perto / 40) : 0);
    gs[k].setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`); return pos.L;
  };
  const terminar = () => {
    gs.forEach((g, k) => { colocar(k, 1); g.setAttribute('opacity', pacs[k].some ? '0' : '1'); });
    din.querySelectorAll('.anim-marca.fim').forEach(m => m.classList.add('visivel'));
    if (inst.i === n - 1) inst.fimVisto = true;
    if (inst.tocando) {
      if (inst.i < n - 1) inst.timer = setTimeout(() => mostrarPasso(id, inst.i + 1, true), Math.max(1600, (inst.passos[inst.i] || '').length * 30));
      else { inst.tocando = false; play.textContent = t('anim.repetir'); }
    }
  };
  if (!animar || movimentoReduzido() || !gs.length) { terminar(); return; }
  const durs = pacs.map((p, k) => (p.dur || Math.max(900, colocar(k, 0) * 4.2)));
  const atrasos = pacs.map(p => p.atraso || 0);
  const fimTotal = Math.max(...durs.map((d, k) => d + atrasos[k]));
  const t0 = performance.now();
  const quadro = agora => {
    if (!document.getElementById(id)) return;
    const dt = agora - t0;
    gs.forEach((g, k) => {
      const f = Math.max(0, Math.min(1, (dt - atrasos[k]) / durs[k]));
      if (dt >= atrasos[k]) g.setAttribute('opacity', f >= 1 && pacs[k].some ? '0' : '1');
      colocar(k, f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2);
    });
    if (dt < fimTotal) inst.raf = requestAnimationFrame(quadro); else terminar();
  };
  inst.raf = requestAnimationFrame(quadro);
}

function acaoAnimacao(acao, id, i) {
  const inst = ANIM_INST.get(id); if (!inst) return;
  const n = inst.def.passos.length;
  switch (acao) {
    case 'anim-play':
      if (inst.tocando) { inst.tocando = false; cancelAnimationFrame(inst.raf); clearTimeout(inst.timer); mostrarPasso(id, inst.i, false); return; }
      inst.tocando = true;
      mostrarPasso(id, inst.i === n - 1 && inst.fimVisto ? 0 : inst.i, true); return;
    case 'anim-prox': inst.tocando = false; mostrarPasso(id, inst.i + 1, true); return;
    case 'anim-ant': inst.tocando = false; mostrarPasso(id, inst.i - 1, true); return;
    case 'anim-ini': inst.tocando = false; inst.fimVisto = false; mostrarPasso(id, 0, false); return;
    case 'anim-ir': inst.tocando = false; mostrarPasso(id, i, true); return;
  }
}
// Chamada depois de cada render: prepara as animações recém-desenhadas e esquece as que saíram da tela
function iniciarAnimacoes() {
  injetarIcones();
  for (const [id, inst] of ANIM_INST) {
    const fig = document.getElementById(id);
    if (!fig) { cancelAnimationFrame(inst.raf); clearTimeout(inst.timer); ANIM_INST.delete(id); continue; }
    if (!fig.dataset.pronto) { fig.dataset.pronto = '1'; mostrarPasso(id, 0, false); }
  }
}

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

/* ------------------------------------------------------------------ 5. RESUMOS */
function renderBloco(b) {
  switch (b.tipo) {
    case 'texto':  return `<p>${b.html}</p>`;
    case 'alerta': return `<div class="callout alerta">${b.html}</div>`;
    case 'lista': {
      const tag = b.ordenada ? 'ol' : 'ul';
      return `${b.titulo ? `<p class="tabela-titulo">${esc(b.titulo)}</p>` : ''}<${tag}>${b.itens.map(i => `<li>${i}</li>`).join('')}</${tag}>`;
    }
    case 'definicoes':
      return `<dl class="defs">${b.itens.map(([a, d]) => `<dt>${a}</dt><dd>${d}</dd>`).join('')}</dl>`;
    case 'codigo':
      return `<div class="code"><div class="code-cab"><span>${esc(b.titulo || t('geral.comandos'))}</span>
        <button class="btn-copiar" data-acao="copiar" data-texto="${esc(b.codigo)}">${t('geral.copiar')}</button></div>
        <pre><code>${esc(b.codigo)}</code></pre></div>`;
    case 'tabela':
      return `${b.titulo ? `<p class="tabela-titulo">${esc(b.titulo)}</p>` : ''}<div class="tabela-wrap"><table>
        <thead><tr>${b.cabecalho.map(h => `<th>${h}</th>`).join('')}</tr></thead>
        <tbody>${b.linhas.map(l => `<tr>${l.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    case 'prova':
      return `<div class="callout prova"><h4>${t('geral.provaTitulo')}</h4><ul>${b.itens.map(i => `<li>${i}</li>`).join('')}</ul></div>`;
    case 'icones': return renderIcones(b);
    case 'animacao': return renderAnimacao(b);
    default: return '';
  }
}
const renderBlocos = bs => (bs || []).map(renderBloco).join('');

RENDER.resumos = ([capId, topId]) => {
  const el = $('#aba-resumos');
  const caps = D().capitulos;
  if (!caps.length) { el.innerHTML = vazio(t('resumos.nenhum')); return; }
  const cap = capPorId(capId) || caps[0];
  const idx = caps.indexOf(cap);
  const ant = caps[idx - 1], prox = caps[idx + 1];
  const estudado = !!E.capsEstudados[cap.id];
  const labs = guiasEnsp().filter(g => g.cap === cap.id);

  el.innerHTML = `
  <div class="layout-resumo">
    <aside class="lista-caps">
      <label class="campo so-mobile">${t('resumos.capitulo')}
        <select data-campo="resumo-sel">${caps.map(c => `<option value="${c.id}" ${c.id === cap.id ? 'selected' : ''}>${c.numero}. ${esc(c.titulo)}${E.capsEstudados[c.id] ? ' ✓' : ''}</option>`).join('')}</select>
      </label>
      <nav aria-label="${esc(t('resumos.capitulos'))}">${caps.map(c => `<a href="${linkResumo(c.id)}" class="${c.id === cap.id ? 'ativo' : ''}">
        <span class="num">${String(c.numero).padStart(2, '0')}</span><span>${esc(c.titulo)}</span>${E.capsEstudados[c.id] ? `<span class="ok" title="${esc(t('resumos.estudado'))}">✓</span>` : ''}</a>`).join('')}</nav>
    </aside>
    <article class="resumo">
      <div class="resumo-cab">
        <div><div class="num-cap">${t('geral.capitulo', cap.numero)}</div><h1>${esc(cap.titulo)}</h1></div>
        <button class="btn ${estudado ? 'btn-ok' : 'btn-primario'}" data-acao="estudado" data-cap="${cap.id}">${estudado ? t('resumos.btnEstudado') : t('resumos.btnMarcar')}</button>
      </div>
      ${cap.exemplo ? `<div class="aviso-exemplo">${esc(cap.fonte || t('geral.conteudoExemplo'))}</div>` : (cap.fonte ? `<p class="muted pequeno">${esc(t('geral.fonte', cap.fonte))}</p>` : '')}
      ${cap.introducao ? `<p class="intro">${cap.introducao}</p>` : ''}
      <ul class="sumario">${cap.topicos.map(x => `<li><a href="${linkResumo(cap.id, x.id)}">${esc(x.titulo)}</a></li>`).join('')}</ul>
      ${cap.topicos.map(x => `<section class="topico ${x.id === topId ? 'destaque' : ''}" id="t-${cap.id}-${x.id}">
          <h2>${esc(x.titulo)}</h2>${renderBlocos(x.blocos)}</section>`).join('')}
      ${labs.length ? `<div class="card bloco-espaco"><h3>${t('resumos.praticar')}</h3><ul class="lista-simples">${labs.map(g => {
          const pg = progressoGuia(g);
          return `<li><span>${esc(g.titulo)} <span class="muted pequeno">(${t('ensp.progresso', pg.feitos, pg.total)})</span></span><a class="btn btn-peq" href="${linkEnsp(g.id)}">${t('geral.abrir')}</a></li>`; }).join('')}</ul></div>` : ''}
      <div class="card notas-cap">
        <div class="linha-acoes" style="justify-content:space-between"><h3 style="margin:0">${t('resumos.anotacoes')}</h3><span class="nota-status" id="nota-status-resumo"></span></div>
        <p class="muted pequeno">${t('resumos.anotacoesSub')}</p>
        <textarea data-campo="nota" data-cap="${cap.id}" data-status="nota-status-resumo" placeholder="${esc(t('resumos.anotacoesPh'))}">${esc(E.anotacoes[cap.id] || '')}</textarea>
      </div>
      <div class="nav-caps">
        ${ant ? `<a class="btn" href="${linkResumo(ant.id)}">← ${t('geral.capitulo', ant.numero)}</a>` : '<span></span>'}
        <div class="linha-acoes">
          <a class="btn" href="#flashcards/${cap.id}">${t('resumos.flashcardsCap')}</a>
          <button class="btn" data-acao="q-cap" data-cap="${cap.id}">${t('resumos.treinar')}</button>
          ${prox ? `<a class="btn btn-primario" href="${linkResumo(prox.id)}">${t('geral.capitulo', prox.numero)} →</a>` : ''}
        </div>
      </div>
    </article>
  </div>`;

  if (topId) {
    const alvo = document.getElementById(`t-${cap.id}-${topId}`);
    if (alvo) requestAnimationFrame(() => alvo.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }
};

/* ------------------------------------------------------------------ 5b. eNSP PRO (laboratórios guiados) */
const guiasEnsp = () => D().ensp?.guias || [];
const guiaPorId = id => guiasEnsp().find(g => g.id === id);
function progressoGuia(g) {
  const feitos = (g.passos || []).filter(p => E.ensp[g.id]?.[p.id]).length;
  const total = (g.passos || []).length;
  return { feitos, total, pct: pct(feitos, total), completo: total > 0 && feitos === total };
}

RENDER.ensp = ([guiaId, passoId]) => {
  const el = $('#aba-ensp');
  const guias = guiasEnsp();
  const fontes = D().ensp?.fontes || [];
  if (!guias.length) {
    el.innerHTML = `<div class="cab-pagina"><h1>${t('ensp.titulo')}</h1><p>${t('ensp.sub')}</p></div>` + vazio(t('ensp.nenhum'));
    return;
  }
  const g = guiaPorId(guiaId) || guias[0];
  const idx = guias.indexOf(g);
  const ant = guias[idx - 1], prox = guias[idx + 1];
  const pg = progressoGuia(g);
  const cap = g.cap ? capPorId(g.cap) : null;

  el.innerHTML = `
  <div class="layout-resumo">
    <aside class="lista-caps">
      <label class="campo so-mobile">${t('ensp.guia')}
        <select data-campo="ensp-sel">${guias.map((x, i) => { const p = progressoGuia(x);
          return `<option value="${x.id}" ${x.id === g.id ? 'selected' : ''}>${i}. ${esc(x.titulo)}${p.completo ? ' ✓' : (p.feitos ? ` (${p.pct}%)` : '')}</option>`; }).join('')}</select>
      </label>
      <nav aria-label="${esc(t('ensp.guias'))}">${guias.map((x, i) => { const p = progressoGuia(x);
        return `<a href="${linkEnsp(x.id)}" class="${x.id === g.id ? 'ativo' : ''}">
          <span class="num">${String(i).padStart(2, '0')}</span>
          <span class="guia-item"><span>${esc(x.titulo)}</span>${p.feitos && !p.completo ? `<span class="barra-prog mini"><i style="width:${p.pct}%"></i></span>` : ''}</span>
          ${p.completo ? `<span class="ok" title="${esc(t('ensp.concluido'))}">✓</span>` : ''}</a>`; }).join('')}</nav>
      ${fontes.length ? `<div class="fontes-ensp pequeno"><strong>${t('ensp.fontes')}</strong><ul>${fontes.map(f => `<li>${f.url ? `<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.titulo)}</a>` : esc(f.titulo)}</li>`).join('')}</ul></div>` : ''}
    </aside>
    <article class="resumo">
      <div class="resumo-cab">
        <div><div class="num-cap">${t('ensp.titulo')} · ${t('ensp.guia')} ${idx}</div><h1>${esc(g.titulo)}</h1>
          <div class="linha-acoes">${g.nivel ? `<span class="tag info">${esc(g.nivel)}</span>` : ''}
            ${cap ? `<a class="tag" href="${linkResumo(cap.id)}">${esc(t('ensp.teoria', cap.numero))}: ${esc(cap.titulo)}</a>` : ''}</div></div>
      </div>
      <div class="card ensp-prog">
        <div class="linha-acoes" style="justify-content:space-between"><strong>${pg.completo ? '✓ ' + t('ensp.concluido') : t('ensp.progresso', pg.feitos, pg.total)}</strong>
          ${pg.feitos ? `<button class="btn btn-peq" data-acao="ensp-limpar" data-guia="${g.id}">${t('ensp.limpar')}</button>` : ''}</div>
        <div class="barra-prog ${pg.completo ? 'ok' : ''} bloco-espaco"><i style="width:${pg.pct}%"></i></div>
      </div>
      ${g.objetivo ? `<section class="topico"><h2>${t('ensp.objetivo')}</h2>${typeof g.objetivo === 'string' ? `<p>${g.objetivo}</p>` : renderBlocos(g.objetivo)}</section>` : ''}
      ${g.topologia && g.topologia.length ? `<section class="topico"><h2>${t('ensp.topologia')}</h2>${typeof g.topologia === 'string' ? `<p>${g.topologia}</p>` : renderBlocos(g.topologia)}</section>` : ''}
      <section class="topico"><h2>${t('ensp.passos')}</h2>
        <ul class="sumario">${g.passos.map((p, i) => `<li><a href="${linkEnsp(g.id, p.id)}" class="${E.ensp[g.id]?.[p.id] ? 'feito' : ''}">${i + 1}. ${esc(p.titulo)}</a></li>`).join('')}</ul>
        ${g.passos.map((p, i) => { const feito = !!E.ensp[g.id]?.[p.id];
          return `<div class="card passo ${feito ? 'feito' : ''} ${p.id === passoId ? 'destaque' : ''}" id="p-${g.id}-${p.id}">
            <div class="passo-cab"><h3><span class="passo-num">${t('ensp.passo', i + 1)}</span> ${esc(p.titulo)}</h3></div>
            ${renderBlocos(p.blocos)}
            <label class="passo-check"><input type="checkbox" data-campo="ensp-passo" data-guia="${g.id}" data-passo="${p.id}" ${feito ? 'checked' : ''}> ${t('ensp.concluiPasso')}</label>
          </div>`; }).join('')}
      </section>
      ${g.verificacao && g.verificacao.length ? `<section class="topico"><h2>${t('ensp.verificacao')}</h2>${renderBlocos(g.verificacao)}</section>` : ''}
      ${g.problemasComuns && g.problemasComuns.length ? `<section class="topico"><h2>${t('ensp.problemas')}</h2>${renderBlocos(g.problemasComuns)}</section>` : ''}
      <div class="nav-caps">
        ${ant ? `<a class="btn" href="${linkEnsp(ant.id)}">← ${t('ensp.anterior')}</a>` : '<span></span>'}
        <div class="linha-acoes">
          ${cap ? `<a class="btn" href="${linkResumo(cap.id)}">${t('geral.resumo')}: ${esc(t('geral.capitulo', cap.numero))}</a>` : ''}
          ${prox ? `<a class="btn btn-primario" href="${linkEnsp(prox.id)}">${t('ensp.proximo')} →</a>` : ''}
        </div>
      </div>
    </article>
  </div>`;

  if (passoId) {
    const alvo = document.getElementById(`p-${g.id}-${passoId}`);
    if (alvo) requestAnimationFrame(() => alvo.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }
};

function marcarPasso(guia, passo, feito) {
  const g = guiaPorId(guia); if (!g) return;
  const antes = progressoGuia(g).completo;
  if (feito) (E.ensp[guia] || (E.ensp[guia] = {}))[passo] = Date.now();
  else if (E.ensp[guia]) { delete E.ensp[guia][passo]; if (!Object.keys(E.ensp[guia]).length) delete E.ensp[guia]; }
  salvar();
  if (!antes && progressoGuia(g).completo) toast(t('ensp.labConcluido'));
  const y = window.scrollY; render(); window.scrollTo(0, y);
}

/* ------------------------------------------------------------------ 6. FLASHCARDS (repetição espaçada simples) */
// Caixas de Leitner: acertou sobe uma caixa, errou volta para a 0.
// Intervalo até a próxima revisão, em dias, para cada caixa:
const INTERVALOS_DIAS = [0, 1, 3, 7, 15, 30];

const FC = { cap: 'todos', status: 'todos', modo: 'todos', embaralhado: false, deck: null, i: 0, virado: false, sessao: { a: 0, e: 0 }, rota: '' };

function montarDeck() {
  let cards = D().flashcards.filter(c => FC.cap === 'todos' || c.cap === FC.cap);
  if (FC.status !== 'todos') cards = cards.filter(c => statusCard(c.id) === FC.status);
  if (FC.modo === 'errei') cards = cards.filter(c => E.cards[c.id]?.ultima === 'errei');
  if (FC.modo === 'devidos') cards = cards.filter(c => cardDevido(c.id));
  if (FC.embaralhado) cards = embaralhar(cards);
  FC.deck = cards.map(c => c.id); FC.i = 0; FC.virado = false; FC.sessao = { a: 0, e: 0 };
}
function responderCard(acertou) {
  const id = FC.deck?.[FC.i]; if (!id) return;
  const c = Object.assign({ caixa: 0, proxima: 0, acertos: 0, erros: 0, ultima: null }, E.cards[id]);
  if (acertou) { c.caixa = Math.min(c.caixa + 1, INTERVALOS_DIAS.length - 1); c.acertos++; c.ultima = 'acertei'; FC.sessao.a++; }
  else { c.caixa = 0; c.erros++; c.ultima = 'errei'; FC.sessao.e++; }
  c.proxima = Date.now() + INTERVALOS_DIAS[c.caixa] * DIA;
  E.cards[id] = c; salvar();
  FC.i++; FC.virado = false;
  renderFlashcards();
}
function virarCard() {
  FC.virado = !FC.virado;
  $('.flash')?.classList.toggle('virado', FC.virado);
}

RENDER.flashcards = (p) => {
  const chave = p.join('/');
  if (chave && chave !== FC.rota) {
    FC.rota = chave; FC.cap = p[0] || 'todos'; FC.modo = p[1] || 'todos'; FC.status = 'todos';
    montarDeck();
  }
  if (!FC.deck) montarDeck();
  renderFlashcards();
};

function renderFlashcards() {
  const el = $('#aba-flashcards');
  const base = D().flashcards.filter(c => FC.cap === 'todos' || c.cap === FC.cap);
  const cont = { naosei: 0, quase: 0, dominado: 0 };
  base.forEach(c => cont[statusCard(c.id)]++);
  const devidos = base.filter(c => cardDevido(c.id)).length;
  const sel = (v, a) => v === a ? 'selected' : '';

  el.innerHTML = `
    <div class="cab-pagina"><h1>${t('fc.titulo')}</h1>
      <p>${t('fc.sub')}</p></div>
    <div class="card filtros">
      <label class="campo">${t('fc.capitulo')}
        <select data-campo="fc-cap"><option value="todos">${t('fc.todosCaps')}</option>
        ${D().capitulos.map(c => `<option value="${c.id}" ${sel(FC.cap, c.id)}>${c.numero}. ${esc(c.titulo)}</option>`).join('')}</select></label>
      <label class="campo">${t('fc.status')}
        <select data-campo="fc-status">
          <option value="todos" ${sel(FC.status, 'todos')}>${t('fc.todos')}</option>
          <option value="naosei" ${sel(FC.status, 'naosei')}>${t('fc.naoseiNovos')}</option>
          <option value="quase" ${sel(FC.status, 'quase')}>${t('fc.st.quase')}</option>
          <option value="dominado" ${sel(FC.status, 'dominado')}>${t('fc.st.dominado')}</option></select></label>
      <label class="campo">${t('fc.modo')}
        <select data-campo="fc-modo">
          <option value="todos" ${sel(FC.modo, 'todos')}>${t('fc.todosCartoes')}</option>
          <option value="devidos" ${sel(FC.modo, 'devidos')}>${t('fc.soDevidos')}</option>
          <option value="errei" ${sel(FC.modo, 'errei')}>${t('fc.soErrei')}</option></select></label>
      <div class="linha-acoes">
        <button class="btn ${FC.embaralhado ? 'btn-primario' : ''}" data-acao="fc-embaralhar" aria-pressed="${FC.embaralhado}">${t('fc.embaralhar')}</button>
        <button class="btn" data-acao="fc-recomecar">${t('fc.recomecar')}</button>
      </div>
    </div>
    <div class="contagens">
      <span class="tag err">${t('fc.st.naosei')}: ${cont.naosei}</span>
      <span class="tag warn">${t('fc.st.quase')}: ${cont.quase}</span>
      <span class="tag ok">${t('fc.st.dominado')}: ${cont.dominado}</span>
      <span class="tag info">${t('fc.revisarHoje')}: ${devidos}</span>
    </div>
    <div id="fc-area">${areaCard()}</div>`;
}

function areaCard() {
  if (!FC.deck.length) {
    return vazio(FC.modo === 'errei' ? t('fc.nenhumErrado') : t('fc.nenhum'),
      `<button class="btn" data-acao="fc-limpar">${t('fc.mostrarTodos')}</button>`);
  }
  if (FC.i >= FC.deck.length) {
    return `<div class="card vazio"><h2>${t('fc.sessaoConcluida')}</h2>
      <p>${t('fc.resumoSessao', FC.sessao.a, FC.sessao.e, FC.deck.length)}</p>
      <div class="linha-acoes" style="justify-content:center">
        <button class="btn btn-primario" data-acao="fc-recomecar">${t('fc.recomecar')}</button>
        ${FC.sessao.e ? `<button class="btn" data-acao="fc-errados">${t('fc.revisarErrados')}</button>` : ''}
      </div></div>`;
  }
  const c = cardPorId(FC.deck[FC.i]);
  if (!c) { FC.deck = null; montarDeck(); return areaCard(); }
  const st = statusCard(c.id);
  const meta = `<div class="meta"><span class="tag">${esc(rotuloCap(c.cap))}${c.topico ? ', ' + esc(tituloTopico(c.cap, c.topico)) : ''}</span><span class="tag ${STATUS_CLASSE[st]}">${t('fc.st.' + st)}</span></div>`;
  return `
    <div class="flash-palco">
      <div class="flash ${FC.virado ? 'virado' : ''}" data-acao="fc-virar" role="button" tabindex="0" aria-label="${esc(t('fc.aria'))}">
        <div class="face frente">${meta}<div class="texto">${esc(c.frente)}</div><div class="dica">${t('fc.dicaVirar')}</div></div>
        <div class="face verso">${meta}<div class="texto">${esc(c.verso)}</div><div class="dica"><a href="${linkResumo(c.cap, c.topico)}" data-parar>${t('fc.verNoResumo')}</a></div></div>
      </div>
    </div>
    <div class="flash-acoes">
      <button class="btn btn-err" data-acao="fc-errei">${t('fc.errei')} <kbd>1</kbd></button>
      <button class="btn" data-acao="fc-virar">${t('fc.virar')}</button>
      <button class="btn btn-ok" data-acao="fc-acertei">${t('fc.acertei')} <kbd>2</kbd></button>
    </div>
    <div class="flash-info">${t('fc.info', FC.i + 1, FC.deck.length, FC.sessao.a, FC.sessao.e)}</div>`;
}

/* ------------------------------------------------------------------ 7. QUESTIONÁRIO */
const TIPOS = ['unica', 'multipla', 'vf', 'lacuna'];
const capsDasQuestoes = () => [...new Set(D().questoes.map(q => q.cap))].sort((a, b) => ordemCap(a) - ordemCap(b));
const QC = { // configuração da tela de montagem
  modo: 'treino', caps: null, tipos: new Set(TIPOS),
  filtro: 'todas', qtd: 20, minutos: DADOS.config.simuladoMinutos
};
let Q = null;        // sessão em andamento
let timerId = null;

function poolQuestoes() {
  if (!QC.caps) QC.caps = new Set(capsDasQuestoes());
  return D().questoes.filter(q => {
    if (!QC.caps.has(q.cap) || !QC.tipos.has(q.tipo)) return false;
    const h = E.historicoQuestoes[q.id];
    if (QC.filtro === 'marcadas') return !!E.marcadas[q.id];
    if (QC.filtro === 'erradas') return h && h.ultima === false;
    if (QC.filtro === 'novas') return !h;
    return true;
  });
}

// Lacuna: aceita a resposta em qualquer idioma (útil se o idioma mudar no meio do questionário).
function respostasLacuna(q) {
  const lista = l => [...(DADOS[l]?.questoes || []), ...(DADOS[l]?.provas?.simulado || []), ...(DADOS[l]?.provas?.mock || [])];
  const todas = IDIOMAS.flatMap(l => lista(l).find(x => x.id === q.id)?.correta || []);
  return [...new Set([...q.correta, ...todas])];
}
function respostaVazia(r) { return r === undefined || r === null || r === '' || (Array.isArray(r) && !r.length); }
function corrigir(q, r) {
  if (respostaVazia(r)) return false;
  switch (q.tipo) {
    case 'unica': return r === q.correta[0];
    case 'multipla': { const a = [...r].sort(), b = [...q.correta].sort(); return a.length === b.length && a.every((v, i) => v === b[i]); }
    case 'vf': return r === q.correta;
    case 'lacuna': return respostasLacuna(q).some(c => normalizar(c) === normalizar(r));
  }
  return false;
}
function textoResposta(q, r) {
  if (respostaVazia(r)) return `<em class="muted">${t('q.semResposta')}</em>`;
  switch (q.tipo) {
    case 'unica': return `${LETRAS[r]}) ${q.opcoes[r]}`;
    case 'multipla': return [...r].sort().map(i => `${LETRAS[i]}) ${q.opcoes[i]}`).join('<br>');
    case 'vf': return r ? t('q.verdadeiro') : t('q.falso');
    case 'lacuna': return esc(r);
  }
  return '';
}
const textoCorreta = q => q.tipo === 'lacuna' ? q.correta.map(esc).join(t('q.ou')) : textoResposta(q, q.tipo === 'unica' ? q.correta[0] : q.correta);

function registrarHistorico(id, ok) {
  const h = E.historicoQuestoes[id] || (E.historicoQuestoes[id] = { acertos: 0, erros: 0, ultima: null });
  ok ? h.acertos++ : h.erros++; h.ultima = ok;
}

function iniciarQuiz(opts = {}) {
  let pool;
  if (opts.ids) pool = opts.ids.map(questaoPorId).filter(Boolean);
  else if (opts.cap) pool = D().questoes.filter(q => q.cap === opts.cap);
  else pool = poolQuestoes();
  if (!pool.length) { toast(t('q.nenhumaFiltro')); return; }
  let lista = embaralhar(pool);
  if (!opts.ids && !opts.cap) lista = lista.slice(0, Math.max(1, Math.min(Number(QC.qtd) || lista.length, lista.length)));
  const modo = opts.modo || QC.modo;
  Q = { modo, ids: lista.map(q => q.id), i: 0, resp: {}, conf: {}, inicio: Date.now(),
        limite: modo === 'simulado' ? Math.max(1, Number(QC.minutos) || DADOS.config.simuladoMinutos) * 60 : null };
  clearInterval(timerId); timerId = setInterval(tick, 1000);
  if (location.hash !== '#questionario') location.hash = '#questionario'; else render();
  window.scrollTo(0, 0);
}

function tick() {
  if (!Q) { clearInterval(timerId); return; }
  const dec = (Date.now() - Q.inicio) / 1000;
  const el = $('#q-timer');
  if (Q.limite) {
    const rest = Q.limite - dec;
    if (el) { el.textContent = '⏱ ' + fmtTempo(rest); el.classList.toggle('alerta', rest < 300); }
    if (rest <= 0) { toast(t('q.tempoEsgotado')); finalizarQuiz(true); }
  } else if (el) el.textContent = '⏱ ' + fmtTempo(dec);
}

RENDER.questionario = () => { Q ? renderQuestao() : renderConfig(); };

function renderConfig() {
  const el = $('#aba-questionario');
  const disponiveis = poolQuestoes().length;
  const caps = capsDasQuestoes();
  const marcadas = D().questoes.filter(q => E.marcadas[q.id]);
  el.innerHTML = `
    <div class="cab-pagina"><h1>${t('q.titulo')}</h1>
      <p>${t('q.sub')}</p></div>
    <div class="card config-grid">
      <div><h3>${t('q.modo')}</h3>
        <div class="segmento" role="group" aria-label="${esc(t('q.modo'))}">
          <button class="${QC.modo === 'treino' ? 'ativo' : ''}" data-acao="q-modo" data-valor="treino">${t('q.treino')}<small>${t('q.treinoSub')}</small></button>
          <button class="${QC.modo === 'simulado' ? 'ativo' : ''}" data-acao="q-modo" data-valor="simulado">${t('q.simulado')}<small>${t('q.simuladoSub')}</small></button>
        </div></div>
      <div><h3>${t('q.capsTemas')}</h3>
        <div class="checks">${caps.map(c => {
          const n = D().questoes.filter(q => q.cap === c).length;
          const cap = capPorId(c);
          return `<label><input type="checkbox" data-campo="q-cap" value="${esc(c)}" ${QC.caps.has(c) ? 'checked' : ''}> ${cap ? `${cap.numero}. ${esc(cap.titulo)}` : esc(c)} <span class="muted">(${n})</span></label>`;
        }).join('') || `<span class="muted">${t('q.nenhumaQuestao')}</span>`}</div>
        <div class="linha-acoes bloco-espaco"><button class="btn btn-peq" data-acao="q-caps" data-valor="todos">${t('q.marcarTodos')}</button><button class="btn btn-peq" data-acao="q-caps" data-valor="nenhum">${t('q.desmarcarTodos')}</button></div>
      </div>
      <div><h3>${t('q.tipos')}</h3>
        <div class="checks">${TIPOS.map(k => `<label><input type="checkbox" data-campo="q-tipo" value="${k}" ${QC.tipos.has(k) ? 'checked' : ''}> ${t('q.tipo.' + k)}</label>`).join('')}</div></div>
      <div class="filtros">
        <label class="campo">${t('q.quais')}
          <select data-campo="q-filtro">
            <option value="todas" ${QC.filtro === 'todas' ? 'selected' : ''}>${t('q.f.todas')}</option>
            <option value="novas" ${QC.filtro === 'novas' ? 'selected' : ''}>${t('q.f.novas')}</option>
            <option value="erradas" ${QC.filtro === 'erradas' ? 'selected' : ''}>${t('q.f.erradas')}</option>
            <option value="marcadas" ${QC.filtro === 'marcadas' ? 'selected' : ''}>${t('q.f.marcadas')}</option>
          </select></label>
        <label class="campo">${t('q.quantidade', disponiveis)}
          <input type="number" min="1" max="${Math.max(1, disponiveis)}" value="${QC.qtd}" data-campo="q-qtd"></label>
        ${QC.modo === 'simulado' ? `<label class="campo">${t('q.tempoMin')}<input type="number" min="1" max="300" value="${QC.minutos}" data-campo="q-min"></label>` : ''}
      </div>
      <div><button class="btn btn-primario" data-acao="q-iniciar" ${disponiveis ? '' : 'disabled'}>${t('q.comecar', QC.modo, Math.min(QC.qtd, disponiveis))}</button></div>
    </div>
    <div class="card">
      <h2>${t('q.marcadasTitulo', marcadas.length)}</h2>
      ${marcadas.length ? `<ul class="lista-simples">${marcadas.map(q => `<li><span>${esc(textoPuro(q.enunciado))}<br><span class="muted pequeno">${esc(rotuloCap(q.cap))}, ${esc(tituloTopico(q.cap, q.topico))}</span></span>
        <button class="btn btn-peq" data-acao="q-desmarcar" data-id="${q.id}">${t('q.remover')}</button></li>`).join('')}</ul>
        <div class="bloco-espaco"><button class="btn" data-acao="q-treinar-marcadas">${t('q.treinarMarcadas')}</button></div>`
      : `<p class="muted">${t('q.marcadasVazio')}</p>`}
    </div>`;
}

function renderQuestao() {
  const el = $('#aba-questionario');
  const q = questaoPorId(Q.ids[Q.i]);
  if (!q) { Q = null; clearInterval(timerId); renderConfig(); return; }
  const r = Q.resp[q.id];
  const treino = Q.modo === 'treino';
  const conf = treino && Q.conf[q.id];
  const ok = conf && corrigir(q, r);
  const respondidas = Q.ids.filter(id => treino ? Q.conf[id] : !respostaVazia(Q.resp[id])).length;

  let corpo = '';
  if (q.tipo === 'unica' || q.tipo === 'multipla' || q.tipo === 'vf') {
    const opcoes = q.tipo === 'vf' ? [t('q.verdadeiro'), t('q.falso')] : q.opcoes;
    corpo = opcoes.map((o, i) => {
      const valor = q.tipo === 'vf' ? (i === 0) : i;
      const selecionada = q.tipo === 'multipla' ? (r || []).includes(i) : r === valor;
      const correta = q.tipo === 'vf' ? q.correta === valor : q.correta.includes(i);
      let cls = selecionada ? 'sel' : '';
      if (conf) cls = correta ? 'certa' : (selecionada ? 'errada' : '');
      return `<button class="opcao ${q.tipo === 'multipla' ? 'multi' : ''} ${cls}" data-acao="q-op" data-v="${valor}" ${conf ? 'disabled' : ''}>
        <span class="marcador">${q.tipo === 'vf' ? (i === 0 ? t('q.letraV') : t('q.letraF')) : LETRAS[i]}</span><span>${o}</span></button>`;
    }).join('');
  } else {
    corpo = `<input type="text" class="lacuna-input ${conf ? (ok ? 'certa' : 'errada') : ''}" data-campo="q-lacuna" value="${esc(r || '')}" placeholder="${esc(t('q.lacunaPh'))}" ${conf ? 'disabled' : ''} autocomplete="off">`;
  }

  const feedback = conf ? `<div class="feedback ${ok ? 'ok' : 'err'}">
      <strong class="veredito">${ok ? t('q.correto') : t('q.incorreto')}</strong>
      ${ok ? '' : `<div><strong>${t('q.respCorreta')}</strong> ${textoCorreta(q)}</div>`}
      <p style="margin:.5em 0">${q.explicacao || ''}</p>
      <a href="${linkResumo(q.cap, q.topico)}">${esc(t('q.revisarResumo', rotuloCap(q.cap), tituloTopico(q.cap, q.topico)))}</a></div>` : '';

  const ultima = Q.i === Q.ids.length - 1;
  const acoes = treino
    ? `<button class="btn" data-acao="q-finalizar">${t('q.encerrar')}</button>
       ${conf ? `<button class="btn btn-primario" data-acao="${ultima ? 'q-finalizar' : 'q-proxima'}">${ultima ? t('q.verResultado') : t('q.proxima')}</button>`
              : `<button class="btn btn-primario" data-acao="q-confirmar">${t('q.confirmar')}</button>`}`
    : `<div class="linha-acoes"><button class="btn" data-acao="q-anterior" ${Q.i === 0 ? 'disabled' : ''}>${t('q.anterior')}</button>
       <button class="btn" data-acao="q-proxima" ${ultima ? 'disabled' : ''}>${t('q.proximaSeta')}</button></div>
       <button class="btn btn-primario" data-acao="q-finalizar">${t('q.finalizarSimulado')}</button>`;

  el.innerHTML = `
    <div class="quiz-topo">
      <strong>${t('q.questaoDe', Q.modo, Q.i + 1, Q.ids.length)}</strong>
      <div class="barra-prog"><i style="width:${pct(respondidas, Q.ids.length)}%"></i></div>
      <span class="timer" id="q-timer">⏱ --:--</span>
    </div>
    <div class="card questao">
      <div class="questao-meta">
        <div class="tags"><span class="tag">${esc(rotuloCap(q.cap))}</span><span class="tag">${esc(tituloTopico(q.cap, q.topico))}</span><span class="tag info">${t('q.tipo.' + q.tipo)}</span>${q.fonte ? `<span class="tag">${esc(q.fonte)}</span>` : ''}</div>
        <button class="btn btn-peq btn-marcar ${E.marcadas[q.id] ? 'ativo' : ''}" data-acao="q-marcar" data-id="${q.id}">${E.marcadas[q.id] ? t('q.marcada') : t('q.marcar')}</button>
      </div>
      <div class="enunciado">${q.enunciado}</div>
      <div class="instrucao">${t('q.instr.' + q.tipo)}</div>
      ${corpo}
      ${feedback}
      <div class="acoes">${acoes}</div>
    </div>
    ${treino ? '' : `<div class="card questao"><h3>${t('q.navegar')}</h3>
      <div class="grade-q">${Q.ids.map((id, i) => `<button data-acao="q-ir" data-i="${i}" class="${i === Q.i ? 'atual' : ''} ${!respostaVazia(Q.resp[id]) ? 'resp' : ''} ${E.marcadas[id] ? 'marc' : ''}" aria-label="${esc(t('q.questaoN', i + 1))}">${i + 1}</button>`).join('')}</div>
      <p class="muted pequeno bloco-espaco">${t('q.legenda')}</p></div>`}`;
  tick();
  if (q.tipo === 'lacuna' && !conf) $('.lacuna-input')?.focus();
}

function escolherOpcao(valorTxt) {
  const q = questaoPorId(Q.ids[Q.i]);
  if (Q.modo === 'treino' && Q.conf[q.id]) return;
  const v = q.tipo === 'vf' ? valorTxt === 'true' : Number(valorTxt);
  if (q.tipo === 'multipla') {
    const arr = [...(Q.resp[q.id] || [])]; const k = arr.indexOf(v);
    k >= 0 ? arr.splice(k, 1) : arr.push(v);
    Q.resp[q.id] = arr;
  } else Q.resp[q.id] = v;
  renderQuestao();
}
function confirmarResposta() {
  const q = questaoPorId(Q.ids[Q.i]);
  if (respostaVazia(Q.resp[q.id])) { toast(t('q.escolhaAntes')); return; }
  Q.conf[q.id] = true;
  registrarHistorico(q.id, corrigir(q, Q.resp[q.id]));
  salvar(); renderQuestao();
}

function finalizarQuiz(auto = false) {
  if (!Q) return;
  const treino = Q.modo === 'treino';
  if (!auto) {
    if (treino && !Object.keys(Q.conf).length) {
      if (!confirm(t('q.confirmaSemResp'))) return;
      Q = null; clearInterval(timerId); render(); return;
    }
    if (!treino) {
      const sem = Q.ids.filter(id => respostaVazia(Q.resp[id])).length;
      if (!confirm(sem ? t('q.confirmaSemRespSim', sem) : t('q.confirmaFinalizar'))) return;
    }
  }
  clearInterval(timerId);
  const ids = treino ? Q.ids.filter(id => Q.conf[id]) : Q.ids;
  const res = { id: 't' + Date.now(), data: Date.now(), modo: Q.modo, total: 0, acertos: 0,
                tempoSeg: Math.round((Date.now() - Q.inicio) / 1000), porCap: {}, porTopico: {}, erradas: [], respostas: {}, esgotado: auto };
  ids.forEach(id => {
    const q = questaoPorId(id); if (!q) return;
    const r = Q.resp[id]; const ok = corrigir(q, r);
    res.total++; res.respostas[id] = respostaVazia(r) ? null : r;
    if (ok) res.acertos++; else res.erradas.push(id);
    const pc = res.porCap[q.cap] || (res.porCap[q.cap] = { t: 0, a: 0 }); pc.t++; if (ok) pc.a++;
    const kt = q.cap + '|' + (q.topico || '');
    const ptp = res.porTopico[kt] || (res.porTopico[kt] = { t: 0, a: 0 }); ptp.t++; if (ok) ptp.a++;
    if (!treino) registrarHistorico(id, ok); // no treino o histórico já foi gravado ao confirmar
  });
  res.pct = pct(res.acertos, res.total);
  E.tentativas.unshift(res); E.tentativas = E.tentativas.slice(0, 30);
  salvar(); Q = null;
  location.hash = '#resultados/' + res.id;
}

/* ------------------------------------------------------------------ 7b. ABAS SIMULADO E MOCK */
// Provas fixas transcritas das capturas em material/simulado e material/mock
// (DADOS.<idioma>.provas). Os resultados ficam em E.provas[prova], separados do questionário.
const PROVAS = ['simulado', 'mock'];
const PV = {};                                   // prova em andamento por aba
const PVC = { simulado: { modo: 'prova', ordem: 'original', qtd: null }, mock: { modo: 'prova', ordem: 'original', qtd: null } };
let pvTimerId = null;
const questoesProva = p => D().provas?.[p] || [];
const questaoProva = (p, id) => questoesProva(p).find(q => q.id === id);
const resultadosProva = p => E.provas[p] || [];
const linkProva = (p, resId) => `#${p}${resId ? '/resultado/' + resId : ''}`;
const figuraProva = q => (q.figura && DADOS.figuras?.[q.id])
  ? `<figure class="prova-fig"><img src="${DADOS.figuras[q.id]}" alt="${esc(t('pv.figAlt'))}"></figure>` : '';
const tagFonteProva = q => q.fonte ? `<span class="tag ${q.gabaritoVisivel ? 'ok' : 'warn'}" title="${esc(q.gabaritoVisivel ? t('pv.gabVisivelTitulo') : t('pv.gabMaterialTitulo'))}">${esc(q.fonte)}</span>` : '';

RENDER.simulado = p => renderProva('simulado', p);
RENDER.mock = p => renderProva('mock', p);
function renderProva(prova, [sub, resId]) {
  if (sub === 'resultado') return renderResultadoProva(prova, resId);
  PV[prova] ? renderQuestaoProva(prova) : renderInicioProva(prova);
}

function renderInicioProva(prova) {
  const el = $('#aba-' + prova);
  const qs = questoesProva(prova); const c = PVC[prova];
  const total = qs.length;
  const qtd = Math.min(total, Math.max(1, Number(c.qtd) || total));
  const visiveis = qs.filter(q => q.gabaritoVisivel).length;
  const caps = new Set(qs.map(q => q.cap)).size;
  const hist = resultadosProva(prova);
  const melhor = hist.length ? Math.max(...hist.map(r => r.pct)) : null;
  el.innerHTML = `
    <div class="cab-pagina"><h1>${t('pv.titulo.' + prova)}</h1><p>${t('pv.sub.' + prova, total)}</p></div>
    <div class="card res-numeros prova-stats">
      <div><span>${t('pv.total')}</span><strong>${total}</strong></div>
      <div><span>${t('pv.gabCaptura')}</span><strong>${visiveis}</strong></div>
      <div><span>${t('pv.gabMaterial')}</span><strong>${total - visiveis}</strong></div>
      <div><span>${t('pv.capitulos')}</span><strong>${caps}</strong></div>
      <div><span>${t('pv.ultima')}</span><strong>${hist.length ? hist[0].pct + '%' : '–'}</strong></div>
      <div><span>${t('pv.melhor')}</span><strong>${melhor === null ? '–' : melhor + '%'}</strong></div>
    </div>
    <div class="card config-grid">
      <div><h3>${t('pv.comoFazer')}</h3><div class="segmento">
        <button class="${c.modo === 'prova' ? 'ativo' : ''}" data-acao="pv-modo" data-prova="${prova}" data-valor="prova">${t('pv.modoNome.prova')}<small>${t('pv.modoProvaSub')}</small></button>
        <button class="${c.modo === 'treino' ? 'ativo' : ''}" data-acao="pv-modo" data-prova="${prova}" data-valor="treino">${t('pv.modoNome.treino')}<small>${t('pv.modoTreinoSub')}</small></button>
      </div></div>
      <div><h3>${t('pv.ordem')}</h3><div class="segmento">
        <button class="${c.ordem === 'original' ? 'ativo' : ''}" data-acao="pv-ordem" data-prova="${prova}" data-valor="original">${t('pv.ordemOriginal')}</button>
        <button class="${c.ordem === 'aleatoria' ? 'ativo' : ''}" data-acao="pv-ordem" data-prova="${prova}" data-valor="aleatoria">${t('pv.ordemAleatoria')}</button>
      </div></div>
      <div class="filtros"><label class="campo">${t('pv.qtd', total)}
        <input type="number" min="1" max="${Math.max(1, total)}" value="${qtd}" data-campo="pv-qtd" data-prova="${prova}"></label></div>
      <p class="muted pequeno">${t('pv.dicaQtd')}</p>
      <div><button class="btn btn-primario" data-acao="pv-iniciar" data-prova="${prova}" ${total ? '' : 'disabled'}>${t('pv.comecar', c.modo, qtd)}</button></div>
    </div>
    <div class="card"><h2>${t('pv.historico')}</h2>
      ${hist.length ? `<ul class="lista-simples">${hist.map(r => `<li><span>${esc(t('pv.linhaHist', fmtData(r.data), t('pv.modoNome.' + r.modo), r.acertos, r.total, r.pct))}</span>
        <a class="btn btn-peq" href="${linkProva(prova, r.id)}">${t('pv.verResultado')}</a></li>`).join('')}</ul>`
      : `<p class="muted">${t('pv.historicoVazio')}</p>`}
    </div>`;
}

function iniciarProva(prova, opts = {}) {
  const c = PVC[prova];
  let lista = opts.ids ? opts.ids.map(id => questaoProva(prova, id)).filter(Boolean) : questoesProva(prova);
  if (!lista.length) { toast(t('q.nenhumaFiltro')); return; }
  if (!opts.ids) {
    if (c.ordem === 'aleatoria') lista = embaralhar(lista);
    lista = lista.slice(0, Math.max(1, Math.min(Number(c.qtd) || lista.length, lista.length)));
  }
  PV[prova] = { modo: opts.modo || c.modo, ids: lista.map(q => q.id), i: 0, resp: {}, conf: {}, inicio: Date.now() };
  clearInterval(pvTimerId); pvTimerId = setInterval(tickProva, 1000);
  if (location.hash !== '#' + prova) location.hash = '#' + prova; else render();
  window.scrollTo(0, 0);
}
function tickProva() {
  const aba = rotaAtual().aba;
  if (!PROVAS.some(p => PV[p])) { clearInterval(pvTimerId); return; }
  const el = $('#pv-timer');
  if (el && PV[aba]) el.textContent = '⏱ ' + fmtTempo((Date.now() - PV[aba].inicio) / 1000);
}

function renderQuestaoProva(prova) {
  const el = $('#aba-' + prova);
  const P = PV[prova];
  const q = questaoProva(prova, P.ids[P.i]);
  if (!q) { delete PV[prova]; renderInicioProva(prova); return; }
  const r = P.resp[q.id];
  const treino = P.modo === 'treino';
  const conf = treino && P.conf[q.id];
  const ok = conf && corrigir(q, r);
  const respondidas = P.ids.filter(id => treino ? P.conf[id] : !respostaVazia(P.resp[id])).length;
  let corpo;
  if (q.tipo === 'lacuna') {
    corpo = `<input type="text" class="lacuna-input ${conf ? (ok ? 'certa' : 'errada') : ''}" data-campo="pv-lacuna" data-prova="${prova}" value="${esc(r || '')}" placeholder="${esc(t('q.lacunaPh'))}" ${conf ? 'disabled' : ''} autocomplete="off">`;
  } else {
    const opcoes = q.tipo === 'vf' ? [t('q.verdadeiro'), t('q.falso')] : q.opcoes;
    corpo = opcoes.map((o, i) => {
      const valor = q.tipo === 'vf' ? (i === 0) : i;
      const selecionada = q.tipo === 'multipla' ? (r || []).includes(i) : r === valor;
      const correta = q.tipo === 'vf' ? q.correta === valor : q.correta.includes(i);
      let cls = selecionada ? 'sel' : '';
      if (conf) cls = correta ? 'certa' : (selecionada ? 'errada' : '');
      return `<button class="opcao ${q.tipo === 'multipla' ? 'multi' : ''} ${cls}" data-acao="pv-op" data-prova="${prova}" data-v="${valor}" ${conf ? 'disabled' : ''}>
        <span class="marcador">${q.tipo === 'vf' ? (i === 0 ? t('q.letraV') : t('q.letraF')) : LETRAS[i]}</span><span>${o}</span></button>`;
    }).join('');
  }
  const feedback = conf ? `<div class="feedback ${ok ? 'ok' : 'err'}">
      <strong class="veredito">${ok ? t('q.correto') : t('q.incorreto')}</strong>
      ${ok ? '' : `<div><strong>${t('q.respCorreta')}</strong> ${textoCorreta(q)}</div>`}
      <p style="margin:.5em 0">${q.explicacao || ''}</p>
      ${q.gabaritoVisivel ? '' : `<p class="muted pequeno">${t('pv.gabMaterialTitulo')}</p>`}
      <a href="${linkResumo(q.cap, q.topico)}">${esc(t('q.revisarResumo', rotuloCap(q.cap), tituloTopico(q.cap, q.topico)))}</a></div>` : '';
  const ultima = P.i === P.ids.length - 1;
  const acoes = treino
    ? `<button class="btn" data-acao="pv-finalizar" data-prova="${prova}">${t('q.encerrar')}</button>
       ${conf ? `<button class="btn btn-primario" data-acao="${ultima ? 'pv-finalizar' : 'pv-proxima'}" data-prova="${prova}">${ultima ? t('q.verResultado') : t('q.proxima')}</button>`
              : `<button class="btn btn-primario" data-acao="pv-confirmar" data-prova="${prova}">${t('q.confirmar')}</button>`}`
    : `<div class="linha-acoes"><button class="btn" data-acao="pv-anterior" data-prova="${prova}" ${P.i === 0 ? 'disabled' : ''}>${t('q.anterior')}</button>
       <button class="btn" data-acao="pv-proxima" data-prova="${prova}" ${ultima ? 'disabled' : ''}>${t('q.proximaSeta')}</button></div>
       <button class="btn btn-primario" data-acao="pv-finalizar" data-prova="${prova}">${t('pv.finalizar')}</button>`;
  el.innerHTML = `
    <div class="quiz-topo">
      <strong>${t('pv.questaoDe', t('pv.titulo.' + prova), t('pv.modoNome.' + P.modo), P.i + 1, P.ids.length)}</strong>
      <div class="barra-prog"><i style="width:${pct(respondidas, P.ids.length)}%"></i></div>
      <span class="timer" id="pv-timer">⏱ ${fmtTempo((Date.now() - P.inicio) / 1000)}</span>
    </div>
    <div class="card questao">
      <div class="questao-meta">
        <div class="tags"><span class="tag">${esc(rotuloCap(q.cap))}</span><span class="tag">${esc(tituloTopico(q.cap, q.topico))}</span><span class="tag info">${t('q.tipo.' + q.tipo)}</span>${tagFonteProva(q)}</div>
      </div>
      <div class="enunciado">${q.enunciado}</div>
      ${figuraProva(q)}
      <div class="instrucao">${t('q.instr.' + q.tipo)}</div>
      ${corpo}
      ${feedback}
      <div class="acoes">${acoes}</div>
    </div>
    ${treino ? '' : `<div class="card questao"><h3>${t('q.navegar')}</h3>
      <div class="grade-q">${P.ids.map((id, i) => `<button data-acao="pv-ir" data-prova="${prova}" data-i="${i}" class="${i === P.i ? 'atual' : ''} ${!respostaVazia(P.resp[id]) ? 'resp' : ''}" aria-label="${esc(t('q.questaoN', i + 1))}">${i + 1}</button>`).join('')}</div>
      <p class="muted pequeno bloco-espaco">${t('pv.legenda')}</p></div>`}`;
  if (q.tipo === 'lacuna' && !conf) $('.lacuna-input')?.focus();
}

function escolherOpcaoProva(prova, valorTxt) {
  const P = PV[prova]; const q = questaoProva(prova, P.ids[P.i]);
  if (P.modo === 'treino' && P.conf[q.id]) return;
  const v = q.tipo === 'vf' ? valorTxt === 'true' : Number(valorTxt);
  if (q.tipo === 'multipla') {
    const arr = [...(P.resp[q.id] || [])]; const k = arr.indexOf(v);
    k >= 0 ? arr.splice(k, 1) : arr.push(v);
    P.resp[q.id] = arr;
  } else P.resp[q.id] = v;
  renderQuestaoProva(prova);
}
function confirmarProva(prova) {
  const P = PV[prova]; const id = P.ids[P.i];
  if (respostaVazia(P.resp[id])) { toast(t('q.escolhaAntes')); return; }
  P.conf[id] = true; renderQuestaoProva(prova);
}
function irQuestaoProva(prova, i) {
  const P = PV[prova]; if (i < 0 || i >= P.ids.length) return;
  P.i = i; renderQuestaoProva(prova); window.scrollTo(0, 0);
}

function finalizarProva(prova) {
  const P = PV[prova]; if (!P) return;
  const treino = P.modo === 'treino';
  if (treino && !Object.keys(P.conf).length) {
    if (!confirm(t('pv.confirmaSairTreino'))) return;
    delete PV[prova]; render(); return;
  }
  if (!treino) {
    const sem = P.ids.filter(id => respostaVazia(P.resp[id])).length;
    if (!confirm(sem ? t('pv.confirmaSemResp', sem) : t('pv.confirmaFinalizar'))) return;
  }
  const ids = treino ? P.ids.filter(id => P.conf[id]) : P.ids;
  const res = { id: 'p' + Date.now(), data: Date.now(), modo: P.modo, total: 0, acertos: 0, emBranco: 0,
                tempoSeg: Math.round((Date.now() - P.inicio) / 1000), porCap: {}, porTopico: {}, erradas: [], respostas: {} };
  ids.forEach(id => {
    const q = questaoProva(prova, id); if (!q) return;
    const r = P.resp[id]; const ok = corrigir(q, r);
    res.total++; res.respostas[id] = respostaVazia(r) ? null : r;
    if (respostaVazia(r)) res.emBranco++;
    if (ok) res.acertos++; else res.erradas.push(id);
    const pc = res.porCap[q.cap] || (res.porCap[q.cap] = { t: 0, a: 0 }); pc.t++; if (ok) pc.a++;
    const kt = q.cap + '|' + (q.topico || '');
    const ptp = res.porTopico[kt] || (res.porTopico[kt] = { t: 0, a: 0 }); ptp.t++; if (ok) ptp.a++;
  });
  res.pct = pct(res.acertos, res.total);
  E.provas[prova] = [res, ...resultadosProva(prova)].slice(0, 20);
  salvar(); delete PV[prova];
  location.hash = linkProva(prova, res.id);
}

// Plano de estudo: capítulos abaixo do limiar, ordenados pelo número de erros (o que mais
// pesou na nota primeiro). Cada um traz os tópicos que falharam e atalhos de estudo.
function planoEstudoProva(r) {
  const lim = DADOS.config.limiarTemaFracoPct;
  return Object.entries(r.porCap)
    .map(([cap, v]) => ({ cap, ...v, erros: v.t - v.a, p: pct(v.a, v.t) }))
    .filter(x => x.p < lim)
    .sort((a, b) => b.erros - a.erros || a.p - b.p || ordemCap(a.cap) - ordemCap(b.cap))
    .map(x => ({ ...x, topicos: Object.entries(r.porTopico)
      .map(([k, v]) => { const [cap, top] = k.split('|'); return { cap, top, ...v, p: pct(v.a, v.t) }; })
      .filter(y => y.cap === x.cap && y.a < y.t).sort((a, b) => a.p - b.p) }));
}

function renderResultadoProva(prova, resId) {
  const el = $('#aba-' + prova);
  const hist = resultadosProva(prova);
  const titulo = t('pv.titulo.' + prova);
  if (!hist.length) {
    el.innerHTML = `<div class="cab-pagina"><h1>${t('pv.resTitulo', titulo)}</h1></div>` +
      vazio(t('pv.historicoVazio'), `<a class="btn btn-primario" href="${linkProva(prova)}">${t('pv.irInicio')}</a>`);
    return;
  }
  const r = hist.find(x => x.id === resId) || hist[0];
  const cfg = DADOS.config;
  const aprovado = r.pct >= cfg.notaAprovacaoPct;
  const cor = r.pct >= 80 ? 'var(--ok)' : r.pct >= 60 ? 'var(--warn)' : 'var(--err)';
  const caps = Object.entries(r.porCap).sort((a, b) => ordemCap(a[0]) - ordemCap(b[0]));
  const tops = Object.entries(r.porTopico).map(([k, v]) => { const [cap, top] = k.split('|'); return { cap, top, ...v, p: pct(v.a, v.t) }; })
    .sort((a, b) => ordemCap(a.cap) - ordemCap(b.cap));
  const fracos = tops.filter(x => x.p < cfg.limiarTemaFracoPct).sort((a, b) => a.p - b.p || b.t - a.t).slice(0, 12);
  const plano = planoEstudoProva(r);
  const erradas = r.erradas.map(id => questaoProva(prova, id)).filter(Boolean);
  const diag = r.pct >= 80 ? 'bom' : r.pct >= 60 ? 'medio' : 'fraco';
  const outra = prova === 'simulado' ? 'mock' : 'simulado';
  const li = (txt, acoes) => `<li class="linha-acoes" style="justify-content:space-between"><span>${txt}</span>${acoes}</li>`;

  const passosPlano = plano.map((x, i) => {
    const cap = capPorId(x.cap);
    const lab = guiasEnsp().find(g => g.cap === x.cap && !progressoGuia(g).completo) || guiasEnsp().find(g => g.cap === x.cap);
    const temQs = D().questoes.some(q => q.cap === x.cap);
    return `<li class="plano-item">
      <div><strong>${i + 1}. ${esc(rotuloCap(x.cap))}${cap ? ': ' + esc(cap.titulo) : ''}</strong>
        <span class="tag err">${esc(t('pv.planoAcerto', x.a, x.t, x.p))}</span></div>
      ${x.topicos.length ? `<div class="muted pequeno">${t('pv.planoTopicos')} ${x.topicos.map(y => `<a href="${linkResumo(y.cap, y.top)}">${esc(tituloTopico(y.cap, y.top))}</a> (${y.a}/${y.t})`).join(', ')}</div>` : ''}
      <div class="linha-acoes">
        <a class="btn btn-peq btn-primario" href="${linkResumo(x.cap)}">${t('geral.resumo')}</a>
        <a class="btn btn-peq" href="#flashcards/${x.cap}">${t('painel.btnFlashcards')}</a>
        ${temQs ? `<button class="btn btn-peq" data-acao="q-cap" data-cap="${x.cap}">${t('pv.treinarCap')}</button>` : ''}
        ${lab ? `<a class="btn btn-peq" href="${linkEnsp(lab.id)}">${t('pv.lab')}</a>` : ''}
      </div></li>`;
  }).join('');

  const extras = [];
  if (erradas.length) extras.push(li(t('pv.refazerErradas', erradas.length), `<button class="btn btn-peq btn-primario" data-acao="pv-refazer" data-prova="${prova}" data-res="${r.id}">${t('pv.refazer')}</button>`));
  if (r.emBranco) extras.push(li(t('pv.emBrancoDica', r.emBranco), ''));
  const devidos = D().flashcards.filter(c => cardDevido(c.id)).length;
  if (devidos) extras.push(li(t('res.cardsHoje', devidos), `<a class="btn btn-peq" href="#flashcards/todos/devidos">${t('geral.revisar')}</a>`));
  if (r.total < questoesProva(prova).length || r.modo === 'treino') extras.push(li(t('pv.fazerCompleta'), `<a class="btn btn-peq" href="${linkProva(prova)}">${t('pv.novaTentativa')}</a>`));
  extras.push(li(t('pv.outraProva', t('pv.titulo.' + outra)), `<a class="btn btn-peq" href="${linkProva(outra)}">${t('geral.abrir')}</a>`));

  el.innerHTML = `
    <div class="cab-pagina linha-acoes" style="justify-content:space-between;align-items:flex-end">
      <div><h1>${t('pv.resTitulo', titulo)}</h1><p>${t('pv.resFeito', t('pv.modoNome.' + r.modo), fmtData(r.data))}</p></div>
      <div class="linha-acoes">
        <label class="campo">${t('res.outras')}
          <select data-campo="pv-res-sel" data-prova="${prova}">${hist.map(x => `<option value="${x.id}" ${x.id === r.id ? 'selected' : ''}>${fmtData(x.data)}, ${t('pv.modoNome.' + x.modo)}, ${x.pct}%</option>`).join('')}</select></label>
        <a class="btn" href="${linkProva(prova)}">${t('pv.irInicio')}</a>
      </div>
    </div>
    <div class="card res-topo">
      <div class="anel" style="--p:${r.pct};--c:${cor}"><div><div><strong>${r.pct}%</strong><span>${t('res.deAcerto')}</span></div></div></div>
      <div class="res-numeros">
        <div><span>${t('res.nota')}</span><strong>${t('res.notaValor', r.acertos, r.total)}</strong></div>
        <div><span>${t('pv.erradasN')}</span><strong>${r.total - r.acertos - (r.emBranco || 0)}</strong></div>
        <div><span>${t('pv.emBranco')}</span><strong>${r.emBranco || 0}</strong></div>
        <div><span>${t('res.tempo')}</span><strong>${fmtTempo(r.tempoSeg)}</strong></div>
        <div><span>${t('res.media')}</span><strong>${fmtTempo(r.total ? r.tempoSeg / r.total : 0)}</strong></div>
        <div><span>${t('res.referencia', cfg.notaAprovacaoPct)}</span><strong style="color:${aprovado ? 'var(--ok)' : 'var(--err)'}">${aprovado ? t('res.atingida') : t('res.naoAtingida')}</strong></div>
      </div>
    </div>
    <div class="card diag diag-${diag}"><h2>${t('pv.diagTitulo')}</h2><p>${t('pv.diag.' + diag, r.pct)}</p></div>
    <div class="grid-2">
      <div class="card"><h2>${t('pv.plano')}</h2>
        <p class="muted">${plano.length ? t('pv.planoSub', cfg.limiarTemaFracoPct) : t('pv.planoVazio', cfg.limiarTemaFracoPct)}</p>
        ${plano.length ? `<ol class="lista-simples plano-estudo">${passosPlano}</ol>` : ''}
        <h2 class="bloco-espaco">${t('pv.extras')}</h2>
        <ul class="lista-simples passos">${extras.join('')}</ul>
      </div>
      <div class="card"><h2>${t('res.fracos')}</h2>
        ${fracos.length ? `<ul class="lista-simples">${fracos.map(x => `<li><span>${esc(t('res.reviseTopico', rotuloCap(x.cap), tituloTopico(x.cap, x.top)))} <span class="tag err">${x.a}/${x.t}</span></span><a class="btn btn-peq" href="${linkResumo(x.cap, x.top)}">${t('geral.abrir')}</a></li>`).join('')}</ul>`
          : `<p class="muted">${t('res.nenhumFraco', cfg.limiarTemaFracoPct)}</p>`}
        <h2 class="bloco-espaco">${t('res.porCap')}</h2>${caps.map(([c, v]) => barra(`<a href="${linkResumo(c)}">${esc(rotuloCap(c))}</a>`, v.a, v.t)).join('')}
      </div>
    </div>
    <div class="card"><h2>${t('pv.erradas', erradas.length)}</h2>
      ${erradas.length ? erradas.map(q => `<div class="erro-item">
          <div class="tags linha-acoes"><span class="tag">${esc(rotuloCap(q.cap))}</span><span class="tag">${esc(tituloTopico(q.cap, q.topico))}</span>${tagFonteProva(q)}</div>
          <div class="enunciado" style="margin-top:8px">${q.enunciado}</div>
          ${figuraProva(q)}
          <dl class="resp-grid"><dt>${t('res.suaResp')}</dt><dd>${textoResposta(q, r.respostas[q.id])}</dd><dt>${t('res.correta')}</dt><dd><strong>${textoCorreta(q)}</strong></dd></dl>
          <p style="margin:.4em 0">${q.explicacao || ''}</p>
          <a href="${linkResumo(q.cap, q.topico)}">${esc(t('q.revisarResumo', rotuloCap(q.cap), tituloTopico(q.cap, q.topico)))}</a>
        </div>`).join('') : `<p class="muted">${t('pv.nenhumaErrada')}</p>`}
    </div>`;
}

/* ------------------------------------------------------------------ 8. RESULTADO E ANÁLISE */
function barra(rotulo, a, tot) {
  const p = pct(a, tot); const cls = p >= 80 ? 'bom' : p >= 60 ? 'medio' : 'ruim';
  return `<div class="barra-linha"><div class="barra-rotulo">${rotulo}</div>
    <div class="barra-trilho" role="img" aria-label="${esc(t('res.aria', p))}"><div class="barra-preench ${cls}" style="width:${Math.max(p, 2)}%"></div></div>
    <div class="barra-valor">${a}/${tot}, ${p}%</div></div>`;
}
const rotuloModo = m => t('res.modo.' + (m === 'simulado' ? 'simulado' : 'treino'));

RENDER.resultados = ([id]) => {
  const el = $('#aba-resultados');
  if (!E.tentativas.length) {
    el.innerHTML = `<div class="cab-pagina"><h1>${t('res.titulo')}</h1></div>` +
      vazio(t('res.vazio'), `<a class="btn btn-primario" href="#questionario">${t('res.fazer')}</a>`);
    return;
  }
  const r = E.tentativas.find(x => x.id === id) || E.tentativas[0];
  const cfg = DADOS.config;
  const aprovado = r.pct >= cfg.notaAprovacaoPct;
  const cor = r.pct >= 80 ? 'var(--ok)' : r.pct >= 60 ? 'var(--warn)' : 'var(--err)';

  const caps = Object.entries(r.porCap).sort((a, b) => ordemCap(a[0]) - ordemCap(b[0]));
  const tops = Object.entries(r.porTopico).map(([k, v]) => { const [cap, top] = k.split('|'); return { cap, top, ...v, p: pct(v.a, v.t) }; })
    .sort((a, b) => ordemCap(a.cap) - ordemCap(b.cap));
  const fracos = tops.filter(x => x.p < cfg.limiarTemaFracoPct).sort((a, b) => a.p - b.p);
  const capsFracos = caps.filter(([, v]) => pct(v.a, v.t) < cfg.limiarTemaFracoPct).map(([c]) => c);
  const erradasValidas = r.erradas.filter(questaoPorId);
  const li = (txt, acoes) => `<li class="linha-acoes" style="justify-content:space-between"><span>${txt}</span>${acoes}</li>`;

  // Próximos passos sugeridos
  const passos = [];
  if (erradasValidas.length) passos.push(li(t('res.refacaErradas', erradasValidas.length), `<button class="btn btn-peq btn-primario" data-acao="q-refazer" data-res="${r.id}">${t('res.refazerErradas')}</button>`));
  capsFracos.forEach(c => {
    const cap = capPorId(c);
    passos.push(li(esc(t('res.releia', rotuloCap(c), cap ? cap.titulo : '')),
      `<span class="linha-acoes"><a class="btn btn-peq" href="${linkResumo(c)}">${t('geral.resumo')}</a><a class="btn btn-peq" href="#flashcards/${c}">${t('painel.btnFlashcards')}</a></span>`));
    const lab = guiasEnsp().find(g => g.cap === c && !progressoGuia(g).completo);
    if (lab) passos.push(li(esc(t('res.labCap', lab.titulo)), `<a class="btn btn-peq" href="${linkEnsp(lab.id)}">${t('geral.abrir')}</a>`));
  });
  if (r.pct >= 80 && r.modo === 'treino') passos.push(li(t('res.bomTreino'), `<a class="btn btn-peq" href="#questionario">${t('res.montarSimulado')}</a>`));
  if (r.pct >= 80 && r.modo === 'simulado') {
    const prox = D().capitulos.find(c => !E.capsEstudados[c.id]);
    passos.push(prox ? li(t('res.avance', prox.numero), `<a class="btn btn-peq" href="${linkResumo(prox.id)}">${t('painel.abrirResumo')}</a>`)
                     : `<li><span>${t('res.mantenha')}</span></li>`);
  }
  const devidos = D().flashcards.filter(c => cardDevido(c.id)).length;
  if (devidos) passos.push(li(t('res.cardsHoje', devidos), `<a class="btn btn-peq" href="#flashcards/todos/devidos">${t('geral.revisar')}</a>`));

  el.innerHTML = `
    <div class="cab-pagina linha-acoes" style="justify-content:space-between;align-items:flex-end">
      <div><h1>${t('res.titulo')}</h1><p>${t('res.feitoEm', rotuloModo(r.modo), fmtData(r.data), r.esgotado)}</p></div>
      <label class="campo">${t('res.outras')}
        <select data-campo="res-sel">${E.tentativas.map(x => `<option value="${x.id}" ${x.id === r.id ? 'selected' : ''}>${fmtData(x.data)}, ${rotuloModo(x.modo)}, ${x.pct}%</option>`).join('')}</select></label>
    </div>
    <div class="card res-topo">
      <div class="anel" style="--p:${r.pct};--c:${cor}"><div><div><strong>${r.pct}%</strong><span>${t('res.deAcerto')}</span></div></div></div>
      <div class="res-numeros">
        <div><span>${t('res.nota')}</span><strong>${t('res.notaValor', r.acertos, r.total)}</strong></div>
        <div><span>${t('res.tempo')}</span><strong>${fmtTempo(r.tempoSeg)}</strong></div>
        <div><span>${t('res.media')}</span><strong>${fmtTempo(r.total ? r.tempoSeg / r.total : 0)}</strong></div>
        <div><span>${t('res.referencia', cfg.notaAprovacaoPct)}</span><strong style="color:${aprovado ? 'var(--ok)' : 'var(--err)'}">${aprovado ? t('res.atingida') : t('res.naoAtingida')}</strong></div>
      </div>
    </div>
    <div class="grid-2">
      <div class="card"><h2>${t('res.porCap')}</h2>${caps.map(([c, v]) => barra(`<a href="${linkResumo(c)}">${esc(rotuloCap(c))}</a>`, v.a, v.t)).join('')}
        <h2 class="bloco-espaco">${t('res.porTopico')}</h2>${tops.map(x => barra(`<a href="${linkResumo(x.cap, x.top)}">${esc(tituloTopico(x.cap, x.top))}</a> <span class="muted pequeno">(${esc(rotuloCap(x.cap))})</span>`, x.a, x.t)).join('')}</div>
      <div class="card"><h2>${t('res.fracos')}</h2>
        ${fracos.length ? `<ul class="lista-simples">${fracos.map(x => `<li><span>${esc(t('res.reviseTopico', rotuloCap(x.cap), tituloTopico(x.cap, x.top)))} <span class="tag err">${x.p}%</span></span><a class="btn btn-peq" href="${linkResumo(x.cap, x.top)}">${t('geral.abrir')}</a></li>`).join('')}</ul>`
          : `<p class="muted">${t('res.nenhumFraco', cfg.limiarTemaFracoPct)}</p>`}
        <h2 class="bloco-espaco">${t('res.proximos')}</h2>
        ${passos.length ? `<ul class="lista-simples passos">${passos.join('')}</ul>` : `<p class="muted">${t('res.continue')}</p>`}
      </div>
    </div>
    <div class="card"><h2>${t('res.erradas', erradasValidas.length)}</h2>
      ${erradasValidas.length ? erradasValidas.map(qid => {
        const q = questaoPorId(qid);
        return `<div class="erro-item">
          <div class="tags linha-acoes"><span class="tag">${esc(rotuloCap(q.cap))}</span><span class="tag">${esc(tituloTopico(q.cap, q.topico))}</span></div>
          <p class="enunciado" style="margin-top:8px">${q.enunciado}</p>
          <dl class="resp-grid"><dt>${t('res.suaResp')}</dt><dd>${textoResposta(q, r.respostas[qid])}</dd><dt>${t('res.correta')}</dt><dd><strong>${textoCorreta(q)}</strong></dd></dl>
          <p style="margin:.4em 0">${q.explicacao || ''}</p>
          <a href="${linkResumo(q.cap, q.topico)}">${esc(t('q.revisarResumo', rotuloCap(q.cap), tituloTopico(q.cap, q.topico)))}</a>
        </div>`; }).join('') : `<p class="muted">${t('res.nenhumaErrada')}</p>`}
    </div>`;
};

/* ------------------------------------------------------------------ 9. EXTRAS */
const SUB_EXTRAS = ['glossario', 'comandos', 'comparacoes', 'anotacoes', 'plano', 'backup'];
let notaCapExtras = null;

RENDER.extras = ([sub]) => {
  sub = SUB_EXTRAS.includes(sub) ? sub : 'glossario';
  const el = $('#aba-extras');
  el.innerHTML = `<div class="cab-pagina"><h1>${t('ext.titulo')}</h1></div>
    <nav class="sub-nav">${SUB_EXTRAS.map(k => `<a href="#extras/${k}" class="${k === sub ? 'ativo' : ''}">${t('ext.' + k)}</a>`).join('')}</nav>
    <div id="extras-conteudo"></div>`;
  ({ glossario: extGlossario, comandos: extComandos, comparacoes: extComparacoes, anotacoes: extAnotacoes, plano: extPlano, backup: extBackup })[sub]($('#extras-conteudo'));
};

function extGlossario(el) {
  const temEx = D().glossario.some(g => g.exemplo);
  el.innerHTML = `<div class="card">
    ${temEx ? `<div class="aviso-exemplo">${t('ext.glosExemplo')}</div>` : ''}
    <input type="search" class="busca" placeholder="${esc(t('ext.glosBusca'))}" data-campo="glos-busca" aria-label="${esc(t('ext.glosAria'))}">
    <div id="glos-lista"></div></div>`;
  listarGlossario('');
}
function listarGlossario(termo) {
  const tn = normalizar(termo);
  const itens = D().glossario.filter(g => !tn || normalizar(g.termo + ' ' + g.nome + ' ' + g.definicao).includes(tn))
    .sort((a, b) => a.termo.localeCompare(b.termo, LOCALE()));
  $('#glos-lista').innerHTML = itens.length ? itens.map(g => `<div class="glos-item"><span class="sigla">${esc(g.termo)}</span><strong>${esc(g.nome)}</strong> ${g.exemplo ? avisoExemploMini() : ''}
    <div>${esc(g.definicao)}</div>${g.cap ? `<a class="pequeno" href="${linkResumo(g.cap)}">${esc(rotuloCap(g.cap))}</a>` : ''}</div>`).join('')
    : `<p class="muted">${t('ext.glosNada')}</p>`;
}

function extComandos(el) {
  el.innerHTML = `<div class="card">
    ${D().comandos.some(c => c.exemplo) ? `<div class="aviso-exemplo">${t('ext.cmdExemplo')}</div>` : ''}
    <input type="search" class="busca" placeholder="${esc(t('ext.cmdBusca'))}" data-campo="cmd-busca" aria-label="${esc(t('ext.cmdAria'))}"></div>
    <div id="cmd-lista"></div>`;
  listarComandos('');
}
function listarComandos(termo) {
  const tn = normalizar(termo);
  const html = D().comandos.map(g => {
    const itens = g.itens.filter(i => !tn || normalizar(i.cmd + ' ' + i.desc + ' ' + g.tema).includes(tn));
    if (!itens.length) return '';
    return `<div class="card"><h2>${esc(g.tema)} ${g.exemplo ? avisoExemploMini() : ''}</h2>${g.cap ? `<p class="muted pequeno"><a href="${linkResumo(g.cap)}">${esc(rotuloCap(g.cap))}</a></p>` : ''}
      ${itens.map(i => `<div class="cmd-linha"><code>${esc(i.cmd)}</code><span class="desc muted">${esc(i.desc)}</span>
        <button class="btn-copiar-claro" data-acao="copiar" data-texto="${esc(i.cmd)}">${t('geral.copiar')}</button></div>`).join('')}</div>`;
  }).join('');
  $('#cmd-lista').innerHTML = html || vazio(t('ext.cmdNada'));
}

function extComparacoes(el) {
  el.innerHTML = D().comparacoes.map(c => `<div class="card"><h2>${esc(c.titulo)} ${c.exemplo ? avisoExemploMini() : ''}</h2>${c.cap ? `<p class="muted pequeno"><a href="${linkResumo(c.cap)}">${esc(rotuloCap(c.cap))}</a></p>` : ''}
    <div class="tabela-wrap"><table><thead><tr>${c.cabecalho.map(h => `<th>${h}</th>`).join('')}</tr></thead>
    <tbody>${c.linhas.map(l => `<tr>${l.map((v, i) => i === 0 ? `<th scope="row">${v}</th>` : `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    ${c.nota ? `<p class="muted pequeno">${c.nota}</p>` : ''}</div>`).join('') || vazio(t('ext.compNada'));
}

function extAnotacoes(el) {
  const caps = D().capitulos;
  if (!caps.length) { el.innerHTML = vazio(t('painel.nenhumCap')); return; }
  if (!capPorId(notaCapExtras)) notaCapExtras = caps[0].id;
  const outras = caps.filter(c => (E.anotacoes[c.id] || '').trim());
  el.innerHTML = `<div class="card">
      <div class="filtros"><label class="campo">${t('ext.notaCap')}
        <select data-campo="nota-cap-sel">${caps.map(c => `<option value="${c.id}" ${c.id === notaCapExtras ? 'selected' : ''}>${c.numero}. ${esc(c.titulo)}</option>`).join('')}</select></label>
        <span class="nota-status" id="nota-status-extras"></span></div>
      <textarea class="bloco-espaco" data-campo="nota" data-cap="${notaCapExtras}" data-status="nota-status-extras" placeholder="${esc(t('ext.notaPh'))}">${esc(E.anotacoes[notaCapExtras] || '')}</textarea>
    </div>
    <div class="card"><h2>${t('ext.capsComNotas')}</h2>
      ${outras.length ? `<ul class="lista-simples">${outras.map(c => `<li><span><strong>${c.numero}. ${esc(c.titulo)}</strong><br><span class="muted pequeno">${esc(E.anotacoes[c.id].slice(0, 140))}${E.anotacoes[c.id].length > 140 ? '…' : ''}</span></span>
        <a class="btn btn-peq" href="${linkResumo(c.id)}">${t('painel.abrirResumo')}</a></li>`).join('')}</ul>` : `<p class="muted">${t('ext.nenhumaNota')}</p>`}
    </div>`;
}

function tarefasAutomaticas() {
  const meta = DADOS.config.metaDominioPct;
  return D().capitulos.map(c => {
    const s = statsCapitulo(c.id);
    return { cap: c, itens: [
      { txt: t('ext.planoLer'), feito: !!E.capsEstudados[c.id] },
      { txt: t('ext.planoDominar', meta, s.dom, s.cards), feito: s.cards > 0 && pct(s.dom, s.cards) >= meta },
      { txt: t('ext.planoAcertar', meta, s.certasUlt, s.qs), feito: s.qs > 0 && pct(s.certasUlt, s.qs) >= meta }
    ]};
  });
}
function tarefasEnsp() {
  return guiasEnsp().map(g => { const p = progressoGuia(g); return { guia: g, txt: t('ext.planoLab', g.titulo, p.feitos, p.total), feito: p.completo }; });
}
function extPlano(el) {
  const auto = tarefasAutomaticas();
  const labs = tarefasEnsp();
  const plano = D().plano;
  const etapas = [...new Set(plano.map(p => p.etapa))];
  const totalAuto = auto.reduce((n, a) => n + a.itens.length, 0) + labs.length;
  const feitosAuto = auto.reduce((n, a) => n + a.itens.filter(i => i.feito).length, 0) + labs.filter(l => l.feito).length;
  const manuais = [...plano, ...E.planoExtra];
  const feitosMan = manuais.filter(p => E.plano[p.id]).length;
  const total = totalAuto + manuais.length, feitos = feitosAuto + feitosMan;
  const chk = p => `<label class="plano-item ${E.plano[p.id] ? 'feito' : ''}"><input type="checkbox" data-campo="plano-chk" data-id="${p.id}" ${E.plano[p.id] ? 'checked' : ''}><span>${esc(p.tarefa)}</span></label>`;
  const autoItem = i => `<div class="plano-item ${i.feito ? 'feito' : ''}"><input type="checkbox" disabled ${i.feito ? 'checked' : ''} aria-label="${esc(i.txt)}"><span>${esc(i.txt)}</span></div>`;

  el.innerHTML = `
    <div class="card"><div class="linha-acoes" style="justify-content:space-between"><h2 style="margin:0">${t('ext.planoProgresso')}</h2><strong>${t('ext.planoDe', feitos, total)}</strong></div>
      <div class="barra-prog ok bloco-espaco"><i style="width:${pct(feitos, total)}%"></i></div></div>
    ${etapas.filter(e => e === etapas[0]).map(e => `<div class="card"><h2>${esc(e)}</h2>${plano.filter(p => p.etapa === e).map(chk).join('')}</div>`).join('')}
    <div class="card"><h2>${t('ext.planoPorCap')}</h2><p class="muted pequeno">${t('ext.planoAuto')}</p>
      ${auto.map(a => `<h3 class="bloco-espaco"><a href="${linkResumo(a.cap.id)}">${a.cap.numero}. ${esc(a.cap.titulo)}</a></h3>
        ${a.itens.map(autoItem).join('')}`).join('')}</div>
    ${labs.length ? `<div class="card"><h2>${t('ext.planoEnsp')}</h2><p class="muted pequeno">${t('ext.planoEnspSub')}</p>
      ${labs.map(l => `<div class="linha-acoes" style="justify-content:space-between">${autoItem(l)}<a class="btn btn-peq" href="${linkEnsp(l.guia.id)}">${t('geral.abrir')}</a></div>`).join('')}</div>` : ''}
    ${etapas.slice(1).map(e => `<div class="card"><h2>${esc(e)}</h2>${plano.filter(p => p.etapa === e).map(chk).join('')}</div>`).join('')}
    <div class="card"><h2>${t('ext.minhas')}</h2>
      ${E.planoExtra.map(p => `<div class="linha-acoes" style="justify-content:space-between">${chk(p)}<button class="btn btn-peq" data-acao="plano-del" data-id="${p.id}">${t('ext.excluir')}</button></div>`).join('') || `<p class="muted">${t('ext.minhasVazio')}</p>`}
      <div class="add-tarefa"><input type="text" id="nova-tarefa" placeholder="${esc(t('ext.novaTarefaPh'))}" aria-label="${esc(t('ext.novaTarefaAria'))}"><button class="btn btn-primario" data-acao="plano-add">${t('ext.adicionar')}</button></div>
    </div>`;
}

function extBackup(el) {
  const tam = new Blob([JSON.stringify(E)]).size;
  el.innerHTML = `<div class="card">
      <h2>${t('ext.bkTitulo')}</h2>
      <p>${armazenamentoOk ? t('ext.bkAuto') : t('ext.bkSemAuto')}
        ${t('ext.bkExplica')}</p>
      <p class="muted pequeno">${t('ext.bkTamanho', fmtNum(tam / 1024, 1), fmtNum(E.tentativas.length), fmtNum(Object.keys(E.cards).length))}</p>
      <div class="linha-acoes"><button class="btn btn-primario" data-acao="exportar">${t('ext.bkExportar')}</button>
        <button class="btn" data-acao="importar">${t('ext.bkImportar')}</button></div>
    </div>
    <div class="card"><h2>${t('ext.apagarTitulo')}</h2>
      <p class="muted">${t('ext.apagarSub')}</p>
      <button class="btn btn-err" data-acao="resetar">${t('ext.apagarBtn')}</button></div>`;
}
function exportar() {
  const dados = { app: 'hcia-datacom-v2-estudos', exportadoEm: new Date().toISOString(), progresso: E }; // inclui E.idioma e E.tema
  const url = URL.createObjectURL(new Blob([JSON.stringify(dados, null, 2)], { type: 'application/json' }));
  const a = document.createElement('a'); a.href = url; a.download = `hcia-datacom-progresso-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
  toast(t('ext.exportado'));
}
function importar(arquivo) {
  const fr = new FileReader();
  fr.onload = () => {
    try {
      const obj = JSON.parse(fr.result); const p = obj.progresso || obj;
      if (typeof p !== 'object' || !('cards' in p || 'tentativas' in p || 'anotacoes' in p)) throw new Error('formato');
      E = Object.assign(estadoPadrao(), p); normalizarEstado(); salvar(); FC.deck = null;
      aplicarIdioma(); render(); toast(t('ext.importado'));
    } catch (e) { toast(t('ext.invalido')); }
  };
  fr.readAsText(arquivo);
}

/* ------------------------------------------------------------------ 10. EVENTOS (delegação global) */
let notaTimer = null;

document.addEventListener('click', e => {
  if (e.target.closest('[data-parar]')) { e.stopPropagation(); return; } // link dentro do cartão não vira o cartão
  const el = e.target.closest('[data-acao]'); if (!el) return;
  const d = el.dataset;
  switch (d.acao) {
    case 'tema': E.tema = temaEscuroAtivo() ? 'light' : 'dark'; salvar(); aplicarTema(); break;
    case 'idioma': trocarIdioma(); break;
    case 'copiar': copiarTexto(d.texto); break;
    case 'estudado':
      if (E.capsEstudados[d.cap]) delete E.capsEstudados[d.cap]; else { E.capsEstudados[d.cap] = Date.now(); toast(t('resumos.marcadoToast')); }
      salvar(); render(); break;

    // eNSP Pro
    case 'ensp-limpar':
      if (confirm(t('ensp.limparConfirma'))) { delete E.ensp[d.guia]; salvar(); render(); }
      break;

    // Flashcards
    case 'fc-virar': virarCard(); break;
    case 'fc-errei': responderCard(false); break;
    case 'fc-acertei': responderCard(true); break;
    case 'fc-embaralhar': FC.embaralhado = !FC.embaralhado; montarDeck(); renderFlashcards(); break;
    case 'fc-recomecar': montarDeck(); renderFlashcards(); break;
    case 'fc-errados': FC.modo = 'errei'; FC.status = 'todos'; montarDeck(); renderFlashcards(); break;
    case 'fc-limpar': FC.cap = 'todos'; FC.status = 'todos'; FC.modo = 'todos'; montarDeck(); renderFlashcards(); break;

    // Questionário: montagem
    case 'q-modo': QC.modo = d.valor; renderConfig(); break;
    case 'q-caps': QC.caps = d.valor === 'todos' ? new Set(capsDasQuestoes()) : new Set(); renderConfig(); break;
    case 'q-iniciar': iniciarQuiz(); break;
    case 'q-cap': iniciarQuiz({ cap: d.cap, modo: 'treino' }); break;
    case 'q-treinar-marcadas': iniciarQuiz({ ids: Object.keys(E.marcadas), modo: 'treino' }); break;
    case 'q-desmarcar': delete E.marcadas[d.id]; salvar(); renderConfig(); break;
    case 'q-refazer': { const x = E.tentativas.find(y => y.id === d.res); if (x) iniciarQuiz({ ids: x.erradas, modo: 'treino' }); break; }

    // Questionário: em andamento
    case 'q-op': if (Q) escolherOpcao(d.v); break;
    case 'q-confirmar': if (Q) confirmarResposta(); break;
    case 'q-proxima': if (Q && Q.i < Q.ids.length - 1) { Q.i++; renderQuestao(); window.scrollTo(0, 0); } break;
    case 'q-anterior': if (Q && Q.i > 0) { Q.i--; renderQuestao(); } break;
    case 'q-ir': if (Q) { Q.i = Number(d.i); renderQuestao(); window.scrollTo(0, 0); } break;
    case 'q-finalizar': finalizarQuiz(false); break;
    case 'q-marcar':
      if (E.marcadas[d.id]) delete E.marcadas[d.id]; else E.marcadas[d.id] = true;
      salvar(); if (Q) renderQuestao(); break;

    // Animações dos resumos
    case 'anim-play': case 'anim-prox': case 'anim-ant': case 'anim-ini': case 'anim-ir': acaoAnimacao(d.acao, d.anim, Number(d.i)); break;

    // Simulado e Mock
    case 'pv-modo': PVC[d.prova].modo = d.valor; renderInicioProva(d.prova); break;
    case 'pv-ordem': PVC[d.prova].ordem = d.valor; renderInicioProva(d.prova); break;
    case 'pv-iniciar': iniciarProva(d.prova); break;
    case 'pv-op': if (PV[d.prova]) escolherOpcaoProva(d.prova, d.v); break;
    case 'pv-confirmar': if (PV[d.prova]) confirmarProva(d.prova); break;
    case 'pv-proxima': if (PV[d.prova]) irQuestaoProva(d.prova, PV[d.prova].i + 1); break;
    case 'pv-anterior': if (PV[d.prova]) irQuestaoProva(d.prova, PV[d.prova].i - 1); break;
    case 'pv-ir': if (PV[d.prova]) irQuestaoProva(d.prova, Number(d.i)); break;
    case 'pv-finalizar': finalizarProva(d.prova); break;
    case 'pv-refazer': { const x = resultadosProva(d.prova).find(y => y.id === d.res); if (x) iniciarProva(d.prova, { ids: x.erradas, modo: 'treino' }); break; }

    // Extras
    case 'plano-add': {
      const inp = $('#nova-tarefa'); const txt = inp.value.trim();
      if (!txt) { inp.focus(); return; }
      E.planoExtra.push({ id: 'u' + Date.now(), tarefa: txt }); salvar(); render(); break;
    }
    case 'plano-del': E.planoExtra = E.planoExtra.filter(p => p.id !== d.id); delete E.plano[d.id]; salvar(); render(); break;
    case 'exportar': exportar(); break;
    case 'importar': $('#arquivo-import').click(); break;
    case 'resetar':
      if (confirm(t('ext.apagarConfirma'))) {
        const { tema, idioma: lang } = E; E = estadoPadrao(); E.tema = tema; E.idioma = lang;
        FC.deck = null; Q = null; clearInterval(timerId); PROVAS.forEach(p => delete PV[p]); salvar(); render(); toast(t('ext.apagado'));
      }
      break;
  }
});

document.addEventListener('change', e => {
  const el = e.target; const campo = el.dataset?.campo; if (!campo) return;
  switch (campo) {
    case 'resumo-sel': location.hash = linkResumo(el.value); break;
    case 'ensp-sel': location.hash = linkEnsp(el.value); break;
    case 'ensp-passo': marcarPasso(el.dataset.guia, el.dataset.passo, el.checked); break;
    case 'res-sel': location.hash = '#resultados/' + el.value; break;
    case 'pv-res-sel': location.hash = linkProva(el.dataset.prova, el.value); break;
    case 'pv-qtd': PVC[el.dataset.prova].qtd = Math.max(1, parseInt(el.value, 10) || 1); renderInicioProva(el.dataset.prova); break;
    case 'fc-cap': FC.cap = el.value; montarDeck(); renderFlashcards(); break;
    case 'fc-status': FC.status = el.value; montarDeck(); renderFlashcards(); break;
    case 'fc-modo': FC.modo = el.value; montarDeck(); renderFlashcards(); break;
    case 'q-cap': el.checked ? QC.caps.add(el.value) : QC.caps.delete(el.value); renderConfig(); break;
    case 'q-tipo': el.checked ? QC.tipos.add(el.value) : QC.tipos.delete(el.value); renderConfig(); break;
    case 'q-filtro': QC.filtro = el.value; renderConfig(); break;
    case 'q-qtd': QC.qtd = Math.max(1, parseInt(el.value, 10) || 1); renderConfig(); break;
    case 'q-min': QC.minutos = Math.max(1, parseInt(el.value, 10) || DADOS.config.simuladoMinutos); break;
    case 'nota-cap-sel': notaCapExtras = el.value; extAnotacoes($('#extras-conteudo')); break;
    case 'plano-chk': if (el.checked) E.plano[el.dataset.id] = true; else delete E.plano[el.dataset.id]; salvar(); render(); break;
    case 'arquivo-import': if (el.files[0]) importar(el.files[0]); el.value = ''; break;
  }
});

document.addEventListener('input', e => {
  const el = e.target; const campo = el.dataset?.campo; if (!campo) return;
  if (campo === 'nota') {
    const status = document.getElementById(el.dataset.status);
    if (status) status.textContent = t('nota.salvando');
    clearTimeout(notaTimer);
    notaTimer = setTimeout(() => {
      if (el.value.trim()) E.anotacoes[el.dataset.cap] = el.value; else delete E.anotacoes[el.dataset.cap];
      salvar(); if (status) status.textContent = t('nota.salvo');
    }, 400);
  }
  if (campo === 'glos-busca') listarGlossario(el.value);
  if (campo === 'cmd-busca') listarComandos(el.value);
  if (campo === 'q-lacuna' && Q) Q.resp[Q.ids[Q.i]] = el.value;
  if (campo === 'pv-lacuna' && PV[el.dataset.prova]) { const P = PV[el.dataset.prova]; P.resp[P.ids[P.i]] = el.value; }
});

document.addEventListener('keydown', e => {
  const tg = e.target;
  // Enter na lacuna confirma (treino) ou avança (simulado)
  if (tg.dataset?.campo === 'q-lacuna' && e.key === 'Enter' && Q) {
    e.preventDefault();
    if (Q.modo === 'treino') confirmarResposta(); else if (Q.i < Q.ids.length - 1) { Q.i++; renderQuestao(); }
    return;
  }
  if (tg.id === 'nova-tarefa' && e.key === 'Enter') { $('[data-acao="plano-add"]')?.click(); return; }
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
  // Atalhos dos flashcards
  if (rotaAtual().aba === 'flashcards' && FC.deck && FC.i < FC.deck.length) {
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); virarCard(); }
    else if (e.key === '1') responderCard(false);
    else if (e.key === '2') responderCard(true);
  }
});

// Se o tema do sistema mudar e você não tiver escolhido um, acompanha.
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', aplicarTema);
window.addEventListener('hashchange', render);
window.addEventListener('beforeunload', e => { if (Q || PROVAS.some(p => PV[p])) { e.preventDefault(); e.returnValue = ''; } });

/* ------------------------------------------------------------------ INICIALIZAÇÃO */
carregar();
aplicarIdioma();
render();
})();
