# Copiloto de apoio ao aluno da UniFECAF

**Disciplina** IA Generativa Aplicada ao Desenvolvimento  
**Autoria** Preencher com os nomes dos integrantes

## Contextualização

Uma dificuldade de acesso ao ambiente virtual pode impedir que um aluno assista à aula, especialmente quando surge pouco antes do início. O problema pode estar no login, na localização de uma aula ao vivo, na disponibilidade de uma gravação ou na reprodução de um vídeo. A proposta adapta o copiloto organizacional do trabalho ao atendimento acadêmico.

## Solução desenvolvida

O protótipo oferece um chat em português. Em um caso ambíguo, o assistente pode pedir uma informação que altere a próxima orientação. Por exemplo, quando a aula sumiu, distinguir aula ao vivo de gravação evita indicar um prazo ou procedimento inadequado. Em caso urgente, sugere uma verificação breve e encaminhamento ao suporte institucional conhecido pelo aluno.

## Ferramentas e uso da IA no desenvolvimento

O ChatGPT ajudou a interpretar o enunciado, recortar o escopo, elaborar o cenário de demonstração e gerar a interface, o servidor, a base de exemplos e a documentação. O primeiro cenário surgiu no debate sobre o projeto e foi transformado em um teste de conversa com duas mensagens. O registro de evidências descreve as decisões e como verificá-las.

## Gerenciamento de contexto

O servidor procura termos na pergunta atual e nos turnos recentes do aluno, dando mais peso à pergunta atual. Ele envia até três orientações e até seis mensagens recentes ao modelo local Qwen2.5 via Ollama. O modelo retorna uma resposta e IDs de fontes em JSON. O servidor restringe os IDs exibidos aos documentos recuperados. O modo de demonstração oferece um fluxo fixo, útil para apresentar a interface sem baixar o modelo.

## Benefícios e limitações

O protótipo pode tornar mais rápido o acesso a orientações recorrentes e tornar a origem das instruções consultável na conversa. A busca por termos pode falhar com sinônimos ou recuperar documentos pouco relevantes. A filtragem de referências verifica a existência dos IDs no contexto enviado, enquanto a fidelidade do texto ainda depende do modelo. O desempenho e a latência variam de acordo com o computador. O projeto não mediu redução de chamados nem validou procedimentos com a faculdade.

## Ética e governança

A base é demonstrativa e deve passar por revisão e aprovação de quem mantém os processos da UniFECAF antes de uso oficial. Em produção, cada orientação precisaria de responsável, fonte institucional, data de revisão e procedimento para remover conteúdo desatualizado. O protótipo orienta o aluno a evitar o envio de senhas e dados pessoais. O servidor local não persiste o conteúdo das conversas e encaminha o contexto ao Ollama na mesma máquina. O atendimento que exige consultar a conta ou confirmar o estado da plataforma deve ser direcionado ao canal humano responsável.
