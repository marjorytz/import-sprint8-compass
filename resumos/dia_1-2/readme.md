## Dias 1 e 2

### Resumos dos vídeos vistos do Sharepoint

#### Vídeo - Docker em 22 minutos - teoria e prática (Rápido!)

**O que é Docker?** <br>
É um software que fornece containers virtuais que empacota a sua aplicação e suas dependências para dentro de um container. A partir desse momento, o container se torna portável para você utilizar em qualquer lugar.

#### Vídeo - Construindo uma pipeline de testes de carga com o k6 na plataforma Azure DevOps

#### Site - Docker: Do Zero a Marinheiro
A ideia dos containers no mundo da tecnologia parte da mesma ideia e utilidade dos containers de carga no mundo real: **Padronizar, isolar e transportar.**

**Containers vs Virtual Machines**<br>
Containers são utilizados para encapsular e isolar aplicações bem como todas as dependências que sejam necessárias para essa aplicação funcionar. Máquina Virtual (VM) e containers possuem similaridades mas não são a mesma coisa.

Uma VM é o que chamamos de full blown guest, ou seja, ela consome todos os recursos disponíveis para ela consumir. Os containers por outro lado consomem apenas a quantidade necessária de recursos, sendo dessa forma muito mais leves.

**Por quê usar containers?**<br>
Portabilidade, padronização e leveza. 

**Imagens**<br>
Outro conceito importante ao tratar de containers são as imagens. Sendo o container um processo isolado, a imagem é o que dá a esse processo seu sistema de arquivos.

#### Site - O que é CI/CD? Onde eu uso isso?
**Integração contínua**<br>
A Integração Contínua, ou apenas o CI (Continuous Integration) como é conhecida, *“é uma prática de desenvolvimento de software na qual você compila e testa software toda vez que um desenvolvedor envia código para a aplicação, e isso acontece várias vezes ao dia”*.

**Entrega contínua**<br>
A Entrega Contínua, ou apenas CD (Continuos Delivery), como é conhecido, *“é uma abordagem de engenharia de software na qual a integração contínua, testes automatizados e recursos de implantação automatizada permitem que o software seja desenvolvido e implementado de forma rápida, confiável e repetitiva com intervenção humana mínima. Ainda assim, a implantação na produção é definida estrategicamente e acionada manualmente”*.

**Deploy Contínuo**<br>
Deploy contínuo, também conhecido como CD (Continuous Deployment), *“é uma prática de desenvolvimento de software na qual cada alteração de código passa por todo o pipeline e é colocada em produção automaticamente, resultando em muitas implantações de produção todos os dias. Faz tudo o que a Entrega Contínua faz, mas o processo é totalmente automatizado, não há intervenção humana”*.

**Conclusão**
CI significa integração contínua e CD pode ser entrega contínua ou deploy contínuo. A entrega contínua ainda precisa de uma interação humana mínima e o deploy contínuo é totalmente automatizado.