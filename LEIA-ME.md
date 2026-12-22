# Casamento de Guilherme e Seline

## Alterar as fotos e os links

Extraia tudo antes de abrir Editor.html no computador. Escolha uma capa, selecione as fotos e cole os links HTTPS dos produtos. O editor mostra as imagens selecionadas. Clique em “Baixar visual.js”, substitua o arquivo de mesmo nome dentro de site e abra site/index.html para conferir. Publique também o visual.js atualizado. As imagens escolhidas ficam dentro desse arquivo. Reabra o editor após substituir o arquivo para continuar a partir da versão salva. Guarde uma cópia local.

Se preferir editar pelo código, use capa, foto e loja em site/config.js. As escolhas do editor têm prioridade. Limpe um campo no editor e baixe novamente para voltar ao valor do código. Não envie o editor para o repositório público.

A data é 11 de julho de 2027. Horário das 16h e traje esporte fino ainda são exemplos. Confira antes de publicar. O botão Google Maps traça a rota pelas coordenadas do convite. O link compartilhado pelos noivos fica em Como chegar. Confira o acesso ao portão pelo celular.

Se já implantou a primeira versão, atualize Codigo.gs e publique uma nova versão antes de atualizar o site. Na aba RSVP, a coluna D passa a receber nomes. Se houver dados antigos, guarde uma cópia e ajuste o cabeçalho D1 para “Nomes dos acompanhantes”. Registros antigos com números não são convertidos.

## 1. Veja o site no computador

Extraia o ZIP e abra site/index.html no navegador. A página funciona sem instalação. Enquanto api estiver vazia, a prévia simula reservas até recarregar e descarta respostas. Mapa, rotas e lojas precisam de internet. Não publique exemplos como convite definitivo.

## 2. Personalize o convite

Abra site/config.js no VS Code ou Bloco de Notas. Salve em UTF-8 e mantenha aspas e vírgulas. Confira o resultado recarregando a página.

- noivos, cidade, local, endereco e traje aparecem no convite. Use o endereço completo com número, cidade e estado.
- data usa ano-mês-dia, T, hora:minuto:segundo e diferença para UTC. O exemplo indica 11 de julho de 2027 às 16h no horário de Brasília. A contagem usa esse instante.
- No Google Maps, marque a entrada correta, clique com o botão direito e copie latitude e longitude, separadas por vírgula, para coordenadas. Isso define o destino dos dois botões. Se deixar vazio, eles pesquisam o endereço.
- No Maps pelo computador, abra o local, escolha Compartilhar → Incorporar um mapa → Copiar HTML. Cole apenas o trecho entre as aspas de src em mapa. Sem isso a página tenta incorporar a pesquisa por coordenadas ou endereço. Verifique se a entrada do salão coincide nos dois aplicativos.
- No app do banco, cadastre ou localize uma chave Pix aleatória. Em pix, cole a chave, sem espaços. Em titular, coloque o nome que o banco mostra. Sem ambos o botão informa que o Pix está indisponível. A chave será pública. Evite CPF, e-mail ou telefone. Não coloque senha, credenciais ou dados de convidados no site.
- Em presentes, troque nome, descricao e valor (exemplo numérico 149.90). Em loja, cole o link HTTPS direto do produto. Em foto, use o nome de uma imagem própria ou autorizada, como pratos.jpg, e coloque esse arquivo em site. Sem foto aparecem imagens ilustrativas. Para adicionar itens, duplique um objeto entre chaves, separado por vírgula. Use id único com letras minúsculas, sem acentos, e mantenha a lista ITENS em Codigo.gs idêntica aos IDs cadastrados. Não reutilize IDs reservados.
- O Pix é independente dos itens. Não bloqueia um produto e não verifica pagamento. A compra física e o frete são tratados pela loja. Combine a entrega diretamente com os convidados.

## 3. Ative o Google Sheets e o Apps Script

1. Na conta pessoal que administrará o casamento, abra https://sheets.new e nomeie a planilha. Mantenha o compartilhamento restrito.
2. Em Extensões → Apps Script, substitua o conteúdo inicial pelo texto de Codigo.gs. Abra esse arquivo com um editor de texto. Confira ITENS e salve.
3. Selecione preparar na lista de funções e clique em Executar. Confira a conta e as permissões solicitadas antes de autorizar. Volte à planilha e confirme a existência de RSVP e Reservas. Não altere os cabeçalhos nem a ordem das colunas.
4. Clique em Implantar → Nova implantação → engrenagem → Aplicativo da Web. Execute como você e permita acesso a Qualquer pessoa, inclusive sem login. Se uma conta corporativa impedir acesso anônimo, utilize uma conta pessoal que permita essa opção.
5. Copie a URL do aplicativo terminada em /exec. Teste em janela anônima. Com a planilha vazia deve aparecer {"ok":true,"ids":[]}. Se pedir login, revise a implantação. Não use a URL de edição nem /dev.
6. Cole a URL em api no config.js. Isso ativa gravações reais. Para atualizar o script depois, use Implantar → Gerenciar implantações → Editar → Nova versão → Implantar e confira o endereço.
7. O endpoint público aceita envios anônimos. Ele retorna apenas IDs reservados na consulta, mas pode receber spam ou reservas indevidas. Revise os registros. O bloqueio do script evita reservas simultâneas do mesmo ID. Para liberar um presente, exclua a linha correspondente em Reservas e recarregue o site. Respostas repetidas ficam em linhas separadas. Confira homônimos e use a última resposta confirmada de cada grupo.

## 4. Publique no GitHub Pages

1. Em https://github.com/new crie um repositório público chamado casamento. O código e o histórico serão públicos. A indicação noindex não restringe acesso.
2. Use Uploading an existing file ou Add file → Upload files. Envie somente o conteúdo da pasta site, incluindo as imagens. index.html deve aparecer na raiz. Não envie o ZIP, a planilha ou o script. Confirme em Commit changes.
3. Em Settings → Pages → Build and deployment, selecione Deploy from a branch, main e /(root). Clique em Save.
4. Quando a publicação terminar, use Visit site. O endereço esperado é https://SEU-USUARIO.github.io/casamento/ . Para atualizar, edite config.js no repositório e confirme o commit ou envie os arquivos alterados.
5. Se aparecer 404, confira o nome do repositório, a branch selecionada, o nome index.html em minúsculas e o andamento em Actions.

## 5. Antes de enviar o convite

- Em uma aba anônima no celular, verifique nomes, horário, traje, imagens, mapa e as duas rotas. Abra todos os produtos e confirme preço e modelo. O valor exibido é uma sugestão fixa.
- Envie um teste com dois nomes de acompanhantes e outro com ausência. Confira as duas linhas e as observações na planilha.
- Abra dois navegadores e tente reservar o mesmo item. Deve haver apenas uma linha para o ID. Recarregue para ver o estado atualizado. Apague as linhas de teste, preservando cabeçalhos.
- Copie a chave, cole no aplicativo do banco, confirme o titular e cancele antes de transferir. Confirme as condições de recebimento com o banco. O site não cobra comissão nem oferece parcelamento.
- Se falhar um envio, confira a planilha antes de repetir. Veja Execuções no Apps Script e teste a URL /exec sem login. Não ignore erros de leitura da resposta. Confira se a implantação está atualizada e as cotas disponíveis.
- Depois do evento, arquive a implantação no Apps Script, retire a publicação em Pages e elimine dados pessoais quando não forem mais necessários. Se desejar retirar a chave de circulação, faça isso também no banco.

Documentação
- https://docs.github.com/pt/pages
- https://developers.google.com/apps-script/guides/web?hl=pt-br
- https://developers.google.com/apps-script/guides/services/quotas
