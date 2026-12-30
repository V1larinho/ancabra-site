# Site da ANCABRA: como pôr a funcionar

Segue os passos **por ordem**. Não saltes nenhum. (Os passos são para Windows.)

## Passo 1: instalar o Node.js (só se faz uma vez)

O Node.js é o programa que sabe "montar" o site.

1. Abre o site <https://nodejs.org>
2. Carrega no botão para descarregar a versão **LTS**.
3. Abre o ficheiro que descarregaste.
4. Carrega sempre em **Next** (Seguinte) até acabar, e no fim em **Finish**. Se o computador pedir autorização, chama um adulto.

## Passo 2: descarregar o site

1. Abre <https://github.com/V1larinho/ancabra-site>
   (O site é privado: tens de entrar numa conta do GitHub que tenha autorização. Se aparecer "404", pede ao dono para te convidar.)
2. Carrega no botão verde **Code**.
3. Carrega em **Download ZIP**.
4. Vai à pasta **Transferências**, carrega no ficheiro com o botão direito do rato e escolhe **Extrair tudo**. Depois carrega em **Extrair**.

## Passo 3: abrir a "janela preta" na pasta certa

1. Abre a pasta que extraíste, até veres lá dentro um ficheiro chamado **package** (ou `package.json`). É esta a pasta certa.
2. Carrega uma vez na barra de cima, onde aparece o nome da pasta.
3. Apaga o que lá está, escreve `powershell` e carrega na tecla **Enter**.

Abre-se uma janela escura. É aí que vais escrever.

## Passo 4: buscar as peças (só se faz uma vez)

Escreve isto e carrega em **Enter**:

```powershell
npm install
```

Precisas de internet. Espera até o texto parar de aparecer e voltares a poder escrever.

## Passo 5: ligar o site

Escreve isto e carrega em **Enter**:

```powershell
npm run dev
```

Vai aparecer um endereço parecido com `http://localhost:5173`.

Abre o Chrome ou o Edge, escreve esse endereço lá em cima e carrega em **Enter**. O site está ali. 🐐

**Não feches a janela escura** enquanto estiveres a ver o site. Para desligar, carrega na janela e prime **Ctrl** e **C** ao mesmo tempo.

Da próxima vez só precisas dos passos 3 e 5.

## Passo 6: compilar o site (para o pôr na internet)

"Compilar" é juntar tudo numa pasta pronta a publicar. Na janela escura (se o site estiver ligado, desliga-o primeiro com **Ctrl** + **C**):

```powershell
npm run build
```

Quando aparecer `built in`, correu bem. Há agora uma pasta nova chamada **dist**: é o site pronto. Um aviso sobre `chunks are larger` não é um erro, podes ignorar.

## Se alguma coisa correr mal

| O que aparece | O que fazer |
|---|---|
| `npm` não é reconhecido | Fecha a janela escura e abre outra (passo 3). Se continuar, repete o passo 1. |
| Erro com `package.json` ou `ENOENT` | Estás na pasta errada. Volta ao passo 3 e procura o ficheiro `package`. |
| `running scripts is disabled` (execução de scripts desativada) | Escreve `npm.cmd` em vez de `npm`. Por exemplo: `npm.cmd install` |
| O endereço não abre | Confirma que a janela escura continua aberta e usa o endereço que ela mostra. |

Se nada resultar, tira uma fotografia à janela escura e pede ajuda a um adulto.
