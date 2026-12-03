# Copiloto de Apoio ao Aluno da UniFECAF

Protótipo acadêmico de apoio ao aluno que enfrenta dificuldades para acessar o ambiente virtual, localizar uma aula ao vivo ou gravada ou reproduzir um vídeo. Usa uma base demonstrativa, com orientações genéricas que precisam de validação institucional antes de uso oficial.

## Captura da demonstração

![Conversa de exemplo sobre acesso à aula ao vivo](docs/demonstracao.png)

## Executar

1. Tenha Python 3.10 ou superior instalado.
2. Na raiz do projeto, execute `python app.py`.
3. Abra [http://127.0.0.1:8000](http://127.0.0.1:8000). O modo **Demonstração** funciona com respostas por regras, sem modelo.

Para testar a **IA local**, instale e inicie o [Ollama](https://ollama.com/), execute `ollama pull qwen2.5:3b` e selecione **IA local** na interface. Se o Ollama estiver instalado e parado, inicie-o pelo aplicativo ou execute `ollama serve` em outro terminal. O servidor usa o modelo definido em `OLLAMA_MODEL` quando a variável estiver presente. O download inicial requer internet.

## Testar o fluxo

1. Pergunte “A aula de hoje sumiu da plataforma”. Se o tipo de aula estiver ambíguo, espere uma pergunta de esclarecimento.
2. Responda “É ao vivo, começa em cinco minutos e não vi nenhum aviso”. Espera-se uma checagem breve e encaminhamento para o suporte conhecido, com referência a AVA-01.
3. Teste “O vídeo fica em tela preta” e “Esqueci minha senha”.
4. Pergunte “Quanto custa a mensalidade?”. Espera-se que o copiloto indique o limite da base.

## Tecnologias

- HTML, CSS e JavaScript na interface.
- Python na API local e na recuperação de contexto por termos.
- Ollama e Qwen2.5 no modo generativo. O servidor recupera até três orientações, passa contexto e histórico recente ao modelo e filtra as referências retornadas.
- ChatGPT no planejamento, na geração assistida de código e nos materiais da entrega. Veja [o registro de desenvolvimento](docs/evidencias-ia.md).

## Publicação no GitHub

O projeto pode ser enviado para um repositório GitHub e demonstrado localmente pelo comando acima. O workflow opcional `Publicar demonstração` publica a pasta `web` no GitHub Pages. No repositório, configure **Settings → Pages → Source → GitHub Actions** e depois execute o workflow em **Actions**. A versão do Pages oferece o modo por regras. A apresentação da IA requer o servidor local e o Ollama.

## Entrega acadêmica

- [Relatório teórico](docs/relatorio.md)
- [Evidências do uso de IA](docs/evidencias-ia.md)
- [Roteiro para o vídeo pitch](docs/pitch.md)
