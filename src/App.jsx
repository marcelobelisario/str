import React, { useState } from 'react';
import { 
  Clock, Cpu, Server, Activity, 
  BarChart, FileCode, Lock, AlertTriangle, 
  ArrowRight, ShieldCheck, LayoutTemplate,
  Calendar, CheckCircle2, PlayCircle, RefreshCw,
  ArrowRightLeft, Moon, Sun, Sparkles, Loader2, BrainCircuit, X,
  BookOpen, ArrowLeft
} from 'lucide-react';



const modules = [
  {
    id: 1,
    title: "Módulo 1: Sistemas de Tempo Real",
    shift: "08/07 - Manhã",
    icon: <Clock className="w-6 h-6 text-blue-500" />,
    summary: "Sistemas que devem responder a estímulos dentro de prazos finitos. A falha no prazo (deadline) é tão grave quanto um erro funcional. Podem ser Hard (crítico) ou Soft (tolerável).",
    visual: (
      <div className="flex flex-col items-center p-4 bg-blue-50 rounded-lg border border-blue-100">
        <div className="flex items-center space-x-4 mb-4">
          <div className="p-3 bg-white rounded-full shadow"><Activity className="text-red-500" /></div>
          <ArrowRight className="text-gray-400" />
          <div className="p-3 bg-white rounded-full shadow border-2 border-blue-500"><Cpu className="text-blue-500" /></div>
          <ArrowRight className="text-gray-400" />
          <div className="p-3 bg-white rounded-full shadow"><CheckCircle2 className="text-green-500" /></div>
        </div>
        <p className="text-sm text-center text-blue-800 font-medium">Estímulo Externo → Processamento (Determinístico) → Resposta (No Prazo)</p>
      </div>
    )
  },
  {
    id: 2,
    title: "Módulo 2: Introdução aos Sistemas Operacionais",
    shift: "08/07 - Manhã",
    icon: <LayoutTemplate className="w-6 h-6 text-purple-500" />,
    summary: "O SO cria uma ilusão de ambiente e coordena recursos. Componentes principais: processos, memória, arquivos, I/O. Visão de usuário (aplicações) vs. visão de sistema (kernel).",
    visual: (
      <div className="grid grid-cols-2 gap-2 p-4 bg-purple-50 rounded-lg border border-purple-100">
        <div className="col-span-2 text-center bg-purple-200 p-2 rounded font-bold text-purple-900 text-sm">KERNEL (Núcleo do SO)</div>
        <div className="bg-white text-gray-800 p-2 rounded shadow text-xs text-center border-t-4 border-purple-400 font-semibold">Gerência de Processos</div>
        <div className="bg-white text-gray-800 p-2 rounded shadow text-xs text-center border-t-4 border-purple-400 font-semibold">Gerência de Memória</div>
        <div className="bg-white text-gray-800 p-2 rounded shadow text-xs text-center border-t-4 border-purple-400 font-semibold">Sistemas de Arquivos</div>
        <div className="bg-white text-gray-800 p-2 rounded shadow text-xs text-center border-t-4 border-purple-400 font-semibold">Gerência de E/S (I/O)</div>
      </div>
    )
  },
  {
    id: 3,
    title: "Módulo 3: Arquitetura Computacional",
    shift: "08/07 - Manhã",
    icon: <Server className="w-6 h-6 text-indigo-500" />,
    summary: "Diferenciação entre multiprocessados, clusters e sistemas embarcados. Embarcados são dedicados, muitas vezes de tempo real e com recursos restritos (energia, memória).",
    visual: (
      <div className="flex justify-center items-center space-x-2 p-4 bg-indigo-50 rounded-lg border border-indigo-100">
        <div className="flex flex-col items-center"><div className="w-12 h-12 bg-green-200 rounded flex items-center justify-center text-xs text-green-900 font-bold text-center p-1">Sensores</div></div>
        <ArrowRight className="w-4 h-4 text-indigo-400" />
        <div className="w-20 h-20 bg-indigo-200 rounded-lg flex flex-col items-center justify-center shadow-md border border-indigo-300">
          <Cpu className="w-6 h-6 text-indigo-700 mb-1" />
          <span className="text-[10px] text-indigo-900 font-bold leading-tight text-center">Sistema<br/>Embarcado</span>
        </div>
        <ArrowRight className="w-4 h-4 text-indigo-400" />
        <div className="flex flex-col items-center"><div className="w-12 h-12 bg-red-200 rounded flex items-center justify-center text-xs text-red-900 font-bold text-center p-1">Atuadores</div></div>
      </div>
    )
  },
  {
    id: 4,
    title: "Módulo 4: Gerenciamento de Processos",
    shift: "08/07 - Manhã",
    icon: <PlayCircle className="w-6 h-6 text-emerald-500" />,
    summary: "Processo = programa em execução. Threads = processos leves (compartilham memória). Ciclo de vida: Novo, Pronto, Executando, Bloqueado, Terminado.",
    visual: (
      <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-100 text-xs">
        <div className="flex justify-between items-center mb-2">
          <div className="bg-white text-gray-800 p-1 rounded border border-gray-300 font-semibold">Novo</div>
          <ArrowRight className="w-3 text-emerald-500" />
          <div className="bg-yellow-100 text-gray-900 p-2 rounded border border-yellow-400 font-bold">Pronto</div>
          <RefreshCw className="w-3 text-emerald-500 mx-1" />
          <div className="bg-emerald-200 text-gray-900 p-2 rounded border border-emerald-500 font-bold">Executando</div>
          <ArrowRight className="w-3 text-emerald-500" />
          <div className="bg-white text-gray-800 p-1 rounded border border-gray-300 font-semibold">Terminado</div>
        </div>
        <div className="flex justify-center">
          <ArrowRight className="w-3 text-emerald-500 transform rotate-90 mx-2" />
          <div className="bg-red-100 text-gray-900 p-1 px-4 rounded border border-red-300 font-bold">Bloqueado</div>
          <ArrowRight className="w-3 text-emerald-500 transform -rotate-90 mx-2" />
        </div>
      </div>
    )
  },
  {
    id: 6,
    title: "Módulos 6 e 7: Escalonamento (RM/DM/EDF)",
    shift: "08/07 - Tarde",
    icon: <BarChart className="w-6 h-6 text-orange-500" />,
    summary: "Rate Monotonic (RM): prioridade = 1/período (ótimo para prio. fixa). EDF: prioridade baseada no deadline mais próximo (dinâmico). Teste de Liu-Layland para garantir escalonabilidade.",
    visual: (
      <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
        <div className="text-xs text-orange-900 font-bold mb-2">Gantt Chart (Exemplo EDF/RM)</div>
        <div className="w-full bg-gray-300 rounded h-6 flex overflow-hidden shadow-inner border border-gray-400">
          <div className="bg-orange-500 w-1/4 h-full flex items-center justify-center text-[10px] text-white font-bold border-r border-orange-600">Task 1 (Alta)</div>
          <div className="bg-yellow-400 w-2/4 h-full flex items-center justify-center text-[10px] text-orange-900 font-bold border-r border-yellow-600">Task 2 (Média)</div>
          <div className="bg-orange-500 w-1/4 h-full flex items-center justify-center text-[10px] text-white font-bold">Task 1</div>
        </div>
        <div className="flex justify-between mt-1 text-[10px] text-gray-700 font-semibold">
          <span>0ms</span><span>5ms</span><span>15ms</span><span>20ms</span>
        </div>
      </div>
    )
  },
  {
    id: 8,
    title: "Módulo 8: Sistemas de Tempo Real Genéricos",
    shift: "08/07 - Tarde",
    icon: <FileCode className="w-6 h-6 text-teal-500" />,
    summary: "Papel do kernel: gerenciamento de tarefas e troca de contexto. TCB (Task Control Block) armazena o estado para quando a tarefa sofre preempção. Determinismo é essencial.",
    visual: (
      <div className="flex justify-center p-4 bg-teal-50 rounded-lg border border-teal-100">
        <table className="bg-white text-xs border-collapse shadow-sm w-3/4">
          <thead>
            <tr><th colSpan="2" className="bg-teal-200 text-teal-900 p-1 border border-teal-300 font-bold">TCB (Task Control Block)</th></tr>
          </thead>
          <tbody>
            <tr><td className="border border-teal-200 p-1 font-semibold text-gray-900">Task ID</td><td className="border border-teal-200 p-1 text-gray-700 font-medium">0x01</td></tr>
            <tr><td className="border border-teal-200 p-1 font-semibold text-gray-900">Prioridade</td><td className="border border-teal-200 p-1 text-gray-700 font-medium">Alta (3)</td></tr>
            <tr><td className="border border-teal-200 p-1 font-semibold text-gray-900">Estado</td><td className="border border-teal-200 p-1 font-bold text-emerald-700">Pronto</td></tr>
            <tr><td className="border border-teal-200 p-1 font-semibold text-gray-900">Stack Pointer</td><td className="border border-teal-200 p-1 text-gray-700 font-medium">0x20001FFC</td></tr>
          </tbody>
        </table>
      </div>
    )
  },
  {
    id: 9,
    title: "Módulo 9: Programação Concorrente",
    shift: "08/07 - Noite",
    icon: <ArrowRightLeft className="w-6 h-6 text-pink-500" />,
    summary: "Concorrência vs Paralelismo. Múltiplas linhas de execução (threads) compartilhando dados traz velocidade mas também riscos (condições de corrida).",
    visual: (
      <div className="p-4 bg-pink-50 rounded-lg border border-pink-100 flex flex-col items-center">
        <div className="w-full flex justify-center mb-2">
          <div className="px-3 py-1 bg-pink-200 text-pink-900 text-xs rounded-full font-bold shadow-sm">Processo Pai</div>
        </div>
        <div className="flex space-x-4">
          <div className="flex flex-col items-center">
            <div className="h-6 w-0.5 bg-pink-400"></div>
            <div className="bg-white text-gray-800 p-2 rounded shadow text-xs border border-pink-300 font-bold">Thread 1</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="h-6 w-0.5 bg-pink-400"></div>
            <div className="bg-white text-gray-800 p-2 rounded shadow text-xs border border-pink-300 font-bold">Thread 2</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="h-6 w-0.5 bg-pink-400"></div>
            <div className="bg-white text-gray-800 p-2 rounded shadow text-xs border border-pink-300 font-bold">Thread 3</div>
          </div>
        </div>
        <div className="text-[10px] text-pink-800 mt-2 font-bold">Compartilham mesma Memória e Arquivos</div>
      </div>
    )
  },
  {
    id: 10,
    title: "Módulo 10: Sincronismo e Impasse (Deadlock)",
    shift: "08/07 - Noite",
    icon: <AlertTriangle className="w-6 h-6 text-red-500" />,
    summary: "Seção Crítica precisa de Exclusão Mútua. Deadlock ocorre se as 4 condições de Coffman existirem simultaneamente: Exclusão Mútua, Espera, Não-preempção, Espera Circular.",
    visual: (
      <div className="p-4 bg-red-50 rounded-lg border border-red-100">
        <div className="text-center text-xs text-red-900 font-bold mb-2">Condições de Deadlock (Coffman)</div>
        <div className="grid grid-cols-2 gap-2 text-[10px]">
          <div className="bg-white text-gray-800 p-2 rounded border border-red-200 flex items-center justify-center text-center shadow-sm font-semibold">1. Exclusão Mútua</div>
          <div className="bg-white text-gray-800 p-2 rounded border border-red-200 flex items-center justify-center text-center shadow-sm font-semibold">2. Posse e Espera</div>
          <div className="bg-white text-gray-800 p-2 rounded border border-red-200 flex items-center justify-center text-center shadow-sm font-semibold">3. Não-preempção</div>
          <div className="bg-white text-red-700 p-2 rounded border border-red-200 flex items-center justify-center text-center shadow-sm font-bold">4. Espera Circular ↻</div>
        </div>
      </div>
    )
  },
  {
    id: 11,
    title: "Módulos 11 e 12: FreeRTOS",
    shift: "08/07 - Noite",
    icon: <LayoutTemplate className="w-6 h-6 text-cyan-500" />,
    summary: "Uso do RTOS na prática. Comunicação inter-tarefa via Filas (Queues) seguras. Sincronização usando Semáforos e Mutexes (com herança de prioridade).",
    visual: (
      <div className="p-4 bg-cyan-50 rounded-lg border border-cyan-100 flex items-center justify-between">
        <div className="bg-white text-gray-800 p-2 rounded shadow text-xs border-l-4 border-cyan-500">
          <span className="font-bold block text-cyan-900">Task A</span>
          <span className="text-[9px] text-gray-600 font-semibold">Produtor</span>
        </div>
        <div className="flex-1 px-2 flex flex-col items-center">
          <div className="text-[10px] text-cyan-800 font-bold mb-1">Queue (FIFO)</div>
          <div className="flex space-x-1 bg-gray-300 p-1 rounded-full w-full justify-center border border-cyan-300">
            <div className="w-3 h-3 bg-cyan-500 rounded-full shadow-sm"></div>
            <div className="w-3 h-3 bg-cyan-500 rounded-full shadow-sm"></div>
            <div className="w-3 h-3 bg-gray-400 rounded-full shadow-sm"></div>
          </div>
        </div>
        <div className="bg-white text-gray-800 p-2 rounded shadow text-xs border-r-4 border-cyan-500">
          <span className="font-bold block text-cyan-900">Task B</span>
          <span className="text-[9px] text-gray-600 font-semibold">Consumidor</span>
        </div>
      </div>
    )
  },
  {
    id: 13,
    title: "Módulo 13: Memória e Recursos (Thread-safe)",
    shift: "09/07 - Manhã",
    icon: <Lock className="w-6 h-6 text-amber-500" />,
    summary: "Uso de funções thread-safe para proteger variáveis globais. Locks/Mutexes evitam corrupção de dados e condições de corrida durante o compartilhamento de recursos.",
    visual: (
      <div className="p-4 bg-amber-50 rounded-lg border border-amber-100 text-xs">
        <div className="bg-gray-900 text-green-400 p-3 rounded font-mono shadow-md overflow-x-auto whitespace-pre border border-gray-700">
          <span className="text-pink-400">mutex</span>.<span className="text-blue-300">lock</span>();{"\n"}
          <span className="text-gray-400">{'// Seção Crítica Protegida'}</span>{"\n"}
          global_sensor_data = ler_sensor();{"\n"}
          <span className="text-pink-400">mutex</span>.<span className="text-blue-300">unlock</span>();
        </div>
        <div className="mt-2 text-center text-[10px] text-amber-900 font-bold flex justify-center items-center">
          <ShieldCheck className="w-3 h-3 mr-1 text-amber-600" /> Acesso Seguro (Thread-safe)
        </div>
      </div>
    )
  }
];

const StudyPlanApp = () => {
  const [activeShift, setActiveShift] = useState('08/07 - Manhã');
  const [darkMode, setDarkMode] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  
  const [aiLoading, setAiLoading] = useState(null);
  const [aiResponse, setAiResponse] = useState({});
  const apiKey = "";
  
  const generateAIContent = async (moduleId, type, moduleTitle, moduleSummary) => {
    setAiLoading(moduleId);
    setAiResponse(prev => ({ ...prev, [moduleId]: null }));

    let prompt = "";
    if (type === 'quiz') {
      prompt = `Aja como um professor universitário de Sistemas de Tempo Real. Crie uma única pergunta de múltipla escolha (com 4 alternativas) para testar os conhecimentos sobre: ${moduleTitle}. Contexto base: ${moduleSummary}. Revele a resposta correta ao final e explique o motivo muito brevemente. Formate de forma limpa, usando quebras de linha para as opções.`;
    } else {
      prompt = `Explique o seguinte conceito de Sistemas de Tempo Real de forma extremamente simples e didática, usando uma analogia do mundo real (dia a dia), como se explicasse para um leigo. Conceito: ${moduleSummary}. Seja breve (máximo de 2 parágrafos curtos).`;
    }

    try {
      const sleep = (ms) => new Promise(r => setTimeout(r, ms));
      let result = null;
      let retries = 5;
      let delay = 1000;

      while (retries > 0 && !result) {
        try {
          const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }]
            })
          });
          if (!res.ok) throw new Error("Erro na API");
          const data = await res.json();
          result = data.candidates?.[0]?.content?.parts?.[0]?.text;
        } catch (err) {
          retries--;
          if (retries === 0) throw err;
          await sleep(delay);
          delay *= 2;
        }
      }
      
      setAiResponse(prev => ({ ...prev, [moduleId]: { type, text: result } }));
    } catch (error) {
      setAiResponse(prev => ({ ...prev, [moduleId]: { type, text: "Ocorreu um erro ao conectar com o Gemini IA. Tente novamente mais tarde." } }));
    } finally {
      setAiLoading(null);
    }
  };

  const shifts = ['08/07 - Manhã', '08/07 - Tarde', '08/07 - Noite', '09/07 - Manhã'];
  
  const filteredModules = modules.filter(m => m.shift === activeShift);

  return (
    <div className={`min-h-screen p-4 font-sans selection:bg-blue-200 transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'}`}>
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <header className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} rounded-2xl p-6 shadow-sm mb-6 border flex items-center justify-between transition-colors duration-300`}>
          <div>
            <h1 className={`text-2xl font-bold flex items-center ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              <Calendar className="mr-3 text-blue-600" /> 
              Plano de Estudo: Sistemas de Tempo Real
            </h1>
            <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Painel interativo de resumos e mapas mentais para a Prova Final.
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowTutorial(true)}
              className={`flex items-center text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${darkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <BookOpen className="w-4 h-4 mr-1.5" />
              Instalação
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full ${darkMode ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'} transition-colors`}
              aria-label="Alternar modo escuro"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div className="hidden sm:block">
              <span className={`text-xs font-bold px-3 py-1 rounded-full border ${darkMode ? 'bg-blue-900/50 text-blue-300 border-blue-800' : 'bg-blue-100 text-blue-800 border-blue-200'}`}>
                Urgência: Alta
              </span>
            </div>
          </div>
        </header>

        {showTutorial ? (
          <div className={`p-8 rounded-2xl shadow-sm border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
            <button 
              onClick={() => setShowTutorial(false)}
              className={`mb-6 flex items-center text-sm font-medium transition-colors ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'}`}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar para o Plano de Estudo
            </button>
            
            <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Como rodar este aplicativo localmente</h2>
            
            <div className={`space-y-4 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              <p>Siga os passos abaixo para executar este Guia Visual de Estudos em sua própria máquina:</p>
              
              <div className="space-y-2">
                <h3 className={`font-bold text-base ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>1. Pré-requisitos</h3>
                <p>Certifique-se de ter o <a href="https://nodejs.org/" target="_blank" rel="noreferrer" className="text-blue-500 hover:underline">Node.js</a> instalado em seu computador.</p>
              </div>

              <div className="space-y-2">
                <h3 className={`font-bold text-base ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>2. Crie o projeto React</h3>
                <div className={`p-3 rounded-lg font-mono text-xs ${darkMode ? 'bg-gray-900 text-green-400' : 'bg-gray-100 text-green-700'}`}>
                  npx create-vite@latest guia-tempo-real --template react<br/>
                  cd guia-tempo-real
                </div>
              </div>

              <div className="space-y-2">
                <h3 className={`font-bold text-base ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>3. Instale as dependências</h3>
                <p>Instale os pacotes básicos do React, além do Tailwind CSS (para os estilos) e o Lucide React (para os ícones).</p>
                <div className={`p-3 rounded-lg font-mono text-xs ${darkMode ? 'bg-gray-900 text-green-400' : 'bg-gray-100 text-green-700'}`}>
                  npm install<br/>
                  npm install lucide-react<br/>
                  npm install -D tailwindcss postcss autoprefixer<br/>
                  npx tailwindcss init -p
                </div>
              </div>

              <div className="space-y-2">
                <h3 className={`font-bold text-base ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>4. Adicione o código</h3>
                <p>Copie todo o código gerado no arquivo <strong>App.jsx</strong> e cole-o no arquivo <code className={darkMode ? 'bg-gray-700 px-1 rounded' : 'bg-gray-200 px-1 rounded'}>src/App.jsx</code> do seu projeto local.</p>
              </div>

              <div className="space-y-2">
                <h3 className={`font-bold text-base ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>5. Execute o servidor</h3>
                <div className={`p-3 rounded-lg font-mono text-xs ${darkMode ? 'bg-gray-900 text-green-400' : 'bg-gray-100 text-green-700'}`}>
                  npm run dev
                </div>
                <p>Abra o link gerado (geralmente <code>http://localhost:5173</code>) no seu navegador para ver o aplicativo rodando!</p>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Timeline Tabs */}
            <div className="flex overflow-x-auto space-x-2 mb-6 pb-2">
              {shifts.map(shift => (
                <button
                  key={shift}
                  onClick={() => setActiveShift(shift)}
                  className={`whitespace-nowrap px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 flex-1 ${
                    activeShift === shift 
                      ? 'bg-blue-600 text-white shadow-md' 
                      : (darkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 border-gray-700 border' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200')
                  }`}
                >
                  {shift}
                </button>
              ))}
            </div>

            {/* Modules Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredModules.map((mod) => (
                <div key={mod.id} className={`${darkMode ? 'bg-gray-800 border-gray-700 hover:shadow-gray-900/50' : 'bg-white border-gray-200 hover:shadow-md'} rounded-xl shadow-sm border overflow-hidden transition-all duration-300`}>
                  
                  <div className={`p-4 border-b flex items-center ${darkMode ? 'border-gray-700 bg-gray-900/50' : 'border-gray-100 bg-gray-50/50'}`}>
                    <div className="mr-3">{mod.icon}</div>
                    <h3 className={`font-bold text-lg leading-tight ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>{mod.title}</h3>
                  </div>
                  
                  <div className="p-4">
                    <div className="mb-4">
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Conceito-Chave</h4>
                      <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{mod.summary}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Representação Visual</h4>
                      <div className={`${darkMode ? 'brightness-90 contrast-125' : ''} transition-all duration-300`}>
                        {mod.visual}
                      </div>
                    </div>

                    {/* Integração IA Gemini */}
                    <div className={`mt-6 pt-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                      <div className="flex gap-2 mb-3">
                        <button 
                          onClick={() => generateAIContent(mod.id, 'quiz', mod.title, mod.summary)}
                          disabled={aiLoading === mod.id}
                          className={`flex items-center text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50 ${darkMode ? 'bg-indigo-900/50 text-indigo-300 hover:bg-indigo-800 border border-indigo-700' : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'}`}
                        >
                          <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                          ✨ Gerar Questão
                        </button>
                        <button 
                          onClick={() => generateAIContent(mod.id, 'explain', mod.title, mod.summary)}
                          disabled={aiLoading === mod.id}
                          className={`flex items-center text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50 ${darkMode ? 'bg-emerald-900/50 text-emerald-300 hover:bg-emerald-800 border border-emerald-700' : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'}`}
                        >
                          <BrainCircuit className="w-3.5 h-3.5 mr-1.5" />
                          ✨ Explicar Simples
                        </button>
                      </div>

                      {/* Loading IA */}
                      {aiLoading === mod.id && (
                        <div className={`flex items-center text-sm p-3 rounded-lg border ${darkMode ? 'bg-gray-800 border-gray-700 text-gray-300' : 'bg-gray-50 border-gray-200 text-gray-600'}`}>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin text-blue-500" />
                          <span className="animate-pulse">Consultando o Gemini IA...</span>
                        </div>
                      )}

                      {/* Resposta IA */}
                      {aiResponse[mod.id] && aiLoading !== mod.id && (
                        <div className={`relative p-4 rounded-lg text-sm leading-relaxed border ${
                          aiResponse[mod.id].type === 'quiz' 
                            ? (darkMode ? 'bg-indigo-900/20 border-indigo-800 text-indigo-200' : 'bg-indigo-50 border-indigo-200 text-indigo-900') 
                            : (darkMode ? 'bg-emerald-900/20 border-emerald-800 text-emerald-200' : 'bg-emerald-50 border-emerald-200 text-emerald-900')
                        }`}>
                          <button 
                            onClick={() => setAiResponse(prev => ({...prev, [mod.id]: null}))}
                            className="absolute top-2 right-2 p-1 rounded-full hover:bg-black/10 opacity-70 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                          <h5 className="font-bold mb-3 flex items-center">
                            {aiResponse[mod.id].type === 'quiz' ? <><Sparkles className="w-4 h-4 mr-2"/> Questão de Fixação</> : <><BrainCircuit className="w-4 h-4 mr-2"/> Explicação Simplificada</>}
                          </h5>
                          <div className="whitespace-pre-wrap">{aiResponse[mod.id].text}</div>
                        </div>
                      )}
                    </div>

                  </div>
                </div>
              ))}
            </div>

            {/* Call to action / Review */}
            {activeShift === '09/07 - Manhã' && (
              <div className="mt-6 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-6 text-white shadow-lg flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-xl mb-1">Hora da Revisão Pré-Prova! (12:00-13:00)</h3>
                  <p className="text-sm text-blue-100">Lembre-se da dica do PDF: faça uma revisão leve, relembre as fórmulas (ex: Liu-Layland) e descanse. Boa prova!</p>
                </div>
                <CheckCircle2 className="w-12 h-12 text-blue-200 opacity-80" />
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
};

export default StudyPlanApp;