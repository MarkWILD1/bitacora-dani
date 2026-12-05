/**
 * Bitácora Dani — feed cronológico.
 * REGLA: las entradas nuevas van AL PRINCIPIO del array (más reciente arriba).
 * t = fecha/hora ISO con zona -03:00 (Uruguay).
 * Textos: string (es) o { es, pt }.
 * Fuente histórica: TODO.md de danis-hotdog-system (fechas de aplicación del bloque).
 */
window.BITACORA_CHANGELOG = [
  {
    at: "2026-12-05T00:30:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Combos por etapas estilo Dalca (admin + PDV)",
      pt: "Combos por etapas estilo Dalca (admin + PDV)",
    },
    status: "done",
    details: {
      es: [
        "SuperAdmin: tipo COMBO POR ETAPAS o VENTA CONJUNTA; cada etapa con nombre, máximo de elecciones, ítems permitidos y valor de venta",
        "El total del combo por etapas es la suma de los valores mínimos de cada etapa (como en Dalca)",
        "En el PDV el combo se arma etapa por etapa; el precio de cada línea es el valor de venta de la etapa; luego sigue el flujo del hot dog",
        "Los combos legacy (sin etapas / venta conjunta) siguen funcionando igual",
      ],
      pt: [
        "SuperAdmin: tipo COMBO POR ETAPAS ou VENDA CONJUNTA; cada etapa com nome, máximo de escolhas, itens permitidos e valor de venda",
        "O total do combo por etapas é a soma dos valores mínimos de cada etapa (como no Dalca)",
        "No PDV o combo se monta etapa por etapa; o preço de cada linha é o valor de venda da etapa; depois segue o fluxo do hot dog",
        "Os combos legacy (sem etapas / venda conjunta) continuam funcionando igual",
      ],
    },
  },
  {
    at: "2026-12-05T00:10:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Ficha técnica estilo Dalca con cuatro pestañas",
      pt: "Ficha técnica estilo Dalca com quatro abas",
    },
    status: "done",
    details: {
      es: [
        "En SuperAdmin la ficha del producto tiene pestañas: ficha, variaciones, modo de preparo e información nutricional",
        "La grilla muestra cantidad teórica, pérdida, total, si se puede retirar y auto; el costo de la ficha suma solo la base",
        "Las variaciones (cobertura, turbine, etc.) se arman por grupo con máximo de elecciones y se conectan al POS",
        "En el PDV, los extras respetan el máximo de elecciones del grupo; publicado en main (bbb46c3)",
      ],
      pt: [
        "No SuperAdmin a ficha do produto tem abas: ficha, variações, modo de preparo e informações nutricionais",
        "A grade mostra quantidade teórica, perda, total, se pode retirar e auto; o custo da ficha soma só a base",
        "As variações (cobertura, turbine, etc.) se montam por grupo com máximo de escolhas e ligam ao POS",
        "No PDV, os extras respeitam o máximo de escolhas do grupo; publicado em main (bbb46c3)",
      ],
    },
  },
  {
    at: "2026-12-03T23:31:00-03:00",
    module: { es: "Caja", pt: "Caixa" },
    moduleHref: "propuestas/caja.html",
    title: {
      es: "Al cerrar la caja el operador puede volver a abrirla de inmediato",
      pt: "Ao fechar o caixa o operador pode reabri-lo de imediato",
    },
    status: "done",
    details: {
      es: [
        "La única traba para abrir una caja es que siga abierta; apenas se cierra, queda libre para abrir de nuevo en el momento",
        "El cierre libera al operador en el servidor, dentro del mismo cierre: ya no depende de que la pantalla complete la salida",
        "Antes, si la salida no llegaba a completarse, el operador quedaba bloqueado y no podía volver a ingresar",
      ],
      pt: [
        "A única trava para abrir um caixa é ele continuar aberto; assim que fecha, fica livre para abrir de novo na hora",
        "O fechamento libera o operador no servidor, dentro do próprio fechamento: não depende mais de a tela concluir a saída",
        "Antes, se a saída não chegava a se concluir, o operador ficava bloqueado e não conseguia entrar de novo",
      ],
    },
  },
  {
    at: "2026-11-25T17:30:00-03:00",
    module: { es: "KDS", pt: "KDS" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "La cocina recorre el pedido, marca la bebida de la fila y saca el helado pronto",
      pt: "A cozinha percorre o pedido, marca a bebida da fila e tira o sorvete pronto",
    },
    status: "done",
    details: {
      es: [
        "En la cocina, cada pedido se puede recorrer entero: los ítems hacen scroll y el botón de pronto queda a la vista",
        "Al tocar un pedido de la fila de abajo aparecen sus ítems y se puede marcar la bebida que el cliente ya retiró",
        "Cuando helados marca pronto, esos helados, milks y açaís salen de la cocina principal. Si el pedido era solo de esa estación, el pedido entero pasa a pronto. Deshacer lo devuelve",
        "Entra al publicar la pantalla de cocina y el servidor",
      ],
      pt: [
        "Na cozinha, cada pedido pode ser percorrido inteiro: os itens rolam e o botão de pronto fica à vista",
        "Ao tocar um pedido da fila de baixo aparecem os itens e dá para marcar a bebida que o cliente já retirou",
        "Quando sorvetes marca pronto, esses sorvetes, milks e açaís saem da cozinha principal. Se o pedido era só dessa estação, o pedido inteiro fica pronto. Desfazer devolve",
        "Entra ao publicar a tela da cozinha e o servidor",
      ],
    },
  },
  {
    at: "2026-11-25T12:52:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "El ticket muestra la bandera de la tarjeta",
      pt: "O cupom mostra a bandeira do cartão",
    },
    status: "done",
    details: {
      es: [
        "Si el pago es con tarjeta, el comprobante imprime el nombre de la bandera (Visa Crédito, Master Crédito, Maestro) en lugar de solo Tarjeta",
        "En un pago dividido, cada parte con tarjeta también muestra esa bandera",
        "Sale en la impresora de la tienda cuando se actualiza el puente de impresión de esa computadora",
      ],
      pt: [
        "Se o pagamento é no cartão, o comprovante imprime o nome da bandeira (Visa Crédito, Master Crédito, Maestro) em vez de só Cartão",
        "Num pagamento dividido, cada parte no cartão também mostra essa bandeira",
        "Sai na impressora da loja quando se atualiza a ponte de impressão desse computador",
      ],
    },
  },
  {
    at: "2026-11-25T12:50:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "El tótem deja ver el tamaño de la imagen y del título al moverlos",
      pt: "O totem mostra o tamanho da imagem e do título ao mexer",
    },
    status: "done",
    details: {
      es: [
        "En la configuración del tótem, junto a la vista previa, hay un control para agrandar la imagen del centro y otro para el título",
        "El cambio se ve en la vista previa mientras se mueve. Para el tótem de la sucursal hay que publicar",
        "Solo el título de la primera pantalla usa Pearl Jean Regular. El resto del tótem no cambia",
      ],
      pt: [
        "Na configuração do totem, ao lado da prévia, há um controle para aumentar a imagem do centro e outro para o título",
        "A mudança aparece na prévia enquanto se mexe. No totem da loja é preciso publicar",
        "Só o título da primeira tela usa Pearl Jean Regular. O resto do totem não muda",
      ],
    },
  },
  {
    at: "2026-11-25T12:48:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Las clases duplicadas del PDV quedan en un solo botón",
      pt: "As classes duplicadas do PDV ficam em um só botão",
    },
    status: "done",
    details: {
      es: [
        "Si una clase estaba cargada más de una vez, o le faltaban productos de su categoría, el PDV mostraba dos botones con el mismo nombre",
        "Borrar o guardar desde el superadmin ahora deja una sola ficha y no crea otra copia",
        "El modal de edición de la clase tiene botón Eliminar",
      ],
      pt: [
        "Se uma classe estava carregada mais de uma vez, ou faltavam produtos da categoria, o PDV mostrava dois botões com o mesmo nome",
        "Apagar ou salvar no superadmin agora deixa uma só ficha e não cria outra cópia",
        "O modal de edição da classe tem botão Excluir",
      ],
    },
  },
  {
    at: "2026-11-25T12:42:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "El combo se quita y se suma entero",
      pt: "O combo se tira e se soma inteiro",
    },
    status: "done",
    details: {
      es: [
        "En el tótem y en el PDV, los productos de un combo se mueven juntos",
        "Bajar la cantidad o quitar el combo saca todos sus productos. No se puede dejar uno solo",
        "El contador sigue sumando cada producto: un combo de dos cuenta como dos",
      ],
      pt: [
        "No totem e no PDV, os produtos de um combo se movem juntos",
        "Baixar a quantidade ou tirar o combo tira todos os produtos. Não dá para deixar um só",
        "O contador continua somando cada produto: um combo de dois conta como dois",
      ],
    },
  },
  {
    at: "2026-11-25T12:15:00-03:00",
    module: { es: "KDS", pt: "KDS" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "Pedidos prontos deja de sumar los de ayer",
      pt: "Pedidos prontos deixa de somar os de ontem",
    },
    status: "done",
    details: {
      es: [
        "En cocina, PEDIDOS PRONTOS muestra y cuenta solo los pedidos creados hoy en esa tienda",
        "El día cambia a la medianoche de Uruguay. Los de ayer siguen en el historial y salen de esa columna",
        "El número Pedidos del encabezado no cambia: ya era el conteo del día",
      ],
      pt: [
        "Na cozinha, PEDIDOS PRONTOS mostra e conta só os pedidos criados hoje nessa loja",
        "O dia muda à meia-noite do Uruguai. Os de ontem continuam no histórico e saem dessa coluna",
        "O número Pedidos do cabeçalho não muda: já era a contagem do dia",
      ],
    },
  },
  {
    at: "2026-11-24T22:45:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "El editor del tótem se ordena arrastrando",
      pt: "O editor do totem se ordena arrastando",
    },
    status: "done",
    details: {
      es: [
        "En SuperAdmin, pestaña Tótem, las campañas, las categorías, las secciones y las tarjetas se reordenan arrastrando el título de la fila, desde los seis puntos",
        "Siguen los botones Subir y Bajar",
        "El orden nuevo queda en el borrador. Para verlo en el tótem de la sucursal hay que publicar",
      ],
      pt: [
        "No SuperAdmin, aba Totem, as campanhas, as categorias, as seções e os cartões se reordenam arrastando o título da linha, a partir dos seis pontos",
        "Os botões Subir e Descer continuam",
        "A ordem nova fica no rascunho. Para vê-la no totem da filial é preciso publicar",
      ],
    },
  },
  {
    at: "2026-11-24T22:21:00-03:00",
    module: { es: "Pruebas", pt: "Testes" },
    moduleHref: "index.html",
    title: {
      es: "Empezaron las pruebas de lo entregado el 24-11",
      pt: "Começaram os testes do que foi entregue em 24-11",
    },
    status: "progress",
    details: {
      es: [
        "Las pruebas automáticas cubren delivery, PDV, cocina, tótem e impresora",
        "Revisan la baja del delivery, las regiones con su precio, los combos con adicionales, los prontos del día, el cobro del tótem y la nota de cancelación",
        "Sigue pendiente la prueba en la tienda y la conexión con PagBank",
      ],
      pt: [
        "Os testes automáticos cobrem delivery, PDV, cozinha, totem e impressora",
        "Conferem a baixa do delivery, as regiões com o preço, os combos com adicionais, os prontos do dia, a cobrança do totem e a nota de cancelamento",
        "Falta o teste na loja e a conexão com o PagBank",
      ],
    },
  },
  {
    at: "2026-11-24T22:20:00-03:00",
    module: { es: "Impresora", pt: "Impressora" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Cancelar un pedido enviado imprime la nota",
      pt: "Cancelar um pedido enviado imprime a nota",
    },
    status: "done",
    details: {
      es: [
        "Al anular un pedido que ya salió a cocina, la impresora de la tienda imprime la nota de cancelación",
        "Si el puente no está conectado, el PDV avisa en lugar de fallar en silencio",
        "En la pantalla de tienda del tótem hay un enlace para instalar la impresora",
      ],
      pt: [
        "Ao anular um pedido que já foi para a cozinha, a impressora da loja imprime a nota de cancelamento",
        "Se a ponte não está conectada, o PDV avisa em vez de falhar em silêncio",
        "Na tela de loja do totem há um link para instalar a impressora",
      ],
    },
  },
  {
    at: "2026-11-24T22:19:00-03:00",
    module: { es: "Tótem", pt: "Totem" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "El tótem cobra con tarjeta o PIX y la comanda sale después",
      pt: "O totem cobra com cartão ou PIX e a comanda sai depois",
    },
    status: "done",
    details: {
      es: [
        "No ofrece dinero. Cocina y comanda esperan a que PagBank confirme el pago",
        "Cancelar antes de pagar pide confirmación en pantalla y anula el pedido si todavía no se cobró",
        "Después del pago, el estorno queda en el cajero",
        "La imagen inicial tiene control de tamaño y los títulos usan la fuente de la marca",
      ],
      pt: [
        "Não oferece dinheiro. Cozinha e comanda esperam o PagBank confirmar o pagamento",
        "Cancelar antes de pagar pede confirmação na tela e anula o pedido se ainda não foi cobrado",
        "Depois do pagamento, o estorno fica no caixa",
        "A imagem inicial tem controle de tamanho e os títulos usam a fonte da marca",
      ],
    },
  },
  {
    at: "2026-11-24T22:18:00-03:00",
    module: { es: "KDS", pt: "KDS" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "Pedidos prontos solo del día, en la pantalla que haya",
      pt: "Pedidos prontos só do dia, na tela que houver",
    },
    status: "done",
    details: {
      es: [
        "La columna de prontos cuenta solo los pedidos listos creados en el día local",
        "Al completar o cancelar, salen de esa lista",
        "La barra y la columna de prontos se acomodan al ancho y al alto de la pantalla",
      ],
      pt: [
        "A coluna de prontos conta só os pedidos prontos criados no dia local",
        "Ao concluir ou cancelar, saem dessa lista",
        "A barra e a coluna de prontos se ajustam à largura e à altura da tela",
      ],
    },
  },
  {
    at: "2026-11-24T22:17:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Cada combo queda separado y el adicional se cobra",
      pt: "Cada combo fica separado e o adicional é cobrado",
    },
    status: "done",
    details: {
      es: [
        "Dos combos no juntan los hot dogs en una sola línea. Quitar uno no borra el otro",
        "El adicional del dog o del gelado se suma al precio del combo",
        "Un gelado suelto también suma sus adicionais al precio",
      ],
      pt: [
        "Dois combos não juntam os hot dogs numa linha só. Tirar um não apaga o outro",
        "O adicional do dog ou do gelado soma no preço do combo",
        "Um gelado avulso também soma os adicionais no preço",
      ],
    },
  },
  {
    at: "2026-11-24T22:16:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "La baja de delivery y las 100 regiones de entrega",
      pt: "A baixa do delivery e as 100 regiões de entrega",
    },
    status: "done",
    details: {
      es: [
        "Un delivery solo figura liquidado cuando el cajero registra la baja. Un pago cargado al crear no bloquea el botón",
        "Al liquidarlo sale del tablero, también si seguía en listo",
        "Rivera y Santana do Livramento se eligen a un toque. Cada región de la planilla tiene su propia tasa",
        "El pedido del día se carga en el delivery del PDV",
      ],
      pt: [
        "Um delivery só fica liquidado quando o caixa registra a baixa. Um pagamento carregado ao criar não bloqueia o botão",
        "Ao liquidar, sai do quadro, também se ainda estava pronto",
        "Rivera e Santana do Livramento se escolhem num toque. Cada região da planilha tem a própria taxa",
        "O pedido do dia se lança no delivery do PDV",
      ],
    },
  },
  {
    at: "2026-11-24T12:23:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "El carrito y la cocina muestran la cobertura que se eligió",
      pt: "O carrinho e a cozinha mostram a cobertura que foi escolhida",
    },
    status: "done",
    details: {
      es: [
        "En el Vira-Lata, batata, queso y sem cobertura son una elección. El ticket muestra la que quedó marcada",
        "Ya no aparece Sem batata al lado de batata, ni Sem queso cuando el queso no venía en el dog",
        "Si se elige sem cobertura, sale una sola línea. Si el queso venía y se sacó, sigue diciendo Sem queso",
        "La cocina usa el mismo texto. El nombre Vira-Lata no se parte en el guion",
      ],
      pt: [
        "No Vira-Lata, batata, queijo e sem cobertura são uma escolha. O ticket mostra a que ficou marcada",
        "Não aparece mais Sem batata ao lado de batata, nem Sem queijo quando o queijo não vinha no dog",
        "Se escolhem sem cobertura, sai uma linha só. Se o queijo vinha e foi tirado, continua Sem queijo",
        "A cozinha usa o mesmo texto. O nome Vira-Lata não se parte no hífen",
      ],
    },
  },
  {
    at: "2026-11-23T22:56:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Las pantallas del local se manejan desde SuperAdmin",
      pt: "As telas da loja se controlam no SuperAdmin",
    },
    status: "done",
    details: {
      es: [
        "En SuperAdmin aparece Pantallas: listas, videos y el estado de cada salida",
        "La reproducción sigue en la computadora del local. Cerrar la página no la detiene",
        "Desde la nube se ve el estado. La carga del video corre en el local",
      ],
      pt: [
        "No SuperAdmin aparece Telas: listas, vídeos e o estado de cada saída",
        "A reprodução continua no computador da loja. Fechar a página não a interrompe",
        "Na nuvem se vê o estado. O envio do vídeo roda na loja",
      ],
    },
  },
  {
    at: "2026-11-23T22:55:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "El robot de WhatsApp ya está en el menú",
      pt: "O robô de WhatsApp já está no menu",
    },
    status: "done",
    details: {
      es: [
        "En Delivery aparece Robot WhatsApp: QR, mensajes, atendente y feedback",
        "Avisa recibido, en preparación, pronto, en camino, entregado y cancelado cuando el cliente escribió en las últimas 24 horas",
        "Hasta cargar Evolution API en el servidor, la pantalla avisa que todavía no está configurada",
      ],
      pt: [
        "Em Delivery aparece Robô WhatsApp: QR, mensagens, atendente e feedback",
        "Avisa recebido, em preparo, pronto, a caminho, entregue e cancelado quando o cliente escreveu nas últimas 24 horas",
        "Até carregar a Evolution API no servidor, a tela avisa que ainda não está configurada",
      ],
    },
  },
  {
    at: "2026-11-23T22:54:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Cada cabina puede mostrar, ordenar y encuadrar el catálogo por su cuenta",
      pt: "Cada canal pode mostrar, ordenar e enquadrar o catálogo por conta própria",
    },
    status: "done",
    details: {
      es: [
        "En la configuración del tótem, Catálogo por cabina prende o apaga un producto en PDV, tótem o delivery",
        "El orden de las clases se mueve aparte en cada cabina",
        "La foto se encuadra y se puede cambiar para POS, POS compacto, tótem y delivery",
      ],
      pt: [
        "Na configuração do totem, Catálogo por cabina liga ou desliga um produto no PDV, totem ou delivery",
        "A ordem das classes se move separado em cada canal",
        "A foto se enquadra e pode mudar para POS, POS compacto, totem e delivery",
      ],
    },
  },
  {
    at: "2026-11-23T22:53:00-03:00",
    module: { es: "KDS", pt: "KDS" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "El login tiene un acceso directo al KDS de helados",
      pt: "A entrada tem um acesso direto ao KDS de sorvetes",
    },
    status: "done",
    details: {
      es: [
        "Al lado de KDS aparece KDS Helados",
        "Entra con el mismo usuario de cocina y abre la pantalla de helados",
      ],
      pt: [
        "Ao lado de KDS aparece KDS Sorvetes",
        "Entra com o mesmo usuário da cozinha e abre a tela de sorvetes",
      ],
    },
  },
  {
    at: "2026-11-23T22:52:00-03:00",
    module: { es: "KDS", pt: "KDS" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "Una comanda corta ya no se estira para llenar la pantalla",
      pt: "Uma comanda curta não se estica mais para encher a tela",
    },
    status: "done",
    details: {
      es: [
        "En la vista de bandas, la comanda arranca del alto de sus ítems",
        "Si no entran todas, se achican y el interior se desplaza",
      ],
      pt: [
        "Na vista de bandas, a comanda começa da altura dos itens",
        "Se não cabem todas, elas encolhem e o interior rola",
      ],
    },
  },
  {
    at: "2026-11-23T20:24:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "El delivery a domicilio se cobra cuando vuelve el motoboy",
      pt: "O delivery em casa se cobra quando o motoboy volta",
    },
    status: "done",
    details: {
      es: [
        "Si al crearlo eligen efectivo, tarjeta, PIX o voucher, el pedido guarda esa forma y no queda liquidado",
        "La baja abre con esa forma ya elegida, para confirmar el cobro al regreso",
        "Un pedido ya pago, o la retirada en mostrador, se sigue cobrando al crearlo",
      ],
      pt: [
        "Se na criação escolhem dinheiro, cartão, PIX ou voucher, o pedido guarda essa forma e não fica liquidado",
        "A baixa abre com essa forma já escolhida, para confirmar a cobrança na volta",
        "Um pedido já pago, ou a retirada no balcão, continua cobrando na criação",
      ],
    },
  },
  {
    at: "2026-11-23T20:23:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "El faltante de la tarjeta se ve antes de la bandera, y cada caja entra en una sola computadora",
      pt: "O que falta do cartão aparece antes da bandeira, e cada caixa entra em um só computador",
    },
    status: "done",
    details: {
      es: [
        "En la comanda dividida, al elegir tarjeta primero se pide el valor que falta y después el tipo y la bandera",
        "Ese valor queda a la vista mientras se elige la bandera",
        "Cada usuario, menos el admin, puede estar en una sola computadora. Si entra en otra, la anterior se cierra",
      ],
      pt: [
        "Na comanda dividida, ao escolher cartão primeiro se pede o valor que falta e depois o tipo e a bandeira",
        "Esse valor fica à vista enquanto se escolhe a bandeira",
        "Cada usuário, menos o admin, pode estar em um só computador. Se entra em outro, o anterior se fecha",
      ],
    },
  },
  {
    at: "2026-11-23T20:22:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "La cocina ya no inicia preparación y confirma antes de marcar pronto",
      pt: "A cozinha não inicia mais a preparação e confirma antes de marcar pronto",
    },
    status: "done",
    details: {
      es: [
        "Salió el botón Iniciar preparación. El pedido pasa a pronto directo",
        "Antes de marcarlo pide confirmación. Cancelar lo deja en la pantalla",
        "Queijo ralado y batata palha salen como cobertura aunque la ficha los tenga como ingredientes. Sin queijo se lee aparte, y ya no dice sem cobertura si el dog las lleva",
      ],
      pt: [
        "Saiu o botão Iniciar preparação. O pedido vai para pronto direto",
        "Antes de marcar pede confirmação. Cancelar deixa o pedido na tela",
        "Queijo ralado e batata palha saem como cobertura mesmo quando a ficha os tem como ingredientes. Sem queijo se lê à parte, e já não diz sem cobertura se o dog as leva",
      ],
    },
  },
  {
    at: "2026-11-23T19:26:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "El KDS nuevo ya está en las tiendas",
      pt: "O KDS novo já está nas lojas",
    },
    status: "done",
    details: {
      es: [
        "Helados muestra milks, açaís y helados",
        "Cada ítem lista salchicha, ingredientes y cobertura, en ese orden",
        "La tarjeta muestra solo el temporizador naranja",
        "Publicado en danisdogsystem.com",
      ],
      pt: [
        "Sorvetes mostra milks, açaís e sorvetes",
        "Cada item lista salsicha, ingredientes e cobertura, nessa ordem",
        "O cartão mostra só o temporizador laranja",
        "Publicado em danisdogsystem.com",
      ],
    },
  },
  {
    at: "2026-11-23T19:16:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "La tarjeta del KDS muestra solo el temporizador",
      pt: "O cartão do KDS mostra só o temporizador",
    },
    status: "done",
    details: {
      es: [
        "Salió el tiempo en gris (los minutos desde que entró el pedido)",
        "Queda el temporizador naranja, en la tarjeta, en los listos y en la cola",
        "Guardado en el código local. Todavía no está publicado en las tiendas",
      ],
      pt: [
        "Saiu o tempo em cinza (os minutos desde que o pedido entrou)",
        "Fica o temporizador laranja, no cartão, nos prontos e na fila",
        "Guardado no código local. Ainda não está publicado nas lojas",
      ],
    },
  },
  {
    at: "2026-11-23T19:10:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "La comanda del KDS lista salchicha, ingredientes y cobertura en ese orden",
      pt: "O pedido do KDS lista salsicha, ingredientes e cobertura nessa ordem",
    },
    status: "done",
    details: {
      es: [
        "Cada ítem sale como 1 - PRODUCTO y, debajo, una línea por dato",
        "El orden es salchicha, después lo que se quitó de ingredientes, después la cobertura y al final el extra con +",
        "Milks, açaís y helados siguen mostrando solo el extra",
        "Guardado en el código local. Todavía no está publicado en las tiendas",
      ],
      pt: [
        "Cada item sai como 1 - PRODUTO e, embaixo, uma linha por dado",
        "A ordem é salsicha, depois o que saiu dos ingredientes, depois a cobertura e no fim o extra com +",
        "Milks, açaís e sorvetes continuam mostrando só o extra",
        "Guardado no código local. Ainda não está publicado nas lojas",
      ],
    },
  },
  {
    at: "2026-11-23T18:16:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "El KDS de helados muestra milks, açaís y helados",
      pt: "O KDS de sorvetes mostra milks, açaís e sorvetes",
    },
    status: "done",
    details: {
      es: [
        "En /kitchen-helados entran MILK DANI'S, DANI'S AÇAÍ, SORVETES y DANI'S SOFT",
        "Kids, hot dogs y bebidas siguen solo en la cocina principal",
        "Un pedido mixto muestra en esa pantalla nada más que esas líneas. El açaí imprime los extras igual que el milk y el helado",
        "Guardado en el código local. Todavía no está publicado en las tiendas",
      ],
      pt: [
        "Em /kitchen-helados entram MILK DANI'S, DANI'S AÇAÍ, SORVETES e DANI'S SOFT",
        "Kids, hot dogs e bebidas continuam só na cozinha principal",
        "Um pedido misto mostra nessa tela só essas linhas. O açaí imprime os extras igual ao milk e ao sorvete",
        "Guardado no código local. Ainda não está publicado nas lojas",
      ],
    },
  },
  {
    at: "2026-11-23T17:50:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "Las comandas cortas dejan de estirarse en la pantalla de cocina",
      pt: "Os pedidos curtos deixam de esticar na tela da cozinha",
    },
    status: "progress",
    details: {
      es: [
        "Con pocos ítems, cada pedido ocupaba media pantalla y dejaba un bloque vacío debajo de los nombres",
        "Ahora la banda mide el alto de sus ítems. El espacio libre queda abajo, no adentro de la comanda",
        "Está en el pull request. La cocina de la tienda cambia cuando entre a main",
      ],
      pt: [
        "Com poucos itens, cada pedido ocupava metade da tela e deixava um bloco vazio embaixo dos nomes",
        "Agora a faixa mede a altura dos itens. O espaço livre fica embaixo, não dentro do pedido",
        "Está no pull request. A cozinha da loja muda quando entrar na main",
      ],
    },
  },
  {
    at: "2026-11-22T01:22:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "Se quitó el cartel SELECCIONADO de la barra de la cocina",
      pt: "Saiu o aviso SELECIONADO da barra da cozinha",
    },
    status: "done",
    details: {
      es: [
        "La barra de arriba de Cocina y de Helados ya no muestra el botón verde SELECCIONADO",
        "Elegir un pedido sigue marcándolo en la pantalla y en la bump bar",
        "Guardado en el código local. Todavía no está publicado en las tiendas",
      ],
      pt: [
        "A barra de cima da Cozinha e de Sorvetes não mostra mais o botão verde SELECIONADO",
        "Escolher um pedido continua marcando ele na tela e na bump bar",
        "Guardado no código local. Ainda não está publicado nas lojas",
      ],
    },
  },
  {
    at: "2026-11-22T01:15:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "El login tiene un acceso directo al KDS de helados",
      pt: "O login tem um acesso direto ao KDS de sorvetes",
    },
    status: "done",
    details: {
      es: [
        "En la pantalla de ingreso, al lado de KDS, aparece KDS Helados",
        "Pide el mismo usuario y contraseña que la cocina y abre /kitchen-helados",
        "Guardado en el código local. Todavía no está publicado en las tiendas",
      ],
      pt: [
        "Na tela de entrada, ao lado de KDS, aparece KDS Sorvetes",
        "Pede o mesmo usuário e senha da cozinha e abre /kitchen-helados",
        "Guardado no código local. Ainda não está publicado nas lojas",
      ],
    },
  },
  {
    at: "2026-11-22T01:05:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "Pantalla de cocina solo para helados",
      pt: "Tela de cozinha só para sorvetes",
    },
    status: "done",
    details: {
      es: [
        "En /kitchen-helados la cocina ve únicamente sorvetes y Dani's Soft",
        "Un pedido con hot dog y helado muestra solo el helado en esa pantalla. La cocina principal sigue viendo el pedido completo",
        "Marcar listo ahí saca el ticket de esa pantalla y no avisa que el pedido entero está pronto",
        "Desde el encabezado se pasa de Cocina a Helados. Guardado en el código local. Todavía no está publicado en las tiendas",
      ],
      pt: [
        "Em /kitchen-helados a cozinha vê só sorvetes e Dani's Soft",
        "Um pedido com hot dog e sorvete mostra só o sorvete nessa tela. A cozinha principal continua vendo o pedido completo",
        "Marcar pronto aí tira o ticket dessa tela e não avisa que o pedido inteiro está pronto",
        "No cabeçalho se passa de Cozinha para Sorvetes. Guardado no código local. Ainda não está publicado nas lojas",
      ],
    },
  },
  {
    at: "2026-11-22T00:55:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "La barra del PDV abre y cierra el delivery",
      pt: "A barra do PDV abre e fecha o delivery",
    },
    status: "done",
    details: {
      es: [
        "Al lado del botón Delivery, el cajero ve Loja aberta o Loja fechada de la tienda en la que está",
        "El botón de adentro de la gestión de delivery muestra el mismo estado",
        "Guardado en el código local. Todavía no está publicado en las tiendas",
      ],
      pt: [
        "Ao lado do botão Delivery, o caixa vê Loja aberta ou Loja fechada da loja em que está",
        "O botão de dentro da gestão de delivery mostra o mesmo estado",
        "Guardado no código local. Ainda não está publicado nas lojas",
      ],
    },
  },
  {
    at: "2026-11-22T00:24:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "El delivery del día pasa al PDV: tienda, tasa, pago y programado",
      pt: "O delivery do dia passa ao PDV: loja, taxa, pagamento e programado",
    },
    status: "done",
    details: {
      es: [
        "En el PDV, el botón de delivery abre la operación completa: tablero, mapa, historial y programados. El admin se queda con cashback y el robot de WhatsApp",
        "Cada tienda se abre o se cierra desde el PDV. Con la tienda cerrada, el pedido público no entra; el cajero sí puede seguir cargando",
        "La tasa sale de la ciudad (Livramento o Rivera, u otra con la tasa de respaldo) y el retiro en mostrador sigue en cero",
        "Al cargar un delivery, el efectivo elige reales o pesos y la tarjeta abre la bandera",
        "Un pedido programado queda en Programados y recién entra a cocina, ticket y tablero 15 minutos antes",
        "Guardado en el código local. Todavía no está publicado en las tiendas",
      ],
      pt: [
        "No PDV, o botão de delivery abre a operação completa: quadro, mapa, histórico e programados. O admin fica com cashback e o robô de WhatsApp",
        "Cada loja abre ou fecha no PDV. Com a loja fechada, o pedido público não entra; o caixa pode continuar lançando",
        "A taxa sai da cidade (Livramento ou Rivera, ou outra com a taxa de respaldo) e a retirada no balcão continua em zero",
        "Ao lançar um delivery, o dinheiro escolhe reais ou pesos e o cartão abre a bandeira",
        "Um pedido programado fica em Programados e só entra na cozinha, no ticket e no quadro 15 minutos antes",
        "Guardado no código local. Ainda não está publicado nas lojas",
      ],
    },
  },
  {
    at: "2026-11-21T23:50:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Las clases dejan de repetirse y cada cabina tiene su orden y sus productos",
      pt: "As classes deixam de repetir e cada cabine tem sua ordem e seus produtos",
    },
    status: "progress",
    details: {
      es: [
        "En Clases, PDV, tótem y delivery aparece una sola ficha por grupo. Renombrar una clase guarda el nombre y no vuelve a crear la categoría vieja",
        "En Clases se elige PDV, Tótem o Delivery y se sube o baja el orden de esa cabina",
        "Cada producto se puede activar o apagar solo en PDV, solo en el tótem o solo en delivery",
        "Guardado para publicar. Todavía no está en las tiendas",
      ],
      pt: [
        "Em Classes, PDV, totem e delivery aparece uma ficha só por grupo. Renomear uma classe grava o nome e não recria a categoria antiga",
        "Em Classes se escolhe PDV, Totem ou Delivery e sobe ou desce a ordem dessa cabine",
        "Cada produto pode ser ativado ou desligado só no PDV, só no totem ou só no delivery",
        "Guardado para publicar. Ainda não está nas lojas",
      ],
    },
  },
  {
    at: "2026-11-21T23:15:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Kids, milks y helados pueden llevar adicionales",
      pt: "Kids, milks e sorvetes podem levar adicionais",
    },
    status: "progress",
    details: {
      es: [
        "En la ficha técnica de salchicha kids, milks y helados aparece el paso Extras para cargar el adicional y su precio",
        "En el PDV y en el pedido online, si el producto tiene adicionales, se pregunta solo eso. No aparece el tipo de salchicha",
        "La salchicha kids ya tiene ketchup, mayonesa, papa paja y queso rallado. Milks y helados quedan listos para cargarlos en SuperAdmin",
        "Cocina muestra la línea EXTRA. Guardado para publicar. Todavía no está en las tiendas",
      ],
      pt: [
        "Na ficha técnica de salsicha kids, milks e sorvetes aparece o passo Extras para carregar o adicional e o preço",
        "No PDV e no pedido online, se o produto tem adicionais, pergunta só isso. Não aparece o tipo de salsicha",
        "A salsicha kids já tem ketchup, maionese, batata palha e queijo ralado. Milks e sorvetes ficam prontos para carregar no SuperAdmin",
        "A cozinha mostra a linha EXTRA. Guardado para publicar. Ainda não está nas lojas",
      ],
    },
  },
  {
    at: "2026-11-20T13:32:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "La card del tótem vuelve a un tamaño normal",
      pt: "O card do totem volta a um tamanho normal",
    },
    status: "progress",
    details: {
      es: [
        "La foto del tótem había crecido hasta ocupar toda la columna. Quedó otra vez en una altura fija, con el nombre y el precio debajo",
        "Si el producto no tiene foto cargada, el recuadro muestra Imagem centrado",
        "Guardado para publicar. Todavía no está en el tótem de las tiendas",
      ],
      pt: [
        "A foto do totem tinha crescido até ocupar a coluna inteira. Voltou a uma altura fixa, com o nome e o preço embaixo",
        "Se o produto não tem foto carregada, o quadro mostra Imagem no centro",
        "Guardado para publicar. Ainda não está no totem das lojas",
      ],
    },
  },
  {
    at: "2026-11-20T11:45:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "La foto del producto coincide con la previsualización",
      pt: "A foto do produto coincide com a pré-visualização",
    },
    status: "progress",
    details: {
      es: [
        "POS, POS compacto, tótem y delivery mostraban la foto en un recuadro distinto al de la previsualización, y el zoom no caía en el mismo lugar",
        "Cada vista usa ahora la misma proporción que su previsualización. En el tótem el nombre y el precio siguen debajo de la foto",
        "Guardado para publicar. Todavía no está en las tiendas",
      ],
      pt: [
        "PDV, PDV compacto, totem e delivery mostravam a foto num quadro diferente do da pré-visualização, e o zoom não caía no mesmo lugar",
        "Cada vista usa agora a mesma proporção da sua pré-visualização. No totem o nome e o preço continuam abaixo da foto",
        "Guardado para publicar. Ainda não está nas lojas",
      ],
    },
  },
  {
    at: "2026-11-20T11:12:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "En el tótem la foto ya no tapa el nombre ni el precio",
      pt: "No totem a foto já não cobre o nome nem o preço",
    },
    status: "progress",
    details: {
      es: [
        "En jugos Del Valle, milks y algunas rosquillas la foto ampliada salía del cuadro y cubría el nombre y el valor",
        "La foto queda recortada dentro de la card. El nombre y el precio se leen enteros",
        "Guardado para publicar. Todavía no está en el tótem de las tiendas",
      ],
      pt: [
        "Em sucos Del Valle, milks e algumas rosquinhas a foto ampliada saía do quadro e cobria o nome e o valor",
        "A foto fica cortada dentro do card. O nome e o preço se leem inteiros",
        "Guardado para publicar. Ainda não está no totem das lojas",
      ],
    },
  },
  {
    at: "2026-11-20T10:36:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Cada vista del producto puede tener su propia foto",
      pt: "Cada vista do produto pode ter a sua própria foto",
    },
    status: "progress",
    details: {
      es: [
        "En productos y combos, POS, POS compacto, tótem y delivery aceptan un enlace de foto propio",
        "Si esa vista queda vacía, se muestra la foto principal",
        "Guardado para publicar. Todavía no está en las tiendas",
      ],
      pt: [
        "Em produtos e combos, PDV, PDV compacto, totem e delivery aceitam um link de foto próprio",
        "Se essa vista ficar vazia, aparece a foto principal",
        "Guardado para publicar. Ainda não está nas lojas",
      ],
    },
  },
  {
    at: "2026-11-20T10:17:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "La foto del producto se encuadra aparte en POS, tótem y delivery",
      pt: "A foto do produto se enquadra à parte no PDV, totem e delivery",
    },
    status: "progress",
    details: {
      es: [
        "En productos y combos, cada vista (POS, POS compacto, tótem y delivery) se centra y se amplía por separado",
        "El encuadre que ya estaba guardado se sigue viendo igual en las cuatro hasta que se ajuste una",
        "Centrar y restablecer afectan solo la vista seleccionada",
        "Guardado para publicar. Todavía no está en las tiendas",
      ],
      pt: [
        "Em produtos e combos, cada vista (PDV, PDV compacto, totem e delivery) se centraliza e se amplia por separado",
        "O enquadramento já salvo continua igual nas quatro até que uma seja ajustada",
        "Centralizar e restaurar afetam só a vista selecionada",
        "Guardado para publicar. Ainda não está nas lojas",
      ],
    },
  },
  {
    at: "2026-11-19T11:30:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "La cocina ya no muestra la leyenda de teclas en el encabezado",
      pt: "A cozinha não mostra mais a legenda das teclas no cabeçalho",
    },
    status: "done",
    details: {
      es: [
        "Salió del encabezado el texto de la bump bar y del teclado numérico",
        "El aviso de Num Lock apagado y el número de página siguen apareciendo solo cuando hacen falta",
      ],
      pt: [
        "Saiu do cabeçalho o texto da bump bar e do teclado numérico",
        "O aviso de Num Lock desligado e o número da página continuam aparecendo só quando fazem falta",
      ],
    },
  },
  {
    at: "2026-11-19T11:30:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "La bump bar KB9000 funciona en la pantalla de cocina",
      pt: "A bump bar KB9000 funciona na tela da cozinha",
    },
    status: "done",
    details: {
      es: [
        "BUMP marca listo el pedido elegido, o el primero de la página si no hay ninguno",
        "Las teclas 1 a 10 eligen el puesto. Ese número se ve en la comanda",
        "Las flechas cambian de pedido, PAGE pasa a los siguientes 4, RECALL recupera el último listo y SUM muestra el total por producto",
        "REDRAW limpia la selección y vuelve a cargar los pedidos",
        "El teclado numérico Exbom sigue funcionando en la misma pantalla",
      ],
      pt: [
        "BUMP marca pronto o pedido escolhido, ou o primeiro da página se não houver nenhum",
        "As teclas 1 a 10 escolhem a posição. Esse número aparece na comanda",
        "As setas mudam de pedido, PAGE passa para os próximos 4, RECALL recupera o último pronto e SUM mostra o total por produto",
        "REDRAW limpa a seleção e volta a carregar os pedidos",
        "O teclado numérico Exbom continua funcionando na mesma tela",
      ],
    },
  },
  {
    at: "2026-11-19T11:05:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "El teclado numérico Exbom funciona como bump bar en cocina",
      pt: "O teclado numérico Exbom funciona como bump bar na cozinha",
    },
    status: "done",
    details: {
      es: [
        "En cocina, el numérico USB marca el pedido listo con Enter o +, lo recupera con −, y se mueve con * y /",
        "El punto borra el último dígito. Si Num Lock está apagado, el encabezado avisa",
        "Las letras del teclado de la notebook no disparan esas acciones",
      ],
      pt: [
        "Na cozinha, o numérico USB marca o pedido pronto com Enter ou +, recupera com −, e navega com * e /",
        "O ponto apaga o último dígito. Se o Num Lock estiver desligado, o cabeçalho avisa",
        "As letras do teclado do notebook não disparam essas ações",
      ],
    },
  },
  {
    at: "2026-11-15T23:17:00-03:00",
    module: { es: "Pago", pt: "Pagamento" },
    moduleHref: "propuestas/pago.html",
    title: {
      es: "Pago mensual de octubre realizado",
      pt: "Pagamento mensal de outubro realizado",
    },
    status: "done",
    details: {
      es: [
        "Queda registrado el pago mensual de octubre por el mantenimiento del sistema",
        "El mantenimiento queda aparte del pago del sistema, que ya está completado al 100%",
      ],
      pt: [
        "Fica registrado o pagamento mensal de outubro pela manutenção do sistema",
        "A manutenção fica à parte do pagamento do sistema, que já está concluído em 100%",
      ],
    },
  },
  {
    at: "2026-11-15T07:30:00-03:00",
    module: { es: "Pantallas", pt: "Telas" },
    moduleHref: "propuestas/pantallas.html",
    title: {
      es: "Propuesta: cartelería digital en el SuperAdmin",
      pt: "Proposta: cartazes digitais no SuperAdmin",
    },
    status: "proposal",
    summary: {
      es: "Cartelería del local, manejada desde el SuperAdmin. La imagen corre en la PC de la tienda. Presupuesto: R$ 5.500.",
      pt: "Cartazes da loja, comandados pelo SuperAdmin. A imagem roda no PC da loja. Orçamento: R$ 5.500.",
    },
    details: {
      es: [
        "Presupuesto: R$ 5.500",
        "Dónde está. SuperAdmin, pestaña Pantallas, solo para el superadmin. Matriz y Sineriz tienen cada una lo suyo. La primera vez que se usa en la PC del local se crean siete pantallas, de la 01 a la 07, una por salida HDMI. Se puede agregar otra",
        "Qué se ve al entrar. Cuántas pantallas hay, cuántas están activas, cuántas están reproduciendo, el modo, si el distribuidor HDMI responde y si el programa de la PC está en línea. Esos datos se actualizan solos",
        "Cada pantalla. Tarjeta con nombre, miniatura, lista asignada, tiempo y estado (reproduciendo, en pausa o parada). Desde ahí se cambia la lista y se da play, pausa o stop a esa pantalla",
        "Para todas. Tres botones: reproducir todas, pausar todas y parar todas",
        "Videos. Se suben desde la pestaña: mp4, webm, mov, mkv, avi y m4v. Quedan en el disco de esa PC, con duración, resolución y miniatura. Se pueden borrar. No se mandan al servidor de internet",
        "Listas. Se crea una lista, se le agregan videos en orden y se asigna a una pantalla. Cuando un video termina, sigue el siguiente. Si era el último, vuelve al primero",
        "Modo independiente. Cada pantalla pasa su propia lista. Play, pausa y stop son de a una. El distribuidor manda cada entrada a su propia salida",
        "Modo sincronizado. Se elige un video y las siete lo muestran juntas. Arrancan al mismo tiempo. Si una se adelanta o se atrasa más de un instante, el programa la acomoda. En este modo los botones de una sola pantalla quedan apagados",
        "Video wall. Un video ancho se parte en siete recortes, uno por pantalla, en una tira de una fila por siete columnas. El recorte lo hace la PC. Si el distribuidor tiene video wall propio, también recibe esa orden. El armado queda guardado y se puede cambiar",
        "Distribuidor HDMI. Tres formas de hablarle: simulado, por red (IP y puerto; de fábrica 192.168.10.20 y puerto 8000) o por puerto serial (por ejemplo COM3). Hay un botón de prueba que manda la entrada 1 a las salidas 1 a 7. Sin el equipo queda el simulado, anota la ruta y se marca conectado. Si el equipo no responde, se marca desconectado y las pantallas siguen",
        "El idioma del equipo real todavía no está cerrado: no hay un protocolo único de Matrix. Cuando se elija el modelo, se completa esa parte. Hoy la prueba es la simulación",
        "Cerrar el celular, la pestaña o el navegador no corta la imagen. La reproducción corre en un programa aparte, en la PC del local",
        "Si ese programa se reinicia, retoma lo que estaba en marcha: pantalla, video y posición. Si una salida se cae, la vuelve a abrir hasta tres veces. Play, pausa, rutas, errores y reconexiones quedan en la lista de eventos de la pestaña",
        "El instalador de la PC del local arranca ese programa después de que el sistema ya responde. En el celular, dentro de la red del local, la pestaña se usa en una columna, con botones grandes",
        "Para abrir video de verdad hace falta MPV en esa PC: una ventana por salida, o pantalla completa en el monitor que corresponda. Sin monitores, abre ventanas numeradas. Sin MPV el control funciona igual y no abre ventana. FFmpeg lee la duración, la resolución y arma la miniatura",
        "En el sitio público la pestaña muestra el estado. La carga de videos y el play ocurren en la PC del local. Esto no se publicó en producción",
        "Queda aparte de pedidos, caja, cocina y del número del día. No reemplaza el tótem ni el delivery",
      ],
      pt: [
        "Orçamento: R$ 5.500",
        "Onde fica. SuperAdmin, aba Telas, só para o superadmin. Matriz e Sineriz têm cada uma o seu. Na primeira vez em que se usa no PC da loja são criadas sete telas, da 01 à 07, uma por saída HDMI. Dá para acrescentar outra",
        "O que aparece ao entrar. Quantas telas há, quantas estão ativas, quantas estão reproduzindo, o modo, se o distribuidor HDMI responde e se o programa do PC está online. Esses dados se atualizam sozinhos",
        "Cada tela. Cartão com nome, miniatura, lista atribuída, tempo e estado (reproduzindo, em pausa ou parada). Dali se troca a lista e se dá play, pausa ou stop nessa tela",
        "Para todas. Três botões: reproduzir todas, pausar todas e parar todas",
        "Vídeos. Sobem pela aba: mp4, webm, mov, mkv, avi e m4v. Ficam no disco desse PC, com duração, resolução e miniatura. Dá para apagar. Não vão para o servidor da internet",
        "Listas. Cria-se uma lista, acrescentam-se vídeos em ordem e atribui-se a uma tela. Quando um vídeo acaba, segue o próximo. Se era o último, volta ao primeiro",
        "Modo independente. Cada tela passa a sua própria lista. Play, pausa e stop são de uma em uma. O distribuidor manda cada entrada para a sua própria saída",
        "Modo sincronizado. Escolhe-se um vídeo e as sete o mostram juntas. Começam ao mesmo tempo. Se uma adianta ou atrasa mais que um instante, o programa a ajusta. Nesse modo os botões de uma tela só ficam desligados",
        "Video wall. Um vídeo largo se parte em sete recortes, um por tela, numa faixa de uma linha por sete colunas. O recorte é feito pelo PC. Se o distribuidor tem video wall próprio, também recebe essa ordem. A montagem fica salva e pode ser mudada",
        "Distribuidor HDMI. Três formas de falar com ele: simulado, por rede (IP e porta; de fábrica 192.168.10.20 e porta 8000) ou por porta serial (por exemplo COM3). Há um botão de teste que manda a entrada 1 para as saídas 1 a 7. Sem o equipamento fica o simulado, anota a rota e se marca conectado. Se o equipamento não responde, se marca desconectado e as telas continuam",
        "A linguagem do equipamento real ainda não está fechada: não há um protocolo único de Matrix. Quando o modelo for escolhido, essa parte se completa. Hoje o teste é a simulação",
        "Fechar o celular, a aba ou o navegador não corta a imagem. A reprodução roda num programa à parte, no PC da loja",
        "Se esse programa reinicia, retoma o que estava em andamento: tela, vídeo e posição. Se uma saída cai, ele a reabre até três vezes. Play, pausa, rotas, erros e reconexões ficam na lista de eventos da aba",
        "O instalador do PC da loja inicia esse programa depois que o sistema já responde. No celular, dentro da rede da loja, a aba se usa numa coluna, com botões grandes",
        "Para abrir vídeo de verdade é preciso MPV nesse PC: uma janela por saída, ou tela cheia no monitor correspondente. Sem monitores, abre janelas numeradas. Sem MPV o controle funciona igual e não abre janela. O FFmpeg lê a duração, a resolução e monta a miniatura",
        "No site público a aba mostra o estado. A carga de vídeos e o play acontecem no PC da loja. Isto não foi publicado em produção",
        "Fica à parte de pedidos, caixa, cozinha e do número do dia. Não substitui o totem nem o delivery",
      ],
    },
  },
  {
    at: "2026-11-09T22:50:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "El reporte de ventas abre con el día y deja de recargar todo el historial",
      pt: "O relatório de vendas abre com o dia e deixa de recarregar todo o histórico",
    },
    status: "done",
    details: {
      es: [
        "Al entrar, el reporte muestra las ventas de hoy enseguida. El total general se completa después, una sola vez",
        "Una venta nueva actualiza el día en pantalla. El historial completo ya no se vuelve a bajar cada 15 segundos",
      ],
      pt: [
        "Ao entrar, o relatório mostra as vendas de hoje na hora. O total geral completa depois, uma vez só",
        "Uma venda nova atualiza o dia na tela. O histórico completo não volta a ser baixado a cada 15 segundos",
      ],
    },
  },
  {
    at: "2026-11-09T07:15:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "Una comanda con muchos ítems se lee en columnas, sin filas estiradas",
      pt: "Uma comanda com muitos itens se lê em colunas, sem linhas esticadas",
    },
    status: "done",
    details: {
      es: [
        "Cuando la comanda no entra en tarjetas, cocina deja de partir la pantalla en una fila por ítem",
        "El número, Levar y el tiempo van una sola vez en el encabezado; salchicha, coberturas y la nota se leen completas en cada ítem",
      ],
      pt: [
        "Quando a comanda não cabe nos cartões, a cozinha deixa de dividir a tela em uma linha por item",
        "O número, Levar e o tempo ficam uma vez só no cabeçalho; salsicha, coberturas e a nota aparecem inteiras em cada item",
      ],
    },
  },
  {
    at: "2026-10-27T21:25:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "La auditoría de caja muestra la observación al cancelar un pedido",
      pt: "A auditoria do caixa mostra a observação ao cancelar um pedido",
    },
    status: "done",
    details: {
      es: [
        "En el detalle del turno, un pedido cancelado muestra el motivo y la nota que se escribió al cancelarlo, junto con quién y cuándo",
        "Las comandas anuladas en el PDV antes de cobrar también aparecen con su motivo y la observación de preparación, si la había",
      ],
      pt: [
        "No detalhe do turno, um pedido cancelado mostra o motivo e a nota escritos no cancelamento, junto com quem e quando",
        "As comandas anuladas no PDV antes de cobrar também aparecem com o motivo e a observação de preparo, se havia",
      ],
    },
  },
  {
    at: "2026-10-26T21:28:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "En el monitor táctil de 19\" la pantalla completa no se suelta al trabajar",
      pt: "No monitor touch de 19\" a tela cheia não sai ao trabalhar",
    },
    status: "done",
    details: {
      es: [
        "Login, caja, cocina, SuperAdmin y tótem comparten el mismo bloqueo: si el cajero elige pantalla completa, toques, modales y Escape no la cierran",
        "Solo el botón de pantalla completa la suelta. Si el navegador la pierde en un toque, vuelve a entrar en ese mismo gesto",
        "En 1280×1024 la caja deja de achicar la cabecera: los botones de caja, categorías, páginas y cobro quedan a tamaño de dedo",
      ],
      pt: [
        "Login, caixa, cozinha, SuperAdmin e totem usam o mesmo bloqueio: se o operador escolhe tela cheia, toques, modais e Escape não a fecham",
        "Só o botão de tela cheia a solta. Se o navegador a perde num toque, volta a entrar nesse mesmo gesto",
        "Em 1280×1024 a caixa deixa de encolher o cabeçalho: os botões de caixa, categorias, páginas e pagamento ficam no tamanho do dedo",
      ],
    },
  },
  {
    at: "2026-10-26T21:10:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "El descarte de empanadas sigue restando aunque el stock ya sea negativo",
      pt: "O descarte de empanadas continua descontando mesmo com estoque negativo",
    },
    status: "done",
    details: {
      es: [
        "En Productos, un descarte de empanadas (u otro producto sin receta) ya no frena el stock en 0",
        "Si el stock estaba en −7 y se descartan 2, queda en −9. La venta y la carga por fecha siguen sumando sobre ese número",
        "El aviso de faltante sigue apareciendo cuando no hay stock positivo para cubrir el descarte",
      ],
      pt: [
        "Em Produtos, um descarte de empanadas (ou outro produto sem receita) não trava mais o estoque em 0",
        "Se o estoque estava em −7 e se descartam 2, fica em −9. A venda e a entrada por data continuam somando sobre esse número",
        "O aviso de falta continua aparecendo quando não há estoque positivo para cobrir o descarte",
      ],
    },
  },
  {
    at: "2026-10-26T11:46:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Cerrar el armado de un combo pide confirmación y lo saca entero",
      pt: "Fechar a montagem de um combo pede confirmação e o tira inteiro",
    },
    status: "done",
    details: {
      es: [
        "Si el combo incluye un hot dog, un clic fuera del modal, Escape, la X o Cancelar pregunta si se cierra",
        "Si se confirma, salen del carrito la bebida y el dog de ese combo. Si se rechaza, el modal sigue abierto",
        "Un hot dog suelto se cierra como antes, sin preguntar",
      ],
      pt: [
        "Se o combo inclui um hot dog, um clique fora do modal, Escape, o X ou Cancelar pergunta se fecha",
        "Se confirmar, saem do carrinho a bebida e o dog desse combo. Se recusar, o modal continua aberto",
        "Um hot dog avulso fecha como antes, sem perguntar",
      ],
    },
  },
  {
    at: "2026-10-26T11:22:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "El pedido delivery se ve en dos columnas",
      pt: "O pedido delivery aparece em duas colunas",
    },
    status: "done",
    details: {
      es: [
        "En una pantalla ancha, los datos del cliente quedan a la izquierda y la entrega con el pago a la derecha",
        "En una pantalla chica las dos partes se apilan y se puede bajar para ver el resto",
      ],
      pt: [
        "Numa tela larga, os dados do cliente ficam à esquerda e a entrega com o pagamento à direita",
        "Numa tela pequena as duas partes se empilham e dá para descer para ver o resto",
      ],
    },
  },
  {
    at: "2026-10-26T11:16:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "El pedido delivery tiene la opción Pago",
      pt: "O pedido delivery tem a opção Pago",
    },
    status: "done",
    details: {
      es: [
        "En la forma de pago del pedido delivery aparece Pago, después de cuenta corriente",
        "Esa opción cobra el pedido al crearlo y la conferencia indica que ya está pago",
      ],
      pt: [
        "Na forma de pagamento do pedido delivery aparece Pago, depois de correntista",
        "Essa opção cobra o pedido ao criá-lo e a conferência indica que já está pago",
      ],
    },
  },
  {
    at: "2026-10-26T11:10:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "El pedido delivery del punto de venta se cobra al crearlo",
      pt: "O pedido delivery do ponto de venda é cobrado ao criá-lo",
    },
    status: "done",
    details: {
      es: [
        "En Pedido delivery, efectivo, tarjeta, Pix, voucher y cuenta corriente cobran en el momento. A cobrar sigue sin cobrar y se liquida cuando vuelve el motoboy",
        "El efectivo entra en la caja abierta. La tasa de entrega queda dentro del total cobrado",
        "Sale la conferencia con la dirección y el aviso de que ya está pago, y también el ticket de venta",
      ],
      pt: [
        "Em Pedido delivery, dinheiro, cartão, Pix, voucher e correntista cobram na hora. A cobrar continua sem cobrar e liquida quando o motoboy volta",
        "O dinheiro entra no caixa aberto. A taxa de entrega fica dentro do total cobrado",
        "Sai a conferência com o endereço e o aviso de que já está pago, e também o ticket de venda",
      ],
    },
  },
  {
    at: "2026-10-23T11:57:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "La foto del producto se puede centrar y ampliar antes de verla en los cards",
      pt: "A foto do produto pode ser centralizada e ampliada antes de aparecer nos cards",
    },
    status: "done",
    details: {
      es: [
        "Al pegar la imagen de un producto o combo, la vista previa muestra el card del punto de venta, el tótem y el delivery",
        "Se arrastra la foto para centrarla y un control de tamaño la amplía; Centrar y Restablecer vuelven al encuadre original",
        "Ese encuadre se guarda y se ve igual en el punto de venta, el tótem y el delivery",
      ],
      pt: [
        "Ao colar a imagem de um produto ou combo, a prévia mostra o card do ponto de venda, o totem e o delivery",
        "Arrasta-se a foto para centralizá-la e um controle de tamanho a amplia; Centralizar e Restabelecer voltam ao enquadramento original",
        "Esse enquadramento é salvo e aparece igual no ponto de venda, no totem e no delivery",
      ],
    },
  },
  {
    at: "2026-10-22T20:47:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Cada ítem del carrito puede llevar una observación a la cocina",
      pt: "Cada item do carrinho pode levar uma observação para a cozinha",
    },
    status: "done",
    details: {
      es: [
        "En Editar ítem hay una pestaña Observación para hot dogs, bebidas y combos",
        "La cocina muestra esa nota en amarillo, con la etiqueta OBS, en la tarjeta y en el detalle",
        "La nota de preparación ya no está al final del asistente de hot dogs",
      ],
      pt: [
        "Em Editar item há uma aba Observação para hot dogs, bebidas e combos",
        "A cozinha mostra essa nota em amarelo, com a etiqueta OBS, no cartão e no detalhe",
        "A nota de preparo já não fica no fim do assistente de hot dogs",
      ],
    },
  },
  {
    at: "2026-10-22T20:30:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Mesa y Llevar se leen completos en el carrito",
      pt: "Mesa e Levar se leem completos no carrinho",
    },
    status: "done",
    details: {
      es: [
        "Las casillas van una debajo de la otra para que el texto no se corte en tarjetas angostas",
      ],
      pt: [
        "As caixas ficam uma abaixo da outra para o texto não se cortar em cartões estreitos",
      ],
    },
  },
  {
    at: "2026-10-22T20:25:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Cada ítem del carrito se marca Mesa o Llevar con casillas",
      pt: "Cada item do carrinho se marca Mesa ou Levar com caixas",
    },
    status: "done",
    details: {
      es: [
        "En lugar del contador, cada ítem tiene dos casillas: Mesa y Llevar",
        "Con una unidad, marcar una pasa todo el ítem a ese lado",
        "Con varias unidades, si están las dos marcadas aparece un contador para repartir",
      ],
      pt: [
        "No lugar do contador, cada item tem duas caixas: Mesa e Levar",
        "Com uma unidade, marcar uma passa o item inteiro para esse lado",
        "Com várias unidades, se as duas estão marcadas aparece um contador para repartir",
      ],
    },
  },
  {
    at: "2026-10-22T20:10:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "El nombre del combo en el carrito se lee en horizontal",
      pt: "O nome do combo no carrinho se lê na horizontal",
    },
    status: "done",
    details: {
      es: [
        "En pantallas chicas el nombre del combo ya no se parte letra por letra",
        "El precio queda junto a la etiqueta Combo, el nombre usa todo el ancho y Quitar combo va en su propia línea",
      ],
      pt: [
        "Em telas pequenas o nome do combo já não se parte letra por letra",
        "O preço fica junto da etiqueta Combo, o nome usa toda a largura e Remover combo vai na própria linha",
      ],
    },
  },
  {
    at: "2026-10-22T09:40:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "El tótem muestra dos productos por fila y la moneda de la tienda",
      pt: "O totem mostra dois produtos por fileira e a moeda da loja",
    },
    status: "done",
    details: {
      es: [
        "La carta del tótem queda en dos productos por fila",
        "Al tocar un producto, la foto se acerca un momento y después entra al carrito",
        "Siñeriz muestra pesos y Matriz muestra reales",
        "En el carrito, Pedí también queda a media pantalla y debajo hay una fila de bebidas",
      ],
      pt: [
        "O cardápio do totem fica com dois produtos por fileira",
        "Ao tocar um produto, a foto se aproxima um instante e depois entra no carrinho",
        "Siñeriz mostra pesos e Matriz mostra reais",
        "No carrinho, Peça também fica no meio da tela e embaixo há uma fileira de bebidas",
      ],
    },
  },
  {
    at: "2026-10-22T01:53:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "El panel de administración carga por secciones",
      pt: "O painel de administração carrega por seções",
    },
    status: "done",
    details: {
      es: [
        "Al entrar ya no se descarga todo el panel junto: cada pestaña llega cuando se abre",
        "Los formularios de alta y edición, y los PDF de caja y de stock en cero, se cargan al usarlos",
        "El archivo principal del panel bajó de 1,6 MB a 215 KB",
      ],
      pt: [
        "Ao entrar já não se baixa o painel inteiro junto: cada aba chega quando se abre",
        "Os formulários de cadastro e edição, e os PDF de caixa e de estoque em zero, carregam ao usá-los",
        "O arquivo principal do painel caiu de 1,6 MB para 215 KB",
      ],
    },
  },
  {
    at: "2026-10-22T01:02:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "La cocina usa la misma paleta del mostrador",
      pt: "A cozinha usa a mesma paleta do balcão",
    },
    status: "done",
    details: {
      es: [
        "El fondo de la cocina pasa al mismo azul noche del mostrador",
        "La barra de arriba usa el mismo rojo en degradado",
        "Las tarjetas, la columna de listos y la tabla usan el azul de los paneles del mostrador",
        "El naranja sigue marcando el pedido elegido, el tiempo y el botón de listo",
      ],
      pt: [
        "O fundo da cozinha passa ao mesmo azul noite do balcão",
        "A barra de cima usa o mesmo vermelho em degradê",
        "Os cartões, a coluna de prontos e a tabela usam o azul dos painéis do balcão",
        "O laranja continua marcando o pedido escolhido, o tempo e o botão de pronto",
      ],
    },
  },
  {
    at: "2026-10-22T00:44:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "El mostrador en pantallas medianas baja la barra y achica las tarjetas",
      pt: "O balcão em telas médias baixa a barra e diminui os cartões",
    },
    status: "done",
    details: {
      es: [
        "Entre 1024 y 1439 px de ancho, la barra queda en dos filas: arriba usuario, tienda y pedidos; abajo reforzamiento, sangría, cerrar caja y delivery",
        "En esas pantallas el precio del producto entra en una sola línea, con la moneda más chica que el valor",
        "El fondo del mostrador pasa a azul noche y el rojo de las tarjetas y de la barra queda más parejo",
      ],
      pt: [
        "Entre 1024 e 1439 px de largura, a barra fica em duas linhas: em cima usuário, loja e pedidos; embaixo reforço, sangria, fechar caixa e delivery",
        "Nessas telas o preço do produto entra em uma linha só, com a moeda menor que o valor",
        "O fundo do balcão passa a azul noite e o vermelho dos cartões e da barra fica mais parelho",
      ],
    },
  },
  {
    at: "2026-10-22T00:23:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "La cocina muestra primero el número de la comanda y el cartel en el ítem",
      pt: "A cozinha mostra primeiro o número da comanda e o cartel no item",
    },
    status: "done",
    details: {
      es: [
        "El número del pedido del día queda siempre primero y con el mismo formato: #1, #2, #3",
        "En mesa, el número de la mesa va debajo del pedido. En delivery, debajo dice Delivery",
        "En cada ítem se quitó Hot Dog, Refrigerante y Sobremesa. En ese lugar queda el cartel Levar, Mesa o Delivery",
      ],
      pt: [
        "O número do pedido do dia fica sempre primeiro e no mesmo formato: #1, #2, #3",
        "Na mesa, o número da mesa fica embaixo do pedido. No delivery, embaixo diz Delivery",
        "Em cada item saiu Hot Dog, Refrigerante e Sobremesa. Nesse lugar fica o cartel Levar, Mesa ou Delivery",
      ],
    },
  },
  {
    at: "2026-10-22T00:15:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "El delivery del mostrador pide la dirección completa y cómo va a pagar",
      pt: "O delivery do balcão pede o endereço completo e como vai pagar",
    },
    status: "done",
    details: {
      es: [
        "Al armar un delivery en el PDV, pide celular, nombre, pedido normal o con hora, sexo, CPF, nacimiento, e-mail y observación",
        "En entrega a domicilio pide CEP, barrio, calle, número, complemento, ciudad y la tasa, que se puede cambiar",
        "Si el celular ya está cargado, completa los datos y muestra desde cuándo es cliente",
        "La forma de pago y el vuelto quedan en el ticket para el motoboy; el cobro sigue cuando vuelve",
      ],
      pt: [
        "Ao montar um delivery no PDV, pede celular, nome, pedido normal ou com hora, sexo, CPF, nascimento, e-mail e observação",
        "Na entrega pede CEP, bairro, rua, número, complemento, cidade e a taxa, que pode ser alterada",
        "Se o celular já está cadastrado, completa os dados e mostra desde quando é cliente",
        "A forma de pagamento e o troco ficam no ticket para o motoboy; a cobrança continua quando ele volta",
      ],
    },
  },
  {
    at: "2026-10-21T23:59:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "El PDV muestra el número del próximo pedido, no el que ya se imprimió",
      pt: "O PDV mostra o número do próximo pedido, não o que já foi impresso",
    },
    status: "done",
    details: {
      es: [
        "En el encabezado, Pedidos #N es el próximo pedido a lanzar",
        "Si el último ticket fue el 9, la pantalla pasa a 10 en cuanto ese pedido se cierra",
        "Con la comanda abierta, el número se queda en el de esa comanda",
      ],
      pt: [
        "No cabeçalho, Pedidos #N é o próximo pedido a lançar",
        "Se o último ticket foi o 9, a tela passa para 10 assim que esse pedido fecha",
        "Com a comanda aberta, o número fica o dessa comanda",
      ],
    },
  },
  {
    at: "2026-10-21T23:55:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "La comanda de cocina muestra Llevar junto al número y al cliente",
      pt: "A comanda da cozinha mostra Levar junto do número e do cliente",
    },
    status: "done",
    details: {
      es: [
        "En la comanda, al lado del número y del nombre, el pedido para llevar lleva el cartel Llevar",
        "En portugués el cartel dice Levar. El delivery a domicilio sigue con el cartel Delivery",
        "La retirada en mostrador también sale como Llevar, no como delivery",
      ],
      pt: [
        "Na comanda, ao lado do número e do nome, o pedido para levar leva o cartel Levar",
        "Em espanhol o cartel diz Llevar. O delivery em domicílio continua com o cartel Delivery",
        "A retirada no balcão também sai como Levar, e não como delivery",
      ],
    },
  },
  {
    at: "2026-10-20T21:19:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "El cardápio digital quedó en mantenimiento",
      pt: "O cardápio digital ficou em manutenção",
    },
    status: "done",
    details: {
      es: [
        "danishotdog.com muestra un cartel y no acepta pedidos nuevos del sitio",
        "El mostrador, el tótem y la cocina siguen funcionando. Quien ya pidió puede entrar a Mi cuenta",
        "Para volver a abrirlo: SuperAdmin, Delivery, Página Delivery, y apagar Cardápio digital em manutenção",
      ],
      pt: [
        "danishotdog.com mostra um cartel e não aceita pedidos novos do site",
        "O balcão, o totem e a cozinha continuam funcionando. Quem já pediu pode entrar em Minha conta",
        "Para reabrir: SuperAdmin, Delivery, Página Delivery, e desligar Cardápio digital em manutenção",
      ],
    },
  },
  {
    at: "2026-10-19T22:10:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "Cocina muestra Llevar y se puede marcar un producto que el cliente ya tiene",
      pt: "A cozinha mostra Levar e dá para marcar um produto que o cliente já tem",
    },
    status: "done",
    details: {
      es: [
        "Los pedidos para llevar aparecen como Llevar (Levar en portugués) con el número del día, sin repetir Pager/Mesa",
        "Un clic en un producto (por ejemplo Coca-Cola) lo pone verde para indicar que el cliente ya lo tiene; otro clic lo saca",
        "La marca queda guardada y se ve igual en todas las pantallas de cocina",
      ],
      pt: [
        "Os pedidos para levar aparecem como Levar (Llevar em espanhol) com o número do dia, sem repetir Pager/Mesa",
        "Um clique em um produto (por exemplo Coca-Cola) fica verde para indicar que o cliente já tem; outro clique tira a marca",
        "A marca fica salva e aparece igual em todas as telas da cozinha",
      ],
    },
  },
  {
    at: "2026-10-19T22:08:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "En pedidos para llevar, la seña sale sola con el número de comanda",
      pt: "Em pedidos para levar, a senha já vem com o número da comanda",
    },
    status: "done",
    details: {
      es: [
        "Si todos los productos van para llevar, al cobrar aparece el número de comanda del día en Seña, sin tener que teclearlo",
        "Si hay mesa, el número se sigue pidiendo a mano",
      ],
      pt: [
        "Se todos os produtos forem para levar, ao cobrar o número da comanda do dia já aparece em Senha, sem precisar digitar",
        "Se tiver mesa, o número continua sendo pedido na mão",
      ],
    },
  },
  {
    at: "2026-10-18T10:52:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "El tótem sigue en pantalla completa al terminar el pedido",
      pt: "O totem continua em tela cheia ao terminar o pedido",
    },
    status: "done",
    details: {
      es: [
        "Si se activó la pantalla completa, el tótem la mantiene al pagar y al volver a la pantalla de inicio",
        "El navegador no vuelve a aparecer al cerrar la compra",
      ],
      pt: [
        "Se a tela cheia foi ativada, o totem a mantém ao pagar e ao voltar para a tela inicial",
        "O navegador não volta a aparecer ao fechar a compra",
      ],
    },
  },
  {
    at: "2026-10-18T10:46:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Tótem quedó como entrada propia, debajo de Delivery",
      pt: "Totem ficou como entrada própria, abaixo de Delivery",
    },
    status: "done",
    details: {
      es: [
        "En Super Admin, Tótem ya no está dentro del menú Delivery",
        "Aparece justo debajo de Delivery y abre la configuración del tótem de la tienda",
      ],
      pt: [
        "No Super Admin, Totem não fica mais dentro do menu Delivery",
        "Aparece logo abaixo de Delivery e abre a configuração do totem da loja",
      ],
    },
  },
  {
    at: "2026-10-18T10:40:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "La pantalla de inicio del tótem muestra el póster de la marca",
      pt: "A tela inicial do totem mostra o pôster da marca",
    },
    status: "done",
    details: {
      es: [
        "Al esperar un cliente, el tótem muestra el póster vertical a pantalla completa, con un zoom lento, brillo y el texto para tocar y empezar",
        "En Super Admin, entrada Tótem (debajo de Delivery), cada tienda puede poner el link de Drive de esa imagen",
        "Si el link está vacío, se usa la imagen que ya viene en el tótem",
      ],
      pt: [
        "Enquanto espera um cliente, o totem mostra o pôster vertical em tela cheia, com um zoom lento, brilho e o texto para tocar e começar",
        "No Super Admin, entrada Totem (abaixo de Delivery), cada loja pode colocar o link do Drive dessa imagem",
        "Se o link estiver vazio, usa a imagem que já vem no totem",
      ],
    },
  },
  {
    at: "2026-10-18T10:10:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "La foto del producto se ve entera en el tótem y en el delivery",
      pt: "A foto do produto aparece inteira no totem e no delivery",
    },
    status: "done",
    details: {
      es: [
        "En las cards del tótem y del menú de delivery, la foto ya no se recorta para llenar la caja",
        "La imagen entra completa, con un margen y fondo crema. El tamaño de la card no cambia",
        "El banner, las categorías del tótem y las fotos de tienda siguen igual",
        "Publicado el 18/10 en el tótem y en el menú de delivery",
      ],
      pt: [
        "Nos cards do totem e do cardápio de delivery, a foto não é mais cortada para encher a caixa",
        "A imagem entra inteira, com uma margem e fundo creme. O tamanho do card não muda",
        "O banner, as categorias do totem e as fotos de loja continuam iguais",
        "Publicado em 18/10 no totem e no cardápio de delivery",
      ],
    },
  },
  {
    at: "2026-10-18T09:55:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Quedó publicado el tótem, los combos y el ingreso por caja",
      pt: "Ficou publicado o totem, os combos e o acesso pelo caixa",
    },
    status: "done",
    details: {
      es: [
        "En producción, después de pagar el tótem pregunta una sola vez: Para llevar o Mesa. Para llevar pide el nombre y Mesa pide el número",
        "En el Relatorio de Ventas, la tarjeta Tótem muestra esos pedidos: número, hora, pago, total, ítems y cliente o mesa. No muestra caja",
        "Los combos tienen foto y un producto a elegir. En el PDV no se puede quitar una pieza suelta; se saca el combo entero",
        "El superadmin entra por terminal de caja y abre el punto de venta. Vendedor y gerente siguen en su ingreso",
      ],
      pt: [
        "Em produção, depois de pagar o totem pergunta uma só vez: Para viagem ou Mesa. Para viagem pede o nome e Mesa pede o número",
        "No Relatório de Vendas, o cartão Totem mostra esses pedidos: número, hora, pagamento, total, itens e cliente ou mesa. Não mostra caixa",
        "Os combos têm foto e um produto a escolher. No PDV não dá para tirar uma peça sozinha; tira-se o combo inteiro",
        "O superadmin entra pelo terminal de caixa e abre o ponto de venda. Vendedor e gerente continuam no seu acesso",
      ],
    },
  },
  {
    at: "2026-10-17T20:30:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Los pedidos del tótem se ven en Ventas de balcón",
      pt: "Os pedidos do totem aparecem em Vendas de balcão",
    },
    status: "done",
    details: {
      es: [
        "En el Relatorio de Ventas, la tarjeta Tótem queda junto a los vendedores",
        "Abre el historial de pedidos hechos en el tótem: número, hora, pago, total, ítems y cliente o mesa",
        "El filtro de período sigue igual. No muestra caja ni salidas, porque el tótem no abre caja",
      ],
      pt: [
        "No Relatório de Vendas, o cartão Totem fica junto dos vendedores",
        "Abre o histórico dos pedidos feitos no totem: número, hora, pagamento, total, itens e cliente ou mesa",
        "O filtro de período continua igual. Não mostra caixa nem saídas, porque o totem não abre caixa",
      ],
    },
  },
  {
    at: "2026-10-17T20:18:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "En el tótem el pedido es para llevar o mesa",
      pt: "No totem o pedido é para viagem ou mesa",
    },
    status: "done",
    details: {
      es: [
        "Después de pagar, el tótem pregunta una sola vez: Para llevar o Mesa. Ya no pide seña, delivery ni mesa por cada producto",
        "Para llevar pide el nombre. Mesa pide el número. Sin ese dato no deja seguir",
        "Cocina recibe el nombre como cliente o el número como mesa. Publicado el 18/10",
      ],
      pt: [
        "Depois de pagar, o totem pergunta uma só vez: Para viagem ou Mesa. Não pede mais senha, delivery nem mesa em cada produto",
        "Para viagem pede o nome. Mesa pede o número. Sem esse dado não deixa continuar",
        "A cozinha recebe o nome como cliente ou o número como mesa. Publicado em 18/10",
      ],
    },
  },
  {
    at: "2026-10-17T19:25:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Al abrir el tótem solo se elige la tienda",
      pt: "Ao abrir o totem só se escolhe a loja",
    },
    status: "done",
    details: {
      es: [
        "La primera vez el tótem pide Livramento o Rivera y guarda esa elección en el equipo. No pide usuario ni contraseña",
        "Para cambiar de tienda hay un botón discreto que pide un gerente o superadmin. En pantalla completa ese botón no aparece",
        "Al cambiar de tienda se vacía el carrito y se muestran los productos de la tienda nueva",
      ],
      pt: [
        "A primeira vez o totem pede Livramento ou Rivera e guarda essa escolha no equipamento. Não pede usuário nem senha",
        "Para trocar de loja há um botão discreto que pede um gerente ou superadmin. Em tela cheia esse botão não aparece",
        "Ao trocar de loja o carrinho esvazia e aparecem os produtos da loja nova",
      ],
    },
  },
  {
    at: "2026-10-17T18:45:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "El tótem usa la paleta del delivery y se edita desde el superadmin",
      pt: "O totem usa a paleta do delivery e se edita no superadmin",
    },
    status: "done",
    details: {
      es: [
        "En Super Admin, menú Delivery, hay una pestaña Tótem por tienda",
        "Ahí se carga la publicidad panorámica del encabezado (link de Drive) y una imagen para cada clase, categoría y combos",
        "En el tótem, las clases y categorías quedan a la izquierda. Al tocar una, los productos de ese grupo ocupan el resto de la pantalla",
        "El carrito es una barra ámbar abajo, como en el pedido de delivery, con cantidades, quitar y sugerencias",
      ],
      pt: [
        "No Super Admin, menu Delivery, há uma aba Totem por loja",
        "Ali se carrega a publicidade panorâmica do cabeçalho (link do Drive) e uma imagem para cada classe, categoria e combos",
        "No totem, as classes e categorias ficam à esquerda. Ao tocar uma, os produtos desse grupo ocupam o resto da tela",
        "O carrinho é uma barra âmbar embaixo, como no pedido de delivery, com quantidades, remover e sugestões",
      ],
    },
  },
  {
    at: "2026-10-17T15:53:00-03:00",
    module: { es: "Caja", pt: "Caixa" },
    moduleHref: "propuestas/caja.html",
    title: {
      es: "El superadmin puede entrar por terminal de caja y por el resto de los ingresos",
      pt: "O superadmin pode entrar pelo terminal de caixa e pelos demais acessos",
    },
    status: "done",
    details: {
      es: [
        "Antes, al entrar por terminal de caja, el sistema pedía rol vendedor y rechazaba al superadmin",
        "Ahora el superadmin entra por terminal de caja, gerencia, administración y cocina. Vendedor y gerente siguen limitados a su ingreso",
        "Si entra por terminal de caja, abre el PDV. En la app de escritorio, si la tienda ya está definida, la caja abre directo en esa tienda. Si no, elige la tienda",
      ],
      pt: [
        "Antes, ao entrar pelo terminal de caixa, o sistema pedia papel de vendedor e recusava o superadmin",
        "Agora o superadmin entra pelo terminal de caixa, gerência, administração e cozinha. Vendedor e gerente continuam limitados ao seu acesso",
        "Se entra pelo terminal de caixa, abre o PDV. No app de desktop, se a loja já está definida, o caixa abre direto nessa loja. Se não, escolhe a loja",
      ],
    },
  },
  {
    at: "2026-10-17T10:20:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Los combos tienen foto, opción a elegir y no se desarman en el carrito",
      pt: "Os combos têm foto, opção a escolher e não se desmontam no carrinho",
    },
    status: "done",
    details: {
      es: [
        "En el superadmin, el combo puede llevar una foto con link de Drive. Esa foto se ve en el botón del combo del PDV",
        "Un producto del combo se puede marcar como a elegir. En el PDV se elige entre los productos de esa categoría, por ejemplo el donut del combo café. El precio del combo no cambia",
        "Al agregar el combo, sus productos quedan en un bloque. No se puede quitar uno suelto. Solo se saca el combo entero, con confirmación. El hot dog del combo sí se puede editar",
      ],
      pt: [
        "No superadmin, o combo pode levar uma foto com link do Drive. Essa foto aparece no botão do combo do PDV",
        "Um produto do combo pode ser marcado como a escolher. No PDV escolhe-se entre os produtos dessa categoria, por exemplo o donut do combo café. O preço do combo não muda",
        "Ao adicionar o combo, os produtos ficam num bloco. Não dá para tirar um sozinho. Só se remove o combo inteiro, com confirmação. O hot dog do combo ainda pode ser editado",
      ],
    },
  },
  {
    at: "2026-10-01T08:50:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "El cliente y la tienda ven al motoboy en el mapa",
      pt: "O cliente e a loja veem o motoboy no mapa",
    },
    status: "done",
    details: {
      es: [
        "La app del repartidor envía la ubicación. El seguimiento del pedido muestra el mapa y una hora aproximada de llegada",
        "El tablero del superadmin muestra tienda, motoboys y pedidos. Al despachar, se sugiere el motoboy más libre cerca de la tienda. El despacho sigue siendo manual",
        "Si no se pudo entregar, el repartidor deja un motivo y una foto opcional. El pedido vuelve a listo para asignarlo de nuevo",
        "El aviso de WhatsApp de salida y de entrega incluye el link de seguimiento cuando el robot ya está conectado",
      ],
      pt: [
        "O app do entregador envia a localização. O acompanhamento do pedido mostra o mapa e uma hora aproximada de chegada",
        "O painel do superadmin mostra loja, motoboys e pedidos. Ao despachar, sugere o motoboy mais livre perto da loja. O despacho continua manual",
        "Se não deu para entregar, o entregador deixa um motivo e uma foto opcional. O pedido volta para pronto para atribuir de novo",
        "O aviso de WhatsApp de saída e de entrega inclui o link de acompanhamento quando o robô já está conectado",
      ],
    },
  },
  {
    at: "2026-09-29T23:58:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "El alta del pedido y el estado del pago ya no muestran datos de más",
      pt: "A criação do pedido e o estado do pagamento já não mostram dados a mais",
    },
    status: "done",
    details: {
      es: [
        "Al pedir por la web, la respuesta trae el seguimiento. No trae pagos, documento ni dirección. Caja y cocina siguen viendo el pedido completo",
        "Consultar si el pago ya entró devuelve solo el estado. El código PIX se muestra una vez, al crearlo",
        "Marcar entregado confirma sin devolver el pedido. La lista del repartidor sigue con la dirección",
      ],
      pt: [
        "Ao pedir pelo site, a resposta traz o acompanhamento. Não traz pagamentos, documento nem endereço. Caixa e cozinha continuam vendo o pedido completo",
        "Consultar se o pagamento entrou devolve só o estado. O código PIX aparece uma vez, ao criá-lo",
        "Marcar como entregue confirma sem devolver o pedido. A lista do entregador continua com o endereço",
      ],
    },
  },
  {
    at: "2026-09-29T23:45:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "El seguimiento del pedido y la búsqueda por celular ya no muestran datos de más",
      pt: "O acompanhamento do pedido e a busca por celular já não mostram dados a mais",
    },
    status: "done",
    details: {
      es: [
        "El seguimiento y el historial del portal muestran número, estado, ítems y si ya salió. No muestran pagos, documento ni dirección",
        "Buscar por celular ya no trae la dirección guardada. Hay que escribirla de nuevo en el formulario",
        "Caja, cocina y administración siguen viendo el pedido completo",
      ],
      pt: [
        "O acompanhamento e o histórico do portal mostram número, estado, itens e se já saiu. Não mostram pagamentos, documento nem endereço",
        "Buscar por celular já não traz o endereço guardado. É preciso escrevê-lo de novo no formulário",
        "Caixa, cozinha e administração continuam vendo o pedido completo",
      ],
    },
  },
  {
    at: "2026-09-29T23:20:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "El documento del cliente y el hash de la caja local dejan de salir en las respuestas abiertas",
      pt: "O documento do cliente e o hash da caixa local deixam de sair nas respostas abertas",
    },
    status: "done",
    details: {
      es: [
        "El listado de clientes de delivery pide sesión. Ya no incluye documento ni dirección",
        "Quien busca por celular sigue viendo nombre y dirección para armar el pedido. El documento guardado no vuelve",
        "El snapshot de la caja local, con el hash de las claves, solo lo pide el instalador con su token. Una sesión de staff no alcanza",
      ],
      pt: [
        "A lista de clientes de delivery pede sessão. Já não inclui documento nem endereço",
        "Quem busca pelo celular continua vendo nome e endereço para montar o pedido. O documento guardado não volta",
        "O snapshot da caixa local, com o hash das senhas, só o instalador pede com o token. Uma sessão de staff não basta",
      ],
    },
  },
  {
    at: "2026-09-29T22:55:00-03:00",
    module: { es: "Pago", pt: "Pagamento" },
    moduleHref: "propuestas/pago.html",
    title: {
      es: "El pago del sistema queda completado al 100%",
      pt: "O pagamento do sistema fica concluído em 100%",
    },
    status: "done",
    details: {
      es: [
        "Queda registrado como pagado el 100% del sistema, conforme lo estipulado entre el cliente y el desarrollador/analista",
        "El registro corresponde al alcance acordado del sistema Dani's Hot Dog",
      ],
      pt: [
        "Fica registrado como pago 100% do sistema, conforme o estipulado entre o cliente e o desenvolvedor/analista",
        "O registro corresponde ao alcance acordado do sistema Dani's Hot Dog",
      ],
    },
  },
  {
    at: "2026-09-29T22:50:00-03:00",
    module: { es: "Pago", pt: "Pagamento" },
    moduleHref: "propuestas/pago.html",
    title: {
      es: "Pago mensual de mantenimiento realizado",
      pt: "Pagamento mensal de manutenção realizado",
    },
    status: "done",
    details: {
      es: [
        "Queda registrado un pago mensual realizado por el mantenimiento del sistema",
        "El mantenimiento queda aparte del pago del sistema, que ya está completado al 100%",
      ],
      pt: [
        "Fica registrado um pagamento mensal realizado pela manutenção do sistema",
        "A manutenção fica à parte do pagamento do sistema, que já está concluído em 100%",
      ],
    },
  },
  {
    at: "2026-09-29T22:25:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "El listado de usuarios ya no muestra la clave, y el PIN del repartidor queda solo cifrado",
      pt: "A lista de usuários já não mostra a senha, e o PIN do entregador fica só cifrado",
    },
    status: "done",
    details: {
      es: [
        "Quien mira usuarios ya no recibe el hash de la contraseña. La clave con la que entran no cambia",
        "Solo el superadmin puede crear, editar o borrar usuarios. El gerente sigue viendo la lista",
        "El PIN del repartidor deja de guardarse y de mostrarse en claro. Con el que ya entra sigue sirviendo",
        "Al editar un repartidor, el campo de PIN vacío no lo cambia",
      ],
      pt: [
        "Quem olha usuários já não recebe o hash da senha. A senha com que entram não muda",
        "Só o superadmin pode criar, editar ou apagar usuários. O gerente continua vendo a lista",
        "O PIN do entregador deixa de ser guardado e mostrado em claro. O que já usa continua valendo",
        "Ao editar um entregador, o campo de PIN vazio não o altera",
      ],
    },
  },
  {
    at: "2026-09-29T21:30:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Caja, cocina y administración piden sesión",
      pt: "Caixa, cozinha e administração pedem sessão",
    },
    status: "done",
    details: {
      es: [
        "Esas pantallas ya no abren pedidos, caja ni usuarios si la persona no entró con su clave",
        "El pedido por la web, el tótem, el pago con PagBank y el repartidor siguen sin clave de staff",
        "Quien ya estaba adentro tiene que entrar otra vez. La contraseña no cambia",
      ],
      pt: [
        "Essas telas já não abrem pedidos, caixa nem usuários se a pessoa não entrou com a senha",
        "O pedido pelo site, o totem, o pagamento com PagBank e o entregador seguem sem senha de staff",
        "Quem já estava dentro tem que entrar de novo. A senha não muda",
      ],
    },
  },
  {
    at: "2026-09-29T20:11:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Caja, cocina y administración piden entrar de nuevo",
      pt: "Caixa, cozinha e administração pedem para entrar de novo",
    },
    status: "done",
    details: {
      es: [
        "Quien estaba en caja, cocina o administración tiene que identificarse otra vez. La sesión dura un turno (16 horas) y no queda abierta por semanas",
        "Un usuario de una tienda no puede ver pedidos, caja ni usuarios de la otra. El superadmin sigue viendo las dos",
        "El PIN del repartidor sigue siendo el mismo, pero ya no aparece escrito en la ficha. Para cambiarlo se escribe uno nuevo",
        "El pedido por la web, el tótem y el pago con PagBank siguen sin pedir clave de staff",
      ],
      pt: [
        "Quem estava no caixa, na cozinha ou na administração tem que se identificar de novo. A sessão dura um turno (16 horas) e não fica aberta por semanas",
        "Um usuário de uma loja não pode ver pedidos, caixa nem usuários da outra. O superadmin continua vendo as duas",
        "O PIN do entregador continua o mesmo, mas não aparece mais escrito na ficha. Para trocar, escreve-se um novo",
        "O pedido pelo site, o totem e o pagamento com PagBank seguem sem pedir senha de staff",
      ],
    },
  },
  {
    at: "2026-09-26T05:26:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Poner stock en cero de una tienda, con PDF de lo que había",
      pt: "Zerar o estoque de uma loja, com PDF do que havia",
    },
    status: "done",
    details: {
      es: [
        "En Administración aparece Poner stock en cero: pide el nombre de la tienda y deja en cero materias primas, insumos y productos sin receta",
        "Se descarga un PDF con el inventario de ese momento. Solo el superadmin puede hacerlo y no se puede deshacer",
      ],
      pt: [
        "Em Administração aparece Zerar estoque: pede o nome da loja e deixa em zero matérias-primas, insumos e produtos sem receita",
        "É baixado um PDF com o inventário daquele momento. Só o superadmin pode fazer e não dá para desfazer",
      ],
    },
  },
  {
    at: "2026-09-26T03:28:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Al crear un producto se pueden cargar decimales finos (0,8 g)",
      pt: "Ao criar um produto dá para carregar decimais finos (0,8 g)",
    },
    status: "done",
    details: {
      es: [
        "En Crear/Agregar Producto la cantidad admite coma y un selector de unidad: 0,8 g sobre un kilo se guarda como 0,0008 KG",
        "La base ahora guarda 6 decimales. El producto nuevo también queda como materia prima (UN) para usarlo en otras fichas",
      ],
      pt: [
        "Em Criar/Adicionar Produto a quantidade aceita vírgula e um seletor de unidade: 0,8 g sobre um quilo grava 0,0008 KG",
        "A base agora guarda 6 decimais. O produto novo também fica como matéria prima (UN) para usar em outras fichas",
      ],
    },
  },
  {
    at: "2026-09-26T03:12:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Control de cuentas tiene sus 5 pantallas en botones",
      pt: "Controle de contas tem as 5 telas em botões",
    },
    status: "done",
    details: {
      es: [
        "Dentro de Control de cuentas aparecen Análisis de mercado, Planeamiento, Costos fijos, Costos variables y Facturación vs costos",
        "Se entra a una a la vez, sin scrollear las cinco juntas",
      ],
      pt: [
        "Dentro de Controle de contas aparecem Análise de mercado, Planejamento, Custos fixos, Custos variáveis e Faturamento vs custos",
        "Entra-se em uma de cada vez, sem rolar as cinco juntas",
      ],
    },
  },
  {
    at: "2026-09-26T03:05:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Administración y Clientes tienen botones debajo de la barra roja",
      pt: "Administração e Clientes têm botões abaixo da barra vermelha",
    },
    status: "done",
    details: {
      es: [
        "Al entrar a Relatorio, Caja, Usuarios, Clientes y las demás de esos grupos, el riel de pestañas aparece bajo la topbar",
        "No hace falta abrir el menú lateral para saltar entre esas pantallas",
      ],
      pt: [
        "Ao entrar em Relatório, Caixa, Usuários, Clientes e as demais desses grupos, o trilho de abas aparece sob a topbar",
        "Não precisa abrir o menu lateral para pular entre essas telas",
      ],
    },
  },
  {
    at: "2026-09-26T02:40:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "El número del pedido del día vuelve a 1 en cada tienda",
      pt: "O número do pedido do dia volta a 1 em cada loja",
    },
    status: "done",
    details: {
      es: [
        "Cocina, ticket, tótem e historial muestran el correlativo del día de esa tienda, no el número global de la base",
        "Matriz y Sineriz cuentan aparte. El historial deja el global entre paréntesis por si se filtra otro día",
      ],
      pt: [
        "Cozinha, ticket, totem e histórico mostram o correlativo do dia daquela loja, não o número global da base",
        "Matriz e Sineriz contam separado. O histórico deixa o global entre parênteses se o filtro for de outro dia",
      ],
    },
  },
  {
    at: "2026-09-25T01:15:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Nuevo delivery quedó dentro del tablero de Delivery",
      pt: "Novo delivery ficou dentro do painel de Delivery",
    },
    status: "done",
    details: {
      es: [
        "El botón salió de la barra superior y ahora está en el encabezado del modal de Delivery, al lado del cierre",
      ],
      pt: [
        "O botão saiu da barra superior e agora está no cabeçalho do modal de Delivery, ao lado do fechar",
      ],
    },
  },
  {
    at: "2026-09-25T01:10:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "El delivery del mostrador se toma en la barra, con nombre, celular y dirección",
      pt: "O delivery do balcão se toma na barra, com nome, celular e endereço",
    },
    status: "done",
    details: {
      es: [
        "Al cobrar ya no aparece Delivery: el pedido del mostrador queda en Seña o Mesa",
        "Nuevo delivery, al lado del tablero, pide nombre, celular y dirección y manda el carrito a cocina sin cobrar",
        "Si el celular ya es cliente, se completan nombre y dirección. La tasa de entrega se suma igual que en la web y se cobra cuando vuelve el motoboy",
      ],
      pt: [
        "Ao cobrar não aparece mais Delivery: o pedido do balcão fica em Senha ou Mesa",
        "Novo delivery, ao lado do painel, pede nome, celular e endereço e manda o carrinho para a cozinha sem cobrar",
        "Se o celular já é cliente, nome e endereço se completam. A taxa de entrega entra igual à web e se cobra quando o motoboy volta",
      ],
    },
  },
  {
    at: "2026-09-25T00:30:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "Marcar pronto queda guardado y sigue en Pedidos prontos al refrescar",
      pt: "Marcar pronto fica salvo e continua em Pedidos prontos ao atualizar",
    },
    status: "done",
    details: {
      es: [
        "Si fallaba el descuento de stock (pedidos viejos del tótem con id numérico, o un error de ficha técnica), la pantalla movía el pedido a prontos pero la base seguía en preparación y al refrescar volvía a la fila",
        "Ahora el pedido queda pronto aunque el stock avise un error, y al abrir o refrescar cocina se cargan de nuevo los prontos del turno",
      ],
      pt: [
        "Se a baixa de estoque falhava (pedidos antigos do totem com id numérico, ou um erro da ficha técnica), a tela mandava o pedido para prontos mas a base continuava em preparo e ao atualizar ele voltava para a fila",
        "Agora o pedido fica pronto mesmo se o estoque avisar um erro, e ao abrir ou atualizar a cozinha os prontos do turno são carregados de novo",
      ],
    },
  },
  {
    at: "2026-09-25T00:20:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "El historial muestra el pedido completo, con operador e ítems",
      pt: "O histórico mostra o pedido completo, com operador e itens",
    },
    status: "done",
    details: {
      es: [
        "Cada venta del día lista todos los ítems con cantidad, precio unitario y subtotal, y el operador queda siempre visible",
        "Al abrir el detalle se ve la personalización del hot dog (salchicha, coberturas, sin, extras y nota), el descuento y cada tramo de pago",
      ],
      pt: [
        "Cada venda do dia lista todos os itens com quantidade, preço unitário e subtotal, e o operador fica sempre visível",
        "Ao abrir o detalhe aparece a personalização do hot dog (salsicha, coberturas, sem, extras e observação), o desconto e cada parte do pagamento",
      ],
    },
  },
  {
    at: "2026-09-25T00:05:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Instalador de la impresora actualizado a la versión 1.2",
      pt: "Instalador da impressora atualizado para a versão 1.2",
    },
    status: "done",
    details: {
      es: [
        "El instalador incluye el puente actual, con la nota de pago dividido (cada medio, el monto y el total)",
        "El archivo queda en el instalador y también en la carpeta pública del sistema para descargarlo",
      ],
      pt: [
        "O instalador inclui a ponte atual, com a nota de pagamento dividido (cada meio, o valor e o total)",
        "O arquivo fica no instalador e também na pasta pública do sistema para baixá-lo",
      ],
    },
  },
  {
    at: "2026-09-24T23:50:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "La nota de un pago dividido muestra cada pago y el total",
      pt: "A nota de um pagamento dividido mostra cada pagamento e o total",
    },
    status: "done",
    details: {
      es: [
        "En un pago dividido, el ticket lista cada medio (efectivo, tarjeta o PIX) con el monto cobrado en su moneda",
        "Si el efectivo trae vuelto, imprime lo recibido y el troco",
        "El total del pedido sigue en la nota, junto con las cantidades de los ítems",
        "Un pago único conserva la línea de forma de pago de siempre",
      ],
      pt: [
        "Num pagamento dividido, o ticket lista cada meio (dinheiro, cartão ou PIX) com o valor cobrado na moeda dele",
        "Se o dinheiro tiver troco, imprime o recebido e o troco",
        "O total do pedido continua na nota, junto com as quantidades dos itens",
        "Um pagamento único mantém a linha de forma de pagamento de sempre",
      ],
    },
  },
  {
    at: "2026-09-24T20:40:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Clientes y promociones abre cada opción a tamaño completo",
      pt: "Clientes e promoções abre cada opção em tamanho completo",
    },
    status: "done",
    details: {
      es: [
        "Debajo de la barra roja aparecen botones de bonificaciones, cortesías, clientes, promociones y novedades, y descuentos de venta",
        "Al elegir uno, esa pantalla ocupa todo el alto y el ancho que quedan",
        "Si hay bonificaciones por encima del tope, el número sigue visible en el botón",
      ],
      pt: [
        "Abaixo da barra vermelha aparecem botões de bonificações, cortesias, clientes, promoções e novidades, e descontos de venda",
        "Ao escolher um, essa tela ocupa toda a altura e a largura que restam",
        "Se houver bonificações acima do limite, o número continua visível no botão",
      ],
    },
  },
  {
    at: "2026-09-24T20:30:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Control de cuentas muestra un bloque a la vez",
      pt: "Controle de contas mostra um bloco de cada vez",
    },
    status: "done",
    details: {
      es: [
        "Debajo de los botones de Administración, Control de cuentas tiene su propia fila: análisis de mercado, planeamiento, costos fijos, costos variables y facturación vs costos",
        "Al elegir uno, ese bloque ocupa todo el alto que queda. Los demás quedan ocultos",
        "El resto de Administración, como el reporte de ventas, sigue con su tamaño anterior",
      ],
      pt: [
        "Abaixo dos botões de Administração, Controle de contas tem a própria fila: análise de mercado, planejamento, custos fixos, custos variáveis e faturamento vs custos",
        "Ao escolher um, esse bloco ocupa toda a altura que resta. Os demais ficam ocultos",
        "O restante de Administração, como o relatório de vendas, continua com o tamanho anterior",
      ],
    },
  },
  {
    at: "2026-09-24T20:20:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Administración abre cada pantalla a tamaño completo",
      pt: "Administração abre cada tela em tamanho completo",
    },
    status: "done",
    details: {
      es: [
        "Debajo de la barra roja aparecen botones con cada ítem de Administración: reporte de ventas, salida de materia prima, turno de caja, control de cuentas, notas fiscales, usuarios, historial, zerar stock y asistente",
        "Al elegir uno, esa pantalla ocupa todo el alto y el ancho que quedan bajo los botones",
        "El menú lateral sigue igual. Productos, materia prima y el resto de pestañas no cambian de tamaño",
      ],
      pt: [
        "Abaixo da barra vermelha aparecem botões com cada item de Administração: relatório de vendas, saída de matéria-prima, turno de caixa, controle de contas, notas fiscais, usuários, histórico, zerar estoque e assistente",
        "Ao escolher um, essa tela ocupa toda a altura e a largura que restam abaixo dos botões",
        "O menu lateral continua igual. Produtos, matéria-prima e as demais abas não mudam de tamanho",
      ],
    },
  },
  {
    at: "2026-09-24T19:15:00-03:00",
    module: { es: "Caja", pt: "Caixa" },
    moduleHref: "propuestas/caja.html",
    title: {
      es: "La apertura de caja ahora imprime su comprobante",
      pt: "A abertura de caixa agora imprime seu comprovante",
    },
    status: "done",
    details: {
      es: [
        "Al abrir la caja se imprime un ticket con el cambio inicial en reales y en pesos, el nombre del operador, la tienda, el turno y la fecha y hora de apertura",
        "El ticket incluye el saldo inicial y una línea de firma del cajero, igual que los demás comprobantes de caja",
        "Si en ese momento no hay impresora conectada, la caja igual se abre y el PDV avisa que el comprobante no salió",
        "Los tickets de sangría y refuerzo dejaron de imprimir el saldo posterior al movimiento: quedan solo el valor retirado o ingresado y la observación",
      ],
      pt: [
        "Ao abrir o caixa é impresso um ticket com o troco inicial em reais e em pesos, o nome do operador, a loja, o turno e a data e hora de abertura",
        "O ticket inclui o saldo inicial e uma linha de assinatura do caixa, igual aos demais comprovantes de caixa",
        "Se nesse momento não houver impressora conectada, o caixa abre do mesmo jeito e o PDV avisa que o comprovante não saiu",
        "Os tickets de sangria e reforço deixaram de imprimir o saldo após o movimento: ficam apenas o valor retirado ou inserido e a observação",
      ],
    },
  },
  {
    at: "2026-09-18T09:23:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "En producción: nota cancelada no suma en la auditoría",
      pt: "Em produção: comanda cancelada não soma na auditoria",
    },
    status: "done",
    details: {
      es: [
        "Merge a main (PR #53). Frontend Vercel (danishotdog.com, delivery y muka) y backend Render en vivo con el commit del arreglo",
        "En SuperAdmin → Turno de caja, una nota cancelada ya no entra en teóricos ni en ingresos; sigue visible como rastro",
      ],
      pt: [
        "Merge em main (PR #53). Frontend Vercel (danishotdog.com, delivery e muka) e backend Render no ar com o commit do ajuste",
        "No SuperAdmin → Turno de caixa, uma comanda cancelada já não entra nos teóricos nem nos recebimentos; continua visível como rastro",
      ],
    },
  },
  {
    at: "2026-09-18T08:50:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "La nota cancelada ya no suma en la auditoría de caja",
      pt: "A comanda cancelada não soma mais na auditoria de caixa",
    },
    status: "done",
    details: {
      es: [
        "Si se cancela un pedido ya cobrado (Historial o Delivery), ese monto deja de entrar en los teóricos del cierre y en los ingresos de la auditoría",
        "La comanda sigue visible en el detalle, marcada como cancelada: los valores quedan de rastro y no cuentan en caja",
        "Esas cancelaciones se cuentan como comandas canceladas, no como pendientes/otras",
        "El cierre de caja del PDV usa el mismo teórico, así que tampoco incluye la nota cancelada",
      ],
      pt: [
        "Se um pedido já cobrado for cancelado (Histórico ou Delivery), esse valor deixa de entrar nos teóricos do fechamento e nos recebimentos da auditoria",
        "A comanda continua visível no detalhe, marcada como cancelada: os valores ficam de rastro e não contam no caixa",
        "Esses cancelamentos entram como comandas canceladas, não como pendentes/outras",
        "O fechamento de caixa do PDV usa o mesmo teórico, então também não inclui a comanda cancelada",
      ],
    },
  },
  {
    at: "2026-09-17T08:31:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Prueba en producción: mayonesa en ficha y extras",
      pt: "Teste em produção: maionese na ficha e em extras",
    },
    status: "done",
    details: {
      es: [
        "Se recorrió SuperAdmin y PDV en producción (PR #52 ya desplegado). No se cerró ninguna venta ni se cambió “Por defecto”",
        "Matriz · DOG OVELHEIRO: mayonesa queda en la ficha y en extras (etiqueta ficha + extra, Por defecto marcado). En el PDV aparece marcada en Ingredientes y se ofrece como extra a R$ 3",
        "Siñeriz · DOG CHIUAUA: el dato viejo sigue con Por defecto apagado. En extras no tiene ficha + extra; en el PDV Ingredientes solo muestra pan y batata palha — mayonesa no se resta en cada venta",
        "El código nuevo está bien; lo que descuadra en Siñeriz se arregla marcando Por defecto en extras de ese dog (o pasando a Ingredientes y de nuevo a Extras)",
      ],
      pt: [
        "Percorremos SuperAdmin e PDV em produção (PR #52 já no ar). Não fechamos nenhuma venda nem mudamos “Por padrão”",
        "Matriz · DOG OVELHEIRO: maionese fica na ficha e em extras (selo ficha + extra, Por padrão marcado). No PDV aparece marcada em Ingredientes e é oferecida como extra a R$ 3",
        "Siñeriz · DOG CHIUAUA: o dado antigo continua com Por padrão desligado. Em extras não tem ficha + extra; no PDV Ingredientes só mostra pão e batata palha — maionese não baixa a cada venda",
        "O código novo está certo; o descompasso em Siñeriz se corrige marcando Por padrão em extras desse dog (ou passando a Ingredientes e de novo a Extras)",
      ],
    },
  },
  {
    at: "2026-09-17T08:06:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Mayonesa en extras sigue en la ficha y resta stock",
      pt: "Maionese em extras continua na ficha e baixa estoque",
    },
    status: "done",
    details: {
      es: [
        "Al poner mayonesa (u otro ítem de la ficha) en extras, queda en Ingredientes y en Extras: el dog completo resta la porción común; el extra pago suma otra",
        "El guardado del paso POS va en un solo envío, para no perder la inclusión común a mitad de camino",
        "En el flujo del producto se ve la etiqueta “ficha + extra”; desmarcar “Por defecto” pide confirmación, porque eso deja de restar stock",
        "Si en producción ya desapareció, marcar “Por defecto” en extras (o pasar a Ingredientes y de nuevo a Extras) la restaura",
        "En producción (merge a main, PR #52): Vercel frontend (danishotdog.com). Backend Render sin cambio.",
      ],
      pt: [
        "Ao colocar maionese (ou outro item da ficha) em extras, fica em Ingredientes e em Extras: o dog completo baixa a porção comum; o extra pago soma outra",
        "O salvamento do passo POS vai num único envio, para não perder a inclusão comum no meio do caminho",
        "No fluxo do produto aparece o selo “ficha + extra”; desmarcar “Por padrão” pede confirmação, porque isso deixa de baixar estoque",
        "Se em produção já sumiu, marcar “Por padrão” em extras (ou passar a Ingredientes e de novo a Extras) restaura",
        "Em produção (merge em main, PR #52): Vercel frontend (danishotdog.com). Backend Render sem alteração.",
      ],
    },
  },
  {
    at: "2026-09-11T21:55:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "En cada categoría, los productos más vendidos quedan primero",
      pt: "Em cada categoria, os produtos mais vendidos ficam primeiro",
    },
    status: "done",
    details: {
      es: [
        "Dentro de cada pestaña del PDV (Hot Dogs, bebidas, etc.) las tarjetas se ordenan de más a menos vendidas, de izquierda a derecha",
        "El ranking usa las unidades vendidas de esa tienda; las pestañas no cambian de lugar",
        "El orden se carga al elegir la tienda y no salta con cada venta del turno",
        "Si no hay datos de ventas, el catálogo queda como estaba",
        "En producción (merge a main, PR #51): Vercel frontend (danishotdog.com) + Render backend",
      ],
      pt: [
        "Dentro de cada aba do PDV (Hot Dogs, bebidas, etc.) os cards ordenam do mais ao menos vendido, da esquerda para a direita",
        "O ranking usa as unidades vendidas daquela loja; as abas não mudam de lugar",
        "A ordem carrega ao escolher a loja e não pula a cada venda do turno",
        "Se não houver dados de vendas, o catálogo fica como estava",
        "Em produção (merge em main, PR #51): Vercel frontend (danishotdog.com) + Render backend",
      ],
    },
  },
  {
    at: "2026-09-11T21:36:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Extras pueden ser gratis o con costo, y siguen en extras",
      pt: "Extras podem ser grátis ou com custo, e continuam em extras",
    },
    status: "done",
    details: {
      es: [
        "Un extra a R$ 0 (pimienta) ya no salta a la ficha técnica: sigue en Extras y el POS lo muestra como Gratis",
        "Al agregar o editar un extra se elige Gratis o Con costo; vaciar el precio no lo saca de extras",
        "Si el cliente pide el extra, se descuenta stock igual (la cantidad de la ficha), cobre o no",
        "Mayonesa común+extra no cambia: una porción de base y otra si piden extra",
        "Si la pimienta quedó en “solo ficha”, hay que volver a asignarla a Extras y marcar Gratis",
        "En producción (merge a main, PR #50): Vercel frontend (danishotdog.com) + Render backend",
      ],
      pt: [
        "Um extra a R$ 0 (pimenta) já não vai para a ficha técnica: continua em Extras e o POS mostra Grátis",
        "Ao adicionar ou editar um extra escolhe-se Grátis ou Com custo; esvaziar o preço não tira dos extras",
        "Se o cliente pede o extra, baixa estoque igual (a quantidade da ficha), cobre ou não",
        "Maionese comum+extra não muda: uma porção de base e outra se pedirem extra",
        "Se a pimenta ficou em “só ficha”, tem que atribuí-la de novo a Extras e marcar Grátis",
        "Em produção (merge em main, PR #50): Vercel frontend (danishotdog.com) + Render backend",
      ],
    },
  },
  {
    at: "2026-09-11T20:04:00-03:00",
    module: { es: "Auditoría", pt: "Auditoria" },
    moduleHref: "propuestas/auditoria-inventario.html",
    title: {
      es: "Auditoría del turno tarde de Ezequiel (Siñeriz, 11/09)",
      pt: "Auditoria do turno da tarde de Ezequiel (Siñeriz, 11/09)",
    },
    status: "done",
    details: {
      es: [
        "Consulta de solo lectura a producción: sesiones de caja, pedidos y movimientos de Siñeriz desde las 15:00",
        "Veredicto: las 11 ventas de Ezequiel (10730–10740) sí están contabilizadas; abrió caja a las 18:15, no a las 15:00",
        "El saldo vivo de caja solo suma efectivo ($U 1.170 + R$ 30). Tarjeta y PIX no mueven ese botón; sí entran al cierre",
        "De 15:00 a 16:49 los tickets quedaron a nombre de Bárbara; hay un hueco sin pedidos hasta las 18:15",
      ],
      pt: [
        "Consulta somente leitura na produção: sessões de caixa, pedidos e movimentos de Siñeriz desde as 15:00",
        "Veredito: as 11 vendas de Ezequiel (10730–10740) estão contabilizadas; abriu a caixa às 18:15, não às 15:00",
        "O saldo vivo da caixa só soma dinheiro ($U 1.170 + R$ 30). Cartão e PIX não movem esse botão; entram no fechamento",
        "Das 15:00 às 16:49 os tickets ficaram em nome da Bárbara; há um buraco sem pedidos até as 18:15",
      ],
    },
    link: {
      href: "propuestas/auditoria-inventario.html#2026-09-11-ezequiel-turno-tarde",
      label: {
        es: "Ver informe de auditoría",
        pt: "Ver relatório de auditoria",
      },
    },
  },
  {
    at: "2026-09-11T19:45:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Ficha técnica: mayonesa extra sigue siendo ingrediente común",
      pt: "Ficha técnica: maionese extra continua sendo ingrediente comum",
    },
    status: "done",
    details: {
      es: [
        "Al poner mayonesa (u otro ítem de la ficha) como extra, ya no desaparece de Ingredientes",
        "El dog completo sigue descontando la porción común; el extra pago suma otra porción",
        "Si el extra no viene en el producto, se deja sin “Por defecto” y solo se resta cuando el cliente lo pide",
        "En producción (merge a main, PR #49): Render backend + Vercel frontend (danishotdog.com)",
      ],
      pt: [
        "Ao colocar maionese (ou outro item da ficha) como extra, já não some de Ingredientes",
        "O dog completo continua baixando a porção comum; o extra pago soma outra porção",
        "Se o extra não vem no produto, fica sem “Por padrão” e só baixa quando o cliente pede",
        "Em produção (merge em main, PR #49): Render backend + Vercel frontend (danishotdog.com)",
      ],
    },
  },
  {
    at: "2026-09-11T19:20:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Notas fiscales: se guardan al confirmar y actualizan stock",
      pt: "Notas fiscais: salvam ao confirmar e atualizam estoque",
    },
    status: "done",
    details: {
      es: [
        "Al guardar una NFe cargada desde XML, la nota queda registrada (antes el envío fallaba en silencio)",
        "Si el proveedor del XML no existía, se crea al guardar; no hace falta buscarlo a mano",
        "Los ítems vinculados a producto o materia prima suman cantidad al stock; los sin vínculo quedan marcados para revisar",
        "La misma chave de acesso no se puede cargar dos veces en la misma tienda",
        "En producción (merge a main, PR #48): Render backend + Vercel frontend (danishotdog.com)",
      ],
      pt: [
        "Ao salvar uma NFe carregada do XML, a nota fica registrada (antes o envio falhava em silêncio)",
        "Se o fornecedor do XML não existia, é criado ao salvar; não precisa buscá-lo na mão",
        "Os itens vinculados a produto ou matéria-prima somam quantidade no estoque; os sem vínculo ficam marcados para revisar",
        "A mesma chave de acesso não pode ser carregada duas vezes na mesma loja",
        "Em produção (merge em main, PR #48): Render backend + Vercel frontend (danishotdog.com)",
      ],
    },
  },
  {
    at: "2026-09-11T10:10:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Histórico de alteraciones: stock anterior + cantidad ingresada",
      pt: "Histórico de alterações: estoque anterior + quantidade adicionada",
    },
    status: "done",
    details: {
      es: [
        "Al reponer materia prima, Detalles ya no muestra solo el costo (59,78 → 59,78): aparece la cuenta stock anterior + cantidad ingresada = stock resultante",
        "Al abrir la fila se ven los tres valores (lo que había, lo que se sumó y el total). Si el costo no cambió, no encabeza el detalle",
        "Incluye entradas por nota fiscal, no solo carga manual o transferencia",
      ],
      pt: [
        "Ao repor matéria-prima, Detalhes já não mostra só o custo (59,78 → 59,78): aparece a conta estoque anterior + quantidade adicionada = estoque resultante",
        "Ao abrir a linha veem-se os três valores (o que havia, o que se somou e o total). Se o custo não mudou, não encabeça o detalhe",
        "Inclui entradas por nota fiscal, não só carga manual ou transferência",
      ],
    },
  },
  {
    at: "2026-09-09T11:45:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Stock negativo: el lote FIFO queda con lo que hay en góndola",
      pt: "Estoque negativo: o lote FIFO fica com o que há na gôndola",
    },
    status: "done",
    details: {
      es: [
        "Seguimos permitiendo vender sin compra (el contador suma: -238 + 300 = 62). Eso no es un error de resta",
        "Al cargar la entrada, el lote ya no nace con los 300 tipeados si había deuda: queda remaining 62, igual al stock. Ahí se acababa la “diferencia” stock vs lotes",
        "En Agregar entrada y en el Histórico se aclara: la cantidad tipeada cubre la deuda; el saldo no es lo que acaba de poner",
        "En producción (merge a main, PR #46): Render backend + Vercel frontend",
      ],
      pt: [
        "Continuamos permitindo vender sem compra (o contador soma: -238 + 300 = 62). Isso não é erro de baixa",
        "Ao lançar a entrada, o lote já não nasce com os 300 digitados se havia dívida: fica remaining 62, igual ao estoque. Aí acabava a “diferença” estoque vs lotes",
        "Em Adicionar entrada e no Histórico fica claro: a quantidade digitada cobre a dívida; o saldo não é o que acabou de pôr",
        "Em produção (merge em main, PR #46): Render backend + Vercel frontend",
      ],
    },
  },
  {
    at: "2026-09-09T09:40:00-03:00",
    module: { es: "Auditoría", pt: "Auditoria" },
    moduleHref: "propuestas/auditoria-inventario.html",
    title: {
      es: "Auditoría de panes (24/08–09/09) publicada en la bitácora",
      pt: "Auditoria de pães (24/08–09/09) publicada na bitácora",
    },
    status: "done",
    details: {
      es: [
        "Consulta de solo lectura a producción: entradas, ventas y descartes de PÃO NORMAL",
        "Veredicto: en Siñeriz el libro cierra (stock 32 = lotes 32; 746 panes vendidos). El número “errado” es vender en negativo y sumar la compra (−238 + 300 = 62)",
        "100 panes “llevados a Matriz” salieron como descarte y no ingresaron en Matriz; Matriz PÃO NORMAL sigue con hueco 47 vs 50",
      ],
      pt: [
        "Consulta somente leitura na produção: entradas, vendas e descartes de PÃO NORMAL",
        "Veredito: em Siñeriz o livro fecha (estoque 32 = lotes 32; 746 pães vendidos). O número “errado” é vender no negativo e somar a compra (−238 + 300 = 62)",
        "100 pães “levados para a Matriz” saíram como descarte e não entraram na Matriz; Matriz PÃO NORMAL segue com buraco 47 vs 50",
      ],
    },
    link: {
      href: "propuestas/auditoria-inventario.html#2026-09-09-panes",
      label: {
        es: "Ver informe de auditoría",
        pt: "Ver relatório de auditoria",
      },
    },
  },
  {
    at: "2026-08-26T02:46:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Histórico: columna de producto y detalle sin JSON",
      pt: "Histórico: coluna de produto e detalhe sem JSON",
    },
    status: "done",
    details: {
      es: [
        "Al lado de Hora aparece Producto / materia prima (p.ej. SALSICHA), para no buscarlo debajo de Entidad",
        "Al abrir una fila ya no se ve el texto con llaves: el detalle es el mismo que en Detalles",
        "En producción (merge a main, PR #45): Vercel publica el Histórico",
      ],
      pt: [
        "Ao lado de Hora aparece Produto / matéria-prima (p.ex. SALSICHA), para não procurá-lo embaixo de Entidade",
        "Ao abrir uma linha já não se vê o texto com chaves: o detalhe é o mesmo que em Detalhes",
        "Em produção (merge em main, PR #45): a Vercel publica o Histórico",
      ],
    },
  },
  {
    at: "2026-08-26T02:32:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Materia prima: entrada ya paga sin declarar valor",
      pt: "Matéria-prima: entrada já paga sem declarar valor",
    },
    status: "done",
    details: {
      es: [
        "En Agregar entrada hay un check “Ya está pago (traído de otra tienda)” para mercadería que viene de matriz u otra tienda",
        "Solo se pide la cantidad: el stock sube y hereda el costo actual, sin cambiar precios de ficha técnica",
        "En el Histórico figura como Modificación (no Reposición), con la marca “ya pago / transferencia”",
        "En producción (merge a main, PR #44): Render publica el backend y Vercel el frontend",
      ],
      pt: [
        "Em Adicionar entrada há um check “Já está pago (trazido de outra loja)” para mercadoria que vem da matriz ou de outra loja",
        "Só se pede a quantidade: o estoque sobe e herda o custo atual, sem mudar preços da ficha técnica",
        "No Histórico aparece como Modificação (não Reposição), com a marca “já pago / transferência”",
        "Em produção (merge em main, PR #44): o Render publica o backend e a Vercel o frontend",
      ],
    },
  },
  {
    at: "2026-08-26T02:17:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Histórico: reposición de un producto en una sola fila",
      pt: "Histórico: reposição de um produto em uma só linha",
    },
    status: "done",
    details: {
      es: [
        "Si TOMATE (u otro ítem) recibe stock y cambio de costo al mismo tiempo, ya no se parte en dos filas",
        "La fila muestra Reposición y Modificación en secuencia, con el detalle de cada movimiento",
        "En producción (merge a main, PR #43): Vercel publica el Histórico agrupado y las etiquetas de Ação",
      ],
      pt: [
        "Se TOMATE (ou outro item) recebe estoque e mudança de custo ao mesmo tempo, já não se parte em duas linhas",
        "A linha mostra Reposição e Modificação em sequência, com o detalhe de cada movimento",
        "Em produção (merge em main, PR #43): a Vercel publica o Histórico agrupado e os rótulos de Ação",
      ],
    },
  },
  {
    at: "2026-08-26T02:16:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Histórico: Ação ahora dice Reposición y Descarte",
      pt: "Histórico: Ação agora diz Reposição e Descarte",
    },
    status: "done",
    details: {
      es: [
        "En el filtro Ação quedan Todos y Modificación",
        "Creación pasa a Reposición y Eliminación pasa a Descarte",
        "En producción (merge a main, PR #43): Vercel publica las etiquetas en SuperAdmin → Histórico",
      ],
      pt: [
        "No filtro Ação ficam Todos e Modificação",
        "Criação passa a Reposição e Exclusão passa a Descarte",
        "Em produção (merge em main, PR #43): a Vercel publica os rótulos em SuperAdmin → Histórico",
      ],
    },
  },
  {
    at: "2026-08-26T02:15:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Histórico de alteraciones: las ventas ya no aparecen ahí",
      pt: "Histórico de alterações: as vendas já não aparecem aí",
    },
    status: "done",
    details: {
      es: [
        "El histórico queda para cambios de catálogo y configuración (producto, receta, usuario, etc.)",
        "Las ventas de bebidas u otros productos sin receta dejaban una fila de stock/código; eso ya se ve en Relatório de vendas",
        "Las filas viejas de ese tipo también se ocultan al consultar el histórico",
        "En producción (merge a main, PR #42): Render publica el backend; el histórico deja de mostrar ventas de bebidas",
      ],
      pt: [
        "O histórico fica para mudanças de catálogo e configuração (produto, receita, usuário, etc.)",
        "As vendas de bebidas ou outros produtos sem receita geravam uma linha de estoque/código; isso já aparece no Relatório de vendas",
        "As linhas antigas desse tipo também se ocultam ao consultar o histórico",
        "Em produção (merge em main, PR #42): o Render publica o backend; o histórico deixa de mostrar vendas de bebidas",
      ],
    },
  },
  {
    at: "2026-08-22T01:35:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Turno de caja: filtro de bandera al elegir tarjeta",
      pt: "Turno de caixa: filtro de bandeira ao escolher cartão",
    },
    status: "done",
    details: {
      es: [
        "En Filtrar forma de pago, al elegir Tarjeta aparece un segundo filtro con las banderas (crédito y débito)",
        "El filtro vale en Comandas, Movimientos y Auditar, incluyendo pagos sin bandera",
        "En producción (merge a main, PR #41): Vercel publica el filtro en SuperAdmin → Turno de caja",
      ],
      pt: [
        "Em Filtrar forma de pagamento, ao escolher Cartão aparece um segundo filtro com as bandeiras (crédito e débito)",
        "O filtro vale em Comandas, Movimentos e Auditar, inclusive pagamentos sem bandeira",
        "Em produção (merge em main, PR #41): a Vercel publica o filtro em SuperAdmin → Turno de caixa",
      ],
    },
  },
  {
    at: "2026-08-20T23:50:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Robot WhatsApp tipo Anota: vincular el número de la tienda y atender por el cardápio digital",
      pt: "Robô WhatsApp tipo Anota: vincular o número da loja e atender pelo cardápio digital",
    },
    status: "done",
    details: {
      es: [
        "En SuperAdmin → Delivery, el menú Robot ya abre: QR para vincular WhatsApp Business, robot activo/inactivo, inbox de atendente, plantillas y feedback",
        "El cliente recibe el link personal de la carta; el pedido entra al tablero que ya usamos",
        "Si hay conversación en las últimas 24 h, el robot avisa recibido, en producción, listo, en camino o cancelado",
        "Hace falta Evolution API (docker local o VPS con disco) y las variables EVOLUTION_API_URL / EVOLUTION_API_KEY",
      ],
      pt: [
        "Em SuperAdmin → Delivery, o menu Robô já abre: QR para vincular WhatsApp Business, robô ativo/inativo, inbox de atendente, templates e feedback",
        "O cliente recebe o link pessoal do cardápio; o pedido entra no quadro que já usamos",
        "Se houver conversa nas últimas 24 h, o robô avisa recebido, em produção, pronto, a caminho ou cancelado",
        "É preciso Evolution API (docker local ou VPS com disco) e as variáveis EVOLUTION_API_URL / EVOLUTION_API_KEY",
      ],
    },
  },
  {
    at: "2026-08-20T23:10:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Historial, stock al listo y extras de caja ya están en producción",
      pt: "Histórico, estoque ao pronto e extras de caixa já estão em produção",
    },
    status: "done",
    details: {
      es: [
        "Merge a main (PR #40): Vercel (PDV) y Render (API) publican cancelar venta con retorno selectivo al stock, descuento de receta al marcar listo, y extras de turno de caja",
        "En el Historial se puede cancelar una venta cobrada, elegir qué vuelve al stock y restar el dinero de caja; cocina quita el ticket al toque",
        "Al marcar Pronto (cocina o delivery) se descuenta pan y materia prima de esa tienda",
        "Turno de caja: número del día, conversión pesos↔reales, tarjetas del sistema y filtro de pago también en Comandas",
        "En el menú público, los productos inactivos desaparecen",
        "PagBank no entra en este deploy",
      ],
      pt: [
        "Merge em main (PR #40): Vercel (PDV) e Render (API) publicam cancelar venda com retorno seletivo ao estoque, baixa da receita ao marcar pronto, e extras do turno de caixa",
        "No Histórico dá para cancelar uma venda cobrada, escolher o que volta ao estoque e tirar o dinheiro do caixa; a cozinha some o ticket na hora",
        "Ao marcar Pronto (cozinha ou delivery) baixa pão e matéria-prima daquela loja",
        "Turno de caixa: número do dia, conversão pesos↔reais, bandeiras do sistema e filtro de pagamento também em Comandas",
        "No cardápio público, produtos inativos desaparecem",
        "PagBank não entra neste deploy",
      ],
    },
  },
  {
    at: "2026-08-20T22:35:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "Cancelar un pedido ya sale al instante de cocina",
      pt: "Cancelar um pedido já some na hora da cozinha",
    },
    status: "done",
    details: {
      es: [
        "Al cancelar desde el Historial, cocina quita el pedido en el momento (no espera a devolver el stock)",
        "El Historial también se actualiza al toque, sin quedar con la lista vieja media minuto",
      ],
      pt: [
        "Ao cancelar pelo Histórico, a cozinha tira o pedido na hora (não espera devolver o estoque)",
        "O Histórico também atualiza na hora, sem ficar com a lista velha por meio minuto",
      ],
    },
  },
  {
    at: "2026-08-20T22:25:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Turno de caja: conversión al cambiar pago, tarjetas del sistema y número del día",
      pt: "Turno de caixa: conversão ao mudar pagamento, cartões do sistema e número do dia",
    },
    status: "done",
    details: {
      es: [
        "Al cambiar pesos ↔ reales en Cambiar pago, el monto cobrado se convierte con la tasa del turno",
        "Si elige tarjeta, aparecen las mismas banderas que ya usa el PDV (crédito y débito)",
        "El cambio queda en la comanda; movimientos y comandas muestran el número de pedido del día",
      ],
      pt: [
        "Ao trocar pesos ↔ reais em Mudar pagamento, o valor cobrado é convertido com a taxa do turno",
        "Se escolher cartão, aparecem as mesmas bandeiras que o PDV já usa (crédito e débito)",
        "A mudança fica na comanda; movimentos e comandas mostram o número do pedido no dia",
      ],
    },
  },
  {
    at: "2026-08-20T22:03:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Turno de caja: filtrar formas de pago también en Comandas",
      pt: "Turno de caixa: filtrar formas de pagamento também em Comandas",
    },
    status: "done",
    details: {
      es: [
        "El filtro Todas / Efectivo / Tarjeta / Pix ahora aparece también en la pestaña Comandas",
        "El listado de comandas se acota a las que tienen esa forma de pago (incluye pagos mixtos)",
        "Los contadores y el gráfico del turno siguen mostrando el total, sin filtrar",
      ],
      pt: [
        "O filtro Todas / Dinheiro / Cartão / Pix agora aparece também na aba Comandas",
        "A lista de comandas fica só com as que têm essa forma de pagamento (inclui pagamentos mistos)",
        "Os contadores e o gráfico do turno continuam mostrando o total, sem filtrar",
      ],
    },
  },
  {
    at: "2026-08-20T22:20:00-03:00",
    module: { es: "PDV", pt: "PDV" },
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Historial: cancelar venta y elegir qué vuelve al stock",
      pt: "Histórico: cancelar venda e escolher o que volta ao estoque",
    },
    status: "done",
    details: {
      es: [
        "Desde el Historial se puede cancelar también una venta ya completada",
        "Cuadro para seleccionar qué ítems vuelven al stock; los no marcados van a descarte",
        "El dinero de esa venta se resta de la caja (se quita el ingreso y deja de contar en el cierre)",
      ],
      pt: [
        "Pelo Histórico também se pode cancelar uma venda já concluída",
        "Quadro para selecionar quais itens voltam ao estoque; os não marcados vão para descarte",
        "O dinheiro dessa venda sai do caixa (remove o ingresso e deixa de contar no fechamento)",
      ],
    },
  },
  {
    at: "2026-08-20T21:30:00-03:00",
    module: { es: "Caja", pt: "Caixa" },
    moduleHref: "propuestas/caja.html",
    title: {
      es: "Stock de dogs: el pan ya se resta en cocina; delivery pronto también descuenta",
      pt: "Estoque de dogs: o pão já baixa na cozinha; delivery pronto também desconta",
    },
    status: "done",
    details: {
      es: [
        "En Siñeriz se verificó en vivo: al marcar Pronto un Vira-lata se restó 1 PÃO NORMAL (y salchicha, salsas, queso)",
        "El tablero de delivery marcaba listo sin descontar; ahora usa el mismo descuento que cocina",
        "Si cocina ya marcó Pronto, no se vuelve a restar",
      ],
      pt: [
        "Em Siñeriz foi conferido ao vivo: ao marcar Pronto um Vira-lata baixou 1 PÃO NORMAL (e salsicha, molhos, queijo)",
        "O painel de delivery marcava pronto sem descontar; agora usa o mesmo desconto da cozinha",
        "Se a cozinha já marcou Pronto, não desconta de novo",
      ],
    },
  },
  {
    at: "2026-08-20T11:24:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "En producción: cobro BRL Siñeriz a caja y campana PDV",
      pt: "Em produção: cobrança BRL Siñeriz no caixa e sino no PDV",
    },
    status: "done",
    details: {
      es: [
        "Merge a main (PR #39): backend Render y frontend Vercel toman el cambio",
        "Al registrar el retorno en BRL, el valor POS entra en caja (no el total en pesos)",
        "El PDV suena al llegar un pedido del menú digital y otra vez cuando cocina lo marca listo",
      ],
      pt: [
        "Merge em main (PR #39): backend Render e frontend Vercel recebem a mudança",
        "Ao registrar o retorno em BRL, o valor POS entra no caixa (não o total em pesos)",
        "O PDV toca ao chegar um pedido do cardápio digital e de novo quando a cozinha marca pronto",
      ],
    },
  },
  {
    at: "2026-08-20T09:53:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Campana en el PDV al llegar un delivery nuevo y al quedar listo",
      pt: "Sino no PDV ao chegar um delivery novo e ao ficar pronto",
    },
    status: "done",
    details: {
      es: [
        "Cuando un cliente pide por el menú digital, el PDV de esa tienda suena una campana",
        "Vuelve a sonar cuando cocina marca el pedido listo para despachar o retirar",
        "No suena en el cobro local del cajero ni en pedidos de otra tienda",
      ],
      pt: [
        "Quando um cliente pede pelo cardápio digital, o PDV daquela loja toca um sino",
        "Toca de novo quando a cozinha marca o pedido pronto para despachar ou retirar",
        "Não toca no cobrança local do caixa nem em pedidos de outra loja",
      ],
    },
  },
  {
    at: "2026-08-20T09:12:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Cobro del retorno en Siñeriz: el pago en reales ya convierte a caja",
      pt: "Cobrança do retorno em Siñeriz: o pagamento em reais já converte para o caixa",
    },
    status: "done",
    details: {
      es: [
        "Al registrar el pago del motoboy en BRL, el PDV muestra el equivalente en reales (redondeo POS) y ese valor entra en caja",
        "En Ruta / Cobro muestra $U y R$ juntos, iguales al modal de registrar pago",
        "El efectivo recibido se valida en la moneda elegida, no contra el total en pesos",
      ],
      pt: [
        "Ao registrar o pagamento do motoboy em BRL, o PDV mostra o equivalente em reais (arredondamento POS) e esse valor entra no caixa",
        "Em Rota / Cobrança mostra $U e R$ juntos, iguais ao modal de registrar pagamento",
        "O valor recebido em dinheiro é validado na moeda escolhida, não contra o total em pesos",
      ],
    },
  },
  {
    at: "2026-08-19T10:12:00-03:00",
    module: { es: "Auditoría", pt: "Auditoria" },
    moduleHref: "propuestas/auditoria-inventario.html",
    title: {
      es: "Auditoría de inventario de las últimas 3 semanas, publicada en la bitácora",
      pt: "Auditoria de estoque das últimas 3 semanas, publicada na bitácora",
    },
    status: "done",
    details: {
      es: [
        "Consulta de solo lectura a producción: altas, ventas PDV y delivery, y descartes del 29/07 al 19/08",
        "Veredicto: en Sineriz no hubo doble descuento del sistema; el pan (1.411) y la frankfurter cierran con las fichas",
        "Las diferencias vienen de carga operativa (stock tipeado, descarte para deshacer un alta, lote semilla de 461 kg de barbecue)",
      ],
      pt: [
        "Consulta somente leitura na produção: entradas, vendas PDV e delivery, e descartes de 29/07 a 19/08",
        "Veredito: em Sineriz não houve desconto duplo do sistema; o pão (1.411) e a frankfurter fecham com as fichas",
        "As diferenças vêm de carga operacional (estoque digitado, descarte para desfazer uma alta, lote semente de 461 kg de barbecue)",
      ],
    },
    link: {
      href: "propuestas/auditoria-inventario.html#2026-08-19-3semanas",
      label: {
        es: "Ver informe de auditoría",
        pt: "Ver relatório de auditoria",
      },
    },
  },
  {
    at: "2026-08-19T10:06:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Los productos No disponibles ya no se muestran en delivery",
      pt: "Os produtos Não disponíveis já não aparecem no delivery",
    },
    status: "done",
    details: {
      es: [
        "En SuperAdmin → Landing, al marcar un producto como No disponible deja de verse en /delivery y /delivery/pedir",
        "Si era el único de su categoría, el chip de esa categoría también desaparece",
        "En SuperAdmin y en el PDV el producto sigue visible para poder reactivarlo"
      ],
      pt: [
        "Em SuperAdmin → Landing, ao marcar um produto como Não disponível ele some de /delivery e /delivery/pedir",
        "Se era o único da categoria, o chip dessa categoria também desaparece",
        "No SuperAdmin e no PDV o produto continua visível para poder reativá-lo"
      ],
    },
  },
  {
    at: "2026-08-19T09:54:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Las secciones de edición de la landing Delivery se pueden plegar",
      pt: "As seções de edição da landing Delivery podem ser recolhidas",
    },
    status: "done",
    details: {
      es: [
        "En SuperAdmin → Delivery → Landing, cada tarjeta (Header, Hero, perfil, categorías, productos, etc.) arranca cerrada",
        "Se abre o cierra con el título; Restaurar y Guardar siguen visibles sin abrir la sección",
        "Si hay cambios sin guardar, el borde ámbar y un punto se ven aunque esté plegada"
      ],
      pt: [
        "Em SuperAdmin → Delivery → Landing, cada cartão (Header, Hero, perfil, categorias, produtos, etc.) começa fechado",
        "Abre ou fecha pelo título; Restaurar e Salvar continuam visíveis sem abrir a seção",
        "Se houver alterações sem salvar, a borda âmbar e um ponto aparecem mesmo recolhida"
      ],
    },
  },
  {
    at: "2026-08-19T09:16:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Cancelar pedidos y login sin scroll ya están en producción",
      pt: "Cancelar pedidos e login sem rolagem já estão em produção",
    },
    status: "done",
    details: {
      es: [
        "Merge a main (PR #38): Vercel (PDV) y Render (API) publican cancelar pedido y el login a pantalla completa",
        "En el tablero de delivery se puede cancelar un pedido activo; cocina y motoboy se actualizan al instante",
        "PagBank no se tocó en este pase: el cobro online sigue como estaba"
      ],
      pt: [
        "Merge em main (PR #38): Vercel (PDV) e Render (API) publicam cancelar pedido e o login em tela cheia",
        "No quadro de delivery dá para cancelar um pedido ativo; cozinha e motoboy atualizam na hora",
        "PagBank não entrou neste deploy: a cobrança online continua como estava"
      ],
    },
  },
  {
    at: "2026-08-19T08:50:00-03:00",
    module: { es: "Login", pt: "Login" },
    moduleHref: "index.html",
    title: {
      es: "Nuevo subtítulo del login: administración, gestión, PDV, cocina y delivery",
      pt: "Novo subtítulo do login: administração, gestão, PDV, cozinha e delivery",
    },
    status: "done",
    details: {
      es: [
        "Reemplaza «Gestión completa para tu supertienda de hotdogs»",
        "El texto queda en español y portugués, en mayúsculas como el resto del login"
      ],
      pt: [
        "Substitui «Gestão completa para sua superloja de hotdogs»",
        "O texto fica em espanhol e português, em maiúsculas como o resto do login"
      ],
    },
  },
  {
    at: "2026-08-19T08:42:00-03:00",
    module: { es: "Login", pt: "Login" },
    moduleHref: "index.html",
    title: {
      es: "La pantalla de acceso cabe en el viewport, sin barra de scroll",
      pt: "A tela de acesso cabe no viewport, sem barra de rolagem",
    },
    status: "done",
    details: {
      es: [
        "El login ocupa exactamente la altura de la ventana (sin scroll de página)",
        "La tarjeta se estira al espacio disponible y el logo ya no empuja el contenido hacia abajo",
        "Botones de tipo de acceso más compactos para que entren en laptops y pantallas chicas"
      ],
      pt: [
        "O login ocupa exatamente a altura da janela (sem rolagem da página)",
        "O cartão estica no espaço disponível e o logo deixa de empurrar o conteúdo para baixo",
        "Botões de tipo de acesso mais compactos para caber em laptops e telas menores"
      ],
    },
  },
  {
    at: "2026-08-19T08:34:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Ya se pueden cancelar pedidos desde el tablero de delivery",
      pt: "Já é possível cancelar pedidos no quadro de delivery",
    },
    status: "done",
    details: {
      es: [
        "En el detalle del pedido hay un botón claro «Cancelar pedido» (PDV Delivery y SuperAdmin Pedidos)",
        "Cocina saca el pedido al instante y el motoboy deja de verlo si ya había salido",
        "Se pide confirmación y un motivo opcional; si estaba pagado online, avisa que el reembolso es aparte"
      ],
      pt: [
        "No detalhe do pedido há um botão claro «Cancelar pedido» (PDV Delivery e SuperAdmin Pedidos)",
        "A cozinha tira o pedido na hora e o motoboy deixa de vê-lo se já tinha saído",
        "Pede confirmação e um motivo opcional; se estava pago online, avisa que o reembolso é à parte"
      ],
    },
  },
  {
    at: "2026-08-13T19:18:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Despacho antes del cobro ya está en producción",
      pt: "Despacho antes da cobrança já está em produção",
    },
    status: "done",
    details: {
      es: [
        "Merge a main (PR #37): Vercel (PDV) y Render (API) despliegan el flujo nuevo",
        "El motoboy sale al pedido listo; el cajero cobra efectivo, PIX o máquina cuando vuelve",
        "Tablero en 3 columnas: producción, listos y en ruta / cobro"
      ],
      pt: [
        "Merge em main (PR #37): Vercel (PDV) e Render (API) publicam o fluxo novo",
        "O motoboy sai com o pedido pronto; o caixa cobra dinheiro, PIX ou máquina na volta",
        "Quadro em 3 colunas: produção, prontos e em rota / cobrança"
      ],
    },
  },
  {
    at: "2026-08-13T19:00:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Se quitó la columna En análisis del tablero de delivery",
      pt: "Removeu-se a coluna Em análise do quadro de delivery",
    },
    status: "done",
    details: {
      es: [
        "PDV (Delivery) y SuperAdmin (Pedidos) quedan en 3 columnas: producción, listos y en ruta / cobro",
        "Los pedidos nuevos entran directo a producción, sin paso de revisión",
        "Los tiempos de mostrador y delivery siguen editables arriba del tablero"
      ],
      pt: [
        "PDV (Delivery) e SuperAdmin (Pedidos) ficam em 3 colunas: produção, prontos e em rota / cobrança",
        "Pedidos novos entram direto em produção, sem passo de revisão",
        "Os tempos de balcão e delivery continuam editáveis acima do quadro"
      ],
    },
  },
  {
    at: "2026-08-13T18:55:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Registrar pago del retorno aunque el pedido no sea web delivery",
      pt: "Registrar pagamento do retorno mesmo se o pedido não for web delivery",
    },
    status: "done",
    details: {
      es: [
        "Ya no bloquea con «Solo pedidos web delivery pueden liquidarse en el PDV»",
        "Se puede cobrar efectivo, PIX o máquina al volver el motoboy, venga el pedido del menú o del PDV",
        "No hace falta que el motoboy haya marcado entregue en la app"
      ],
      pt: [
        "Já não bloqueia com «Solo pedidos web delivery pueden liquidarse en el PDV»",
        "Dá para cobrar dinheiro, PIX ou máquina na volta do motoboy, venha o pedido do cardápio ou do PDV",
        "Não precisa o motoboy ter marcado entregue no app"
      ],
    },
  },
  {
    at: "2026-08-13T18:52:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Modal de despacho horizontal: motoboys a la izquierda, botones a la derecha",
      pt: "Modal de despacho horizontal: motoboys à esquerda, botões à direita",
    },
    status: "done",
    details: {
      es: [
        "La lista de motoboys queda a la izquierda y se puede scrollear completa",
        "Dar salida y Cancelar quedan fijos a la derecha, siempre visibles"
      ],
      pt: [
        "A lista de motoboys fica à esquerda e pode ser rolada por completo",
        "Dar saída e Cancelar ficam fixos à direita, sempre visíveis"
      ],
    },
  },
  {
    at: "2026-08-13T18:50:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Al despachar se elige el motoboy de la lista",
      pt: "Ao despachar escolhe-se o motoboy da lista",
    },
    status: "done",
    details: {
      es: [
        "Despachar ya no sale solo: abre la lista de motoboys (nombre y celular)",
        "El cajero elige quién lleva el pedido y confirma Dar salida",
        "Si no hay motoboys cargados, avisa y lleva a la pestaña Motoboys"
      ],
      pt: [
        "Despachar já não sai sozinho: abre a lista de motoboys (nome e celular)",
        "O caixa escolhe quem leva o pedido e confirma Dar saída",
        "Se não houver motoboys cadastrados, avisa e leva à aba Motoboys"
      ],
    },
  },
  {
    at: "2026-08-13T18:35:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Despacho del motoboy primero; el cobro queda para el retorno",
      pt: "Despacho do motoboy primeiro; a cobrança fica para o retorno",
    },
    status: "done",
    details: {
      es: [
        "El cajero despacha el pedido listo sin cobrar: el motoboy sale y el cliente ve «en camino»",
        "Cuando el motoboy vuelve, en el PDV (columna En ruta / cobro) se registra efectivo, PIX o máquina",
        "Retirada en mostrador sigue cobrando en el momento; PagBank se confirma en caja al retorno"
      ],
      pt: [
        "O caixa despacha o pedido pronto sem cobrar: o motoboy sai e o cliente vê «a caminho»",
        "Quando o motoboy volta, no PDV (coluna Em rota / cobrança) registra dinheiro, PIX ou máquina",
        "Retirada no balcão continua cobrando na hora; PagBank confirma no caixa no retorno"
      ],
    },
  },
  {
    at: "2026-08-13T18:10:00-03:00",
    module: { es: "SuperAdmin", pt: "SuperAdmin" },
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Fix: el descuento de materia prima queda aislado por tienda",
      pt: "Fix: o desconto de matéria-prima fica isolado por loja",
    },
    status: "done",
    details: {
      es: [
        "Un pedido de Matriz no descuenta stock de Siñeriz (y al revés), aunque el ingrediente se llame igual",
        "Frankfurter ya no toma la salchicha de la otra tienda si falta en la local",
        "Test: pedido Matriz → pedido Siñeriz, cada uno mueve solo su materia prima"
      ],
      pt: [
        "Um pedido da Matriz não desconta estoque do Siñeriz (e vice-versa), mesmo com o mesmo nome de ingrediente",
        "Frankfurter já não pega a salsicha da outra loja se faltar na local",
        "Teste: pedido Matriz → pedido Siñeriz, cada um move só a sua matéria-prima"
      ],
    },
  },
  {
    at: "2026-08-13T17:56:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "Fix: pedidos delivery de Matriz ya no aparecen en la cocina de Siñeriz",
      pt: "Fix: pedidos delivery da Matriz não aparecem mais na cozinha do Siñeriz",
    },
    status: "done",
    details: {
      es: [
        "El KDS de Siñeriz metía pedidos de Matriz cuando PagBank u otro update llegaba por WebSocket",
        "Kitchen ahora ignora (y saca) cualquier pedido que no sea de su tienda",
        "El backend emite new-order a la sala kitchen:matriz / kitchen:sineriz"
      ],
      pt: [
        "O KDS do Siñeriz inseria pedidos da Matriz quando PagBank ou outro update chegava por WebSocket",
        "Kitchen agora ignora (e remove) qualquer pedido que não seja da sua loja",
        "O backend emite new-order para a sala kitchen:matriz / kitchen:sineriz"
      ],
    },
  },
  {
    at: "2026-08-12T19:05:00-03:00",
    module: { es: "Login", pt: "Login" },
    moduleHref: "index.html",
    title: {
      es: "Fix: tildes y ç rotos en portugués en producción",
      pt: "Fix: acentos e ç quebrados no português em produção",
    },
    status: "done",
    details: {
      es: [
        "pt.json tenía el texto UTF-8 guardado mal varias veces (Administração se veía como ADMINISTRAÃ§Ã£O)",
        "El español no se tocaba: por eso en local (idioma ES) se veía bien y en producción (PT por defecto) no",
        "Se restauró el portugués y un test evita que vuelva a commitearse mojibake"
      ],
      pt: [
        "pt.json tinha o texto UTF-8 gravado errado várias vezes (Administração aparecia como ADMINISTRAÃ§Ã£O)",
        "O espanhol não foi afetado: por isso no local (idioma ES) via-se bem e em produção (PT padrão) não",
        "Português restaurado e um teste evita que o mojibake volte a ser commitado"
      ],
    },
  },
  {
    at: "2026-08-12T11:43:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Fix: no re-liquidar pedidos ya despachados en el tablero",
      pt: "Fix: não re-liquidar pedidos já despachados no painel",
    },
    status: "done",
    details: {
      es: [
        "Pedidos ya liquidados/despachados muestran En ruta / Ya liquidado en lugar de Finalizar",
        "Backend idempotente al reintentar settle (sin error El pedido ya fue liquidado)",
        "Guardas en PDV para no abrir de nuevo el cobro de un pedido cerrado"
      ],
      pt: [
        "Pedidos já liquidados/despachados mostram Em rota / Já liquidado no lugar de Finalizar",
        "Backend idempotente ao retentar settle (sem erro El pedido ya fue liquidado)",
        "Guards no PDV para não reabrir cobrança de pedido já fechado"
      ],
    },
  },
  {
    at: "2026-08-12T11:20:00-03:00",
    module: { es: "Delivery", pt: "Delivery" },
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Tablero de pedidos estilo Anota AI en PDV y SuperAdmin",
      pt: "Painel de pedidos estilo Anota AI no PDV e SuperAdmin",
    },
    status: "done",
    details: {
      es: [
        "Kanban Em análise / Em produção / Prontos para entrega con tarjetas detalladas",
        "Modal de detalle completo al clic (cliente, entrega, pago, origen, NF, ítems, taxa)",
        "Misma UI en botón Delivery del PDV (pestaña Pedidos) y en /superadmin/delivery",
        "Tiempos balcão/delivery editables y auto-aceptar pedidos entrantes"
      ],
      pt: [
        "Kanban Em análise / Em produção / Prontos para entrega com cartões detalhados",
        "Modal de detalhe completo ao clicar (cliente, entrega, pagamento, origem, NF, itens, taxa)",
        "Mesma UI no botão Delivery do PDV (aba Pedidos) e em /superadmin/delivery",
        "Tempos balcão/delivery editáveis e aceite automático de pedidos entrantes"
      ],
    },
  },
  {
    at: "2026-08-08T15:55:00-03:00",
    module: { es: "Capacitación", pt: "Capacitação" },
    moduleHref: "propuestas/capacitacion.html",
    title: {
      es: "Propuesta: capacitación gamificada para colaboradores",
      pt: "Proposta: capacitação gamificada para colaboradores",
    },
    status: "proposal",
    details: {
      es: [
        "Plataforma con login, pruebas de procesos y resultados inmediatos",
        "Evolución por funcionario y plan de carrera en la empresa",
        "Integración de pruebas Zona de Desarrollo de Genialidad (ZDG)"
      ],
      pt: [
        "Plataforma com login, provas de processos e resultados imediatos",
        "Evolução por funcionário e plano de carreira na empresa",
        "Integração de provas Zona de Desenvolvimento de Genialidade (ZDG)"
      ],
    },
  },
  {
    at: "2026-08-08T15:46:00-03:00",
    module: { es: "Bitácora", pt: "Bitácora" },
    moduleHref: "index.html",
    title: {
      es: "Mismo formato de Resumen en todos los módulos",
      pt: "Mesmo formato de Resumo em todos os módulos",
    },
    status: "done",
    details: {
      es: [
        "PDV, SuperAdmin, KDS - Kitchen, Delivery y Caja usan el feed cronológico",
        "Cada frente filtra solo sus implementaciones, de más reciente a más antigua"
      ],
      pt: [
        "PDV, SuperAdmin, KDS - Kitchen, Delivery e Caixa usam o feed cronológico",
        "Cada frente filtra só as suas implementações, da mais recente à mais antiga"
      ],
    },
  },
  {
    at: "2026-08-08T15:26:00-03:00",
    module: { es: "Bitácora", pt: "Bitácora" },
    moduleHref: "index.html",
    title: {
      es: "Renombrar Kitchen a KDS - Kitchen",
      pt: "Renomear Kitchen para KDS - Kitchen",
    },
    status: "done",
    details: {
      es: [
        "Menú lateral y enlaces de módulo usan KDS - Kitchen",
        "Título y barra de la página de detalle actualizados"
      ],
      pt: [
        "Menu lateral e links de módulo usam KDS - Kitchen",
        "Título e barra da página de detalhe atualizados"
      ],
    },
  },
  {
    at: "2026-08-08T13:54:00-03:00",
    module: { es: "Bitácora", pt: "Bitácora" },
    moduleHref: "index.html",
    title: {
      es: "Selector de idioma ES / PT en toda la bitácora",
      pt: "Seletor de idioma ES / PT em toda a bitácora",
    },
    status: "done",
    details: {
      es: [
        "Botón ES/PT en el menú lateral (también con menú colapsado)",
        "Traducción de navegación, badges, footers y páginas de detalle",
        "Preferencia guardada en el navegador y aplicada al feed cronológico"
      ],
      pt: [
        "Botão ES/PT no menu lateral (também com menu recolhido)",
        "Tradução da navegação, badges, footers e páginas de detalhe",
        "Preferência salva no navegador e aplicada ao feed cronológico"
      ],
    },
  },
  {
    at: "2026-08-08T13:45:00-03:00",
    module: { es: "Caja", pt: "Caixa" },
    moduleHref: "propuestas/caja.html",
    title: {
      es: "Imprimir sangría y reforço al registrarlos",
      pt: "Imprimir sangria e reforço ao registrá-los",
    },
    status: "done",
    details: {
      es: [
        "Al registrar sangría o reforço se imprime ticket ESC/POS en el puente de la tienda",
        "Ticket con turno, atendente, fecha/hora, valor, obs, saldo y firma",
        "Test de formato en receipt-printer-bridge"
      ],
      pt: [
        "Ao registrar sangria ou reforço imprime ticket ESC/POS na ponte da loja",
        "Ticket com turno, atendente, data/hora, valor, obs, saldo e assinatura",
        "Teste de formato no receipt-printer-bridge"
      ],
    },
  },
  {
    at: "2026-08-08T12:20:00-03:00",
    module: "PDV",
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "UI del sistema en mayúsculas",
      pt: "UI do sistema em maiúsculas",
    },
    status: "done",
    details: {
      es: [
        "Labels, botones y copy de UI en mayúsculas",
        "Inputs, contraseñas y PIN conservan el casing real del usuario",
        "Clase preserve-case en login, usuarios y entregadores"
      ],
      pt: [
        "Labels, botões e copy da UI em maiúsculas",
        "Inputs, senhas e PIN conservam o casing real do usuário",
        "Classe preserve-case no login, usuários e entregadores"
      ],
    },
  },
  {
    at: "2026-08-06T18:10:00-03:00",
    module: "Delivery",
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Fix banner de pedido en curso en la landing",
      pt: "Fix do banner de pedido em andamento na landing",
    },
    status: "done",
    details: {
      es: [
        "El banner ya no empuja la topbar ni deja franja cream sin rojo",
        "Banner fijo dentro del hero, debajo de la topbar"
      ],
      pt: [
        "O banner não empurra mais a topbar nem deixa faixa cream sem vermelho",
        "Banner fixo dentro do hero, abaixo da topbar"
      ],
    },
  },
  {
    at: "2026-08-06T17:30:00-03:00",
    module: "SuperAdmin",
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Tasa de cambio BRL→UYU por tienda",
      pt: "Taxa de câmbio BRL→UYU por loja",
    },
    status: "done",
    details: {
      es: [
        "Setting independiente por tienda con fallback global",
        "Usada en PDV, delivery, caja, PagBank y desktop"
      ],
      pt: [
        "Setting independente por loja com fallback global",
        "Usada no PDV, delivery, caixa, PagBank e desktop"
      ],
    },
  },
  {
    at: "2026-08-06T16:40:00-03:00",
    module: "Delivery",
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Retirada en mostrador + plataforma entregadores",
      pt: "Retirada no balcão + plataforma entregadores",
    },
    status: "done",
    details: {
      es: [
        "Pedidos listos van al botón Delivery del PDV (badge + parpadeo)",
        "Login entregadores con celular + PIN; layout motoboys en 2 columnas",
        "PIN visible al editar; backfill de PINs legibles"
      ],
      pt: [
        "Pedidos prontos vão ao botão Delivery do PDV (badge + pisca)",
        "Login entregadores com celular + PIN; layout motoboys em 2 colunas",
        "PIN visível ao editar; backfill de PINs legíveis"
      ],
    },
  },
  {
    at: "2026-08-06T15:00:00-03:00",
    module: { es: "Sistema", pt: "Sistema" },
    moduleHref: "index.html",
    title: {
      es: "Pase Matriz: SuperAdmin, POS y KDS - Kitchen alineados",
      pt: "Passe Matriz: SuperAdmin, POS e KDS - Kitchen alinhados",
    },
    status: "done",
    details: {
      es: [
        "Catálogo y costos Matriz en R$; carrito dual R$ + $U",
        "KDS - Kitchen: pager solo en Matriz; cancel remueve del KDS",
        "Aislamiento de materia prima Matriz vs Siñeriz"
      ],
      pt: [
        "Catálogo e custos Matriz em R$; carrinho dual R$ + $U",
        "KDS - Kitchen: pager só na Matriz; cancel remove do KDS",
        "Isolamento de matéria-prima Matriz vs Siñeriz"
      ],
    },
  },
  {
    at: "2026-08-06T11:20:00-03:00",
    module: "Delivery",
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Rastreo de pedido no entregado desde el portal",
      pt: "Rastreio de pedido não entregue pelo portal",
    },
    status: "done",
    details: {
      es: [
        "Sección Pedidos en curso en /portal con botón Rastrear",
        "Reabrir monitoreo con ?track= y persistencia local",
        "Normalización de celular en backend para el lookup"
      ],
      pt: [
        "Seção Pedidos em andamento em /portal com botão Rastrear",
        "Reabrir monitoramento com ?track= e persistência local",
        "Normalização de celular no backend para o lookup"
      ],
    },
  },
  {
    at: "2026-08-06T10:00:00-03:00",
    module: "Delivery",
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Ticket conferencia Siñeriz en pesos ($U)",
      pt: "Ticket conferência Siñeriz em pesos ($U)",
    },
    status: "done",
    details: {
      es: [
        "Print al ingresar pedido delivery; sin ingreso a caja hasta liquidar en PDV",
        "Moneda nativa por tienda en el relay de impresión"
      ],
      pt: [
        "Print ao entrar pedido delivery; sem entrada em caixa até liquidar no PDV",
        "Moeda nativa por loja no relay de impressão"
      ],
    },
  },
  {
    at: "2026-08-05T16:30:00-03:00",
    module: "PDV",
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Ajustes delivery en POS y ficha técnica",
      pt: "Ajustes de delivery no POS e ficha técnica",
    },
    status: "done",
    details: {
      es: [
        "Reducir panel delivery en Dashboard; fix botón agregar al carrito",
        "Salida de materia prima en tab distinto",
        "Ingredientes nuevos visibles en flujo POS; carga ficha técnica",
        "Cancelar pedido enviado al KDS; encuadrar imágenes delivery"
      ],
      pt: [
        "Reduzir painel delivery no Dashboard; fix botão adicionar ao carrinho",
        "Saída de matéria-prima em aba distinta",
        "Ingredientes novos visíveis no fluxo POS; carga da ficha técnica",
        "Cancelar pedido enviado ao KDS; enquadrar imagens delivery"
      ],
    },
  },
  {
    at: "2026-08-04T15:00:00-03:00",
    module: { es: "Caja", pt: "Caixa" },
    moduleHref: "propuestas/caja.html",
    title: {
      es: "PDF de cierre de caja + código de proveedor",
      pt: "PDF de fechamento de caixa + código de fornecedor",
    },
    status: "done",
    details: {
      es: [
        "Botón para salvar y descargar PDF del cierre",
        "Proveedores con código automático vinculable a NF y materia prima"
      ],
      pt: [
        "Botão para salvar e baixar PDF do fechamento",
        "Fornecedores com código automático vinculável a NF e matéria-prima"
      ],
    },
  },
  {
    at: "2026-08-01T14:00:00-03:00",
    module: "SuperAdmin",
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Nota fiscal vinculada a stock",
      pt: "Nota fiscal vinculada ao estoque",
    },
    status: "done",
    details: {
      es: [
        "Relación NF ↔ stock al registrar movimientos de compra"
      ],
      pt: [
        "Relação NF ↔ estoque ao registrar movimentos de compra"
      ],
    },
  },
  {
    at: "2026-07-30T12:00:00-03:00",
    module: "SuperAdmin",
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Corrección de descartes e historial de stock",
      pt: "Correção de descartes e histórico de estoque",
    },
    status: "done",
    details: {
      es: [
        "Al agregar stock, valores negativos pasan a la cantidad ingresada",
        "Historial de alteraciones alineado con el movimiento real"
      ],
      pt: [
        "Ao adicionar estoque, valores negativos passam à quantidade informada",
        "Histórico de alterações alinhado ao movimento real"
      ],
    },
  },
  {
    at: "2026-07-08T11:00:00-03:00",
    module: "Desktop",
    moduleHref: "index.html",
    title: {
      es: "Migración a Electron + TypeScript",
      pt: "Migração para Electron + TypeScript",
    },
    status: "done",
    details: {
      es: [
        "App desktop local para operación de tienda"
      ],
      pt: [
        "App desktop local para operação da loja"
      ],
    },
  },
  {
    at: "2026-07-02T16:00:00-03:00",
    module: "Delivery",
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Portal de cliente, cashback y entrega en mostrador",
      pt: "Portal do cliente, cashback e entrega no balcão",
    },
    status: "done",
    details: {
      es: [
        "Login sin pedido obligatorio; historial y edición de datos",
        "Notas antes de confirmar; entrega no balcão desde delivery",
        "Asistente IA en SuperAdmin (intérprete y proyección)"
      ],
      pt: [
        "Login sem pedido obrigatório; histórico e edição de dados",
        "Notas antes de confirmar; entrega no balcão pelo delivery",
        "Assistente IA no SuperAdmin (intérprete e projeção)"
      ],
    },
  },
  {
    at: "2026-06-27T14:00:00-03:00",
    module: "Delivery",
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Landing y flujo de pedido online",
      pt: "Landing e fluxo de pedido online",
    },
    status: "done",
    details: {
      es: [
        "Landing idéntica a danishotdog; flujo de dogs, extras y upsell «Pide también»",
        "Layout de productos; conteo de extras; Instagram post manual"
      ],
      pt: [
        "Landing idêntica ao danishotdog; fluxo de dogs, extras e upsell «Pide también»",
        "Layout de produtos; contagem de extras; Instagram post manual"
      ],
    },
  },
  {
    at: "2026-06-27T12:00:00-03:00",
    module: { es: "Caja", pt: "Caixa" },
    moduleHref: "propuestas/caja.html",
    title: {
      es: "Reforço y nomenclatura dual de fechamento",
      pt: "Reforço e nomenclatura dual de fechamento",
    },
    status: "done",
    details: {
      es: [
        "Botón Reforço en PDV",
        "Cierre: totales R$ / $ / cartões+PIX, sangrías, reforços, troco inicial, crédito correntista",
        "Test completo del sistema; refactor SuperAdminDashboard compilando"
      ],
      pt: [
        "Botão Reforço no PDV",
        "Fechamento: totais R$ / $ / cartões+PIX, sangrias, reforços, troco inicial, crédito correntista",
        "Teste completo do sistema; refactor SuperAdminDashboard compilando"
      ],
    },
  },
  {
    at: "2026-06-16T18:00:00-03:00",
    module: "SuperAdmin",
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Pendiente: editar valores de Relatorio de contas por mes",
      pt: "Pendente: editar valores do Relatório de contas por mês",
    },
    status: "progress",
    details: {
      es: [
        "Pantalla debe mostrar el mes actual",
        "Al marcar un mes como pago no debe marcar los demás",
        "Nomenclatura: venta total en reales/pesos/tarjetas; troco inicial en vez de reforços mezclados"
      ],
      pt: [
        "Tela deve mostrar o mês atual",
        "Ao marcar um mês como pago não deve marcar os demais",
        "Nomenclatura: venda total em reais/pesos/cartões; troco inicial em vez de reforços misturados"
      ],
    },
  },
  {
    at: "2026-06-16T16:00:00-03:00",
    module: "PDV",
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Split pay, movimientos de caja e historial de pedidos",
      pt: "Split pay, movimentos de caixa e histórico de pedidos",
    },
    status: "done",
    details: {
      es: [
        "PIX siempre en reales (conversión); Siñeriz permite split pesos + reales",
        "Comandas: número de pedido alineado con KDS",
        "Movimientos: cash, card y PIX; opción de cambiar forma de pago",
        "Carrito muestra ítems que el cliente no quiere; historial completo (pager, delivery, dirección)",
        "Cancelación con justificación remueve del KDS; descuentos correctos en impresión",
        "Reinicio de numeración de pedidos a las 00:00 (no a las 21:00)",
        "Layout delivery tipo danishotdog.vercel; clases en sidebar; animación al agregar al carrito",
        "Bonificaciones: botón para abonar deuda + historial imprimible con filtro de fechas"
      ],
      pt: [
        "PIX sempre em reais (conversão); Siñeriz permite split pesos + reais",
        "Comandas: número do pedido alinhado com KDS",
        "Movimentos: cash, card e PIX; opção de mudar forma de pagamento",
        "Carrinho mostra itens que o cliente não quer; histórico completo (pager, delivery, endereço)",
        "Cancelamento com justificativa remove do KDS; descontos corretos na impressão",
        "Reinício da numeração de pedidos às 00:00 (não às 21:00)",
        "Layout delivery tipo danishotdog.vercel; classes na sidebar; animação ao adicionar ao carrinho",
        "Bonificações: botão para abater dívida + histórico imprimível com filtro de datas"
      ],
    },
  },
  {
    at: "2026-06-10T12:00:00-03:00",
    module: "Delivery",
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Pendiente: campos obligatorios y flujo editable del menú delivery",
      pt: "Pendente: campos obrigatórios e fluxo editável do menu delivery",
    },
    status: "progress",
    details: {
      es: [
        "Número de casa como campo aparte y obligatorio (además de nome, celular, rua)",
        "Flujo: elegir tienda → más pedidos / clases / combos editables desde SuperAdmin → Delivery",
        "Corregir costo mostrado en ítems (ej. capuccino)"
      ],
      pt: [
        "Número da casa como campo separado e obrigatório (além de nome, celular, rua)",
        "Fluxo: escolher loja → mais pedidos / classes / combos editáveis no SuperAdmin → Delivery",
        "Corrigir custo exibido em itens (ex. capuccino)"
      ],
    },
  },
  {
    at: "2026-06-09T14:00:00-03:00",
    module: "SuperAdmin",
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Auditoría de ventas: tortas pedidas vs marcadas",
      pt: "Auditoria de vendas: tortas pedidas vs marcadas",
    },
    status: "done",
    details: {
      es: [
        "Revisión mié–dom: 171 pedidas vs 142 marcadas — ajuste de conteo en sistema"
      ],
      pt: [
        "Revisão qua–dom: 171 pedidas vs 142 marcadas — ajuste de contagem no sistema"
      ],
    },
  },
  {
    at: "2026-06-02T15:00:00-03:00",
    module: "PDV",
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Combos, persistencia y sangrías en cierre",
      pt: "Combos, persistência e sangrias no fechamento",
    },
    status: "done",
    details: {
      es: [
        "Precio de dog suelto ya no hereda precio de combo previo",
        "Combos creados persisten tras refrescar",
        "Sangrías incluidas en operaciones y cierre de caja"
      ],
      pt: [
        "Preço do dog avulso não herda mais preço de combo anterior",
        "Combos criados persistem após atualizar",
        "Sangrias incluídas nas operações e no fechamento de caixa"
      ],
    },
  },
  {
    at: "2026-05-29T14:00:00-03:00",
    module: "Delivery",
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Delivery operativo + editar/eliminar motoboys",
      pt: "Delivery operacional + editar/excluir motoboys",
    },
    status: "done",
    details: {
      es: [
        "Delivery en funcionamiento",
        "Alta, edición y baja de motoboys"
      ],
      pt: [
        "Delivery em funcionamento",
        "Alta, edição e exclusão de motoboys"
      ],
    },
  },
  {
    at: "2026-05-27T14:00:00-03:00",
    module: "SuperAdmin",
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Auditoría exhaustiva de Materia prima",
      pt: "Auditoria exaustiva de Matéria-prima",
    },
    status: "done",
    details: {
      es: [
        "Revisión, corrección e implementación de acciones exhaustivas en MP"
      ],
      pt: [
        "Revisão, correção e implementação de ações exaustivas em MP"
      ],
    },
  },
  {
    at: "2026-05-26T12:00:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "Imprimir al cancelar pedido",
      pt: "Imprimir ao cancelar pedido",
    },
    status: "done",
    details: {
      es: [
        "Impresión de comprobante cuando se cancela un pedido"
      ],
      pt: [
        "Impressão de comprovante quando um pedido é cancelado"
      ],
    },
  },
  {
    at: "2026-05-24T16:00:00-03:00",
    module: "PDV",
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Impresora por tienda, combos en flujo y password colaboradores",
      pt: "Impressora por loja, combos no fluxo e senha de colaboradores",
    },
    status: "done",
    details: {
      es: [
        "Cierre en Matriz ya no imprime en Siñeriz; impresora de producción operativa",
        "SuperAdmin puede ver contraseña de colaboradores",
        "Combo con dog abre flujo de ingredientes del hotdog"
      ],
      pt: [
        "Fechamento na Matriz não imprime mais em Siñeriz; impressora de produção operacional",
        "SuperAdmin pode ver senha de colaboradores",
        "Combo com dog abre fluxo de ingredientes do hotdog"
      ],
    },
  },
  {
    at: "2026-05-24T12:00:00-03:00",
    module: "PDV",
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Pendiente: elegir gaseosa normal/zero en Dashboard",
      pt: "Pendente: escolher refrigerante normal/zero no Dashboard",
    },
    status: "proposal",
    details: {
      es: [
        "Opción normal o zero y activación para mostrar en el PDV"
      ],
      pt: [
        "Opção normal ou zero e ativação para mostrar no PDV"
      ],
    },
  },
  {
    at: "2026-05-23T14:00:00-03:00",
    module: "SuperAdmin",
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Descarte también en Productos con stock por unidad",
      pt: "Descarte também em Produtos com estoque por unidade",
    },
    status: "done",
    details: {
      es: [
        "Misma mecánica que Materia prima, solo en productos con stock en unidades"
      ],
      pt: [
        "Mesma mecânica da Matéria-prima, só em produtos com estoque em unidades"
      ],
    },
  },
  {
    at: "2026-05-22T14:00:00-03:00",
    module: "PDV",
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Nº de pedido en ticket y redondeo de precios",
      pt: "Nº do pedido no ticket e arredondamento de preços",
    },
    status: "done",
    details: {
      es: [
        "Número de pedido aparece en el ticket impreso",
        "Redondeo corregido (ej. 108 → 110 cuando corresponde)"
      ],
      pt: [
        "Número do pedido aparece no ticket impresso",
        "Arredondamento corrigido (ex. 108 → 110 quando corresponde)"
      ],
    },
  },
  {
    at: "2026-05-19T16:00:00-03:00",
    module: "PDV",
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Flujo POS editable por producto + aislamiento Matriz/Siñeriz",
      pt: "Fluxo POS editável por produto + isolamento Matriz/Siñeriz",
    },
    status: "done",
    details: {
      es: [
        "Cada paso del flujo se abre y edita por producto",
        "Productos de Matriz ya no aparecen en Siñeriz",
        "Descarte en Materia prima: día/hora, motivo y gramos"
      ],
      pt: [
        "Cada passo do fluxo abre e edita por produto",
        "Produtos da Matriz não aparecem mais em Siñeriz",
        "Descarte em Matéria-prima: dia/hora, motivo e gramas"
      ],
    },
  },
  {
    at: "2026-05-19T12:00:00-03:00",
    module: "Delivery",
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Pendiente: editar precios del menú digital (plataformas)",
      pt: "Pendente: editar preços do cardápio digital (plataformas)",
    },
    status: "progress",
    details: {
      es: [
        "Valores de plataformas de delivery distintos al catálogo interno"
      ],
      pt: [
        "Valores das plataformas de delivery diferentes do catálogo interno"
      ],
    },
  },
  {
    at: "2026-05-16T14:00:00-03:00",
    module: "Delivery",
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Listos para entregar: solo delivery (PDV + página Delivery)",
      pt: "Prontos para entregar: só delivery (PDV + página Delivery)",
    },
    status: "done",
    details: {
      es: [
        "Solo pedidos marcados delivery en Dashboard o creados desde Delivery",
        "No se listan todos los productos de cocina"
      ],
      pt: [
        "Só pedidos marcados delivery no Dashboard ou criados pelo Delivery",
        "Não se listam todos os produtos da cozinha"
      ],
    },
  },
  {
    at: "2026-05-15T14:00:00-03:00",
    module: "Delivery",
    moduleHref: "propuestas/delivery.html",
    title: {
      es: "Board Delivery tipo Anota.ai con volver al SuperAdmin",
      pt: "Board Delivery tipo Anota.ai com voltar ao SuperAdmin",
    },
    status: "done",
    details: {
      es: [
        "Control detallado de pedidos en salida a delivery",
        "Página propia con botón volver al header SuperAdmin"
      ],
      pt: [
        "Controle detalhado de pedidos em saída para delivery",
        "Página própria com botão voltar ao header SuperAdmin"
      ],
    },
  },
  {
    at: "2026-05-14T16:00:00-03:00",
    module: { es: "Caja", pt: "Caixa" },
    moduleHref: "propuestas/caja.html",
    title: {
      es: "Turno de caja: comandas, sangrías, movimientos y auditoría",
      pt: "Turno de caixa: comandas, sangrias, movimentos e auditoria",
    },
    status: "done",
    details: {
      es: [
        "Comandas: ítems vendidos y a qué corresponden los valores",
        "Venta: troco inicial del día + sangrías",
        "Movimientos: forma de pago, pedido y observaciones de impresión",
        "Auditoría: espacio de observaciones antes de marcar auditado"
      ],
      pt: [
        "Comandas: itens vendidos e a que correspondem os valores",
        "Venda: troco inicial do dia + sangrias",
        "Movimentos: forma de pagamento, pedido e observações da impressão",
        "Auditoria: espaço de observações antes de marcar auditado"
      ],
    },
  },
  {
    at: "2026-05-14T14:00:00-03:00",
    module: "SuperAdmin",
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Ítems intermediarios, Usos y consumos y gráfica de MP",
      pt: "Itens intermediários, Usos e consumos e gráfica de MP",
    },
    status: "done",
    details: {
      es: [
        "Pestaña Ítems intermediarios con ficha técnica propia; al vender se debitan componentes",
        "Pestaña Usos y consumos (limpieza, vasos, etc.) con costo de última compra",
        "Gráfica de materias primas consumidas"
      ],
      pt: [
        "Aba Itens intermediários com ficha técnica própria; ao vender debitam-se componentes",
        "Aba Usos e consumos (limpeza, copos, etc.) com custo da última compra",
        "Gráfica de matérias-primas consumidas"
      ],
    },
  },
  {
    at: "2026-05-12T15:00:00-03:00",
    module: "SuperAdmin",
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Ficha técnica: valores al crear compuesto + drag-and-drop",
      pt: "Ficha técnica: valores ao criar composto + drag-and-drop",
    },
    status: "done",
    details: {
      es: [
        "Producto compuesto entra con valores estipulados al crearse",
        "Ordenar ficha técnica con drag-and-drop",
        "Relatorio de ventas: nomenclatura y totales según moneda vendida (R$ / $U)"
      ],
      pt: [
        "Produto composto entra com valores estipulados ao criar",
        "Ordenar ficha técnica com drag-and-drop",
        "Relatório de vendas: nomenclatura e totais conforme moeda vendida (R$ / $U)"
      ],
    },
  },
  {
    at: "2026-05-12T12:00:00-03:00",
    module: "PDV",
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Pendiente: flujo de venta 100% editable desde caja",
      pt: "Pendente: fluxo de venda 100% editável pela caixa",
    },
    status: "progress",
    details: {
      es: [
        "Alterar el flujo de venta en caja y dejarlo totalmente editable"
      ],
      pt: [
        "Alterar o fluxo de venda no caixa e deixá-lo totalmente editável"
      ],
    },
  },
  {
    at: "2026-05-10T14:00:00-03:00",
    module: "PDV",
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Queijo+batata como extra y maximizar selector de tiendas",
      pt: "Queijo+batata como extra e maximizar seletor de lojas",
    },
    status: "done",
    details: {
      es: [
        "Variación ficha técnica queijo-ralado-batata-palha; opcionales solos, extra combinados",
        "Producto en flujo de caja; selector de tiendas permite maximizar pantalla"
      ],
      pt: [
        "Variação ficha técnica queijo-ralado-batata-palha; opcionais sozinhos, extra combinados",
        "Produto no fluxo de caixa; seletor de lojas permite maximizar tela"
      ],
    },
  },
  {
    at: "2026-05-06T14:00:00-03:00",
    module: "SuperAdmin",
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Relatorio de ventas detallado (variantes, monedas, descuentos)",
      pt: "Relatório de vendas detalhado (variantes, moedas, descontos)",
    },
    status: "done",
    details: {
      es: [
        "Detalle completo de cómo se vendió el producto (sin mayo, con extra, etc.)",
        "Valores vendidos en pesos y en reales",
        "Edición de descuentos de venta ajustada"
      ],
      pt: [
        "Detalhe completo de como o produto foi vendido (sem maionese, com extra, etc.)",
        "Valores vendidos em pesos e em reais",
        "Edição de descontos de venda ajustada"
      ],
    },
  },
  {
    at: "2026-05-04T14:00:00-03:00",
    module: "SuperAdmin",
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Eliminar materia prima y descuento de stock al marcar listo",
      pt: "Excluir matéria-prima e baixa de estoque ao marcar pronto",
    },
    status: "done",
    details: {
      es: [
        "Posibilidad de eliminar materia prima",
        "Valores de MP del producto se descuentan tras venta cuando Kitchen marca listo"
      ],
      pt: [
        "Possibilidade de excluir matéria-prima",
        "Valores de MP do produto são baixados após venda quando Kitchen marca pronto"
      ],
    },
  },
  {
    at: "2026-05-01T14:00:00-03:00",
    module: "SuperAdmin",
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Flujo de pedidos del Dashboard personalizable",
      pt: "Fluxo de pedidos do Dashboard personalizável",
    },
    status: "done",
    details: {
      es: [
        "Desde SuperAdmin se define orden: coberturas, ingredientes, etc.",
        "Flujo totalmente configurable por producto/tienda"
      ],
      pt: [
        "Pelo SuperAdmin define-se a ordem: coberturas, ingredientes, etc.",
        "Fluxo totalmente configurável por produto/loja"
      ],
    },
  },
  {
    at: "2026-04-30T16:00:00-03:00",
    module: { es: "Caja", pt: "Caixa" },
    moduleHref: "propuestas/caja.html",
    title: {
      es: "Apertura de caja en cierre (reales) y pendientes de nomenclatura",
      pt: "Abertura de caixa no fechamento (reais) e pendências de nomenclatura",
    },
    status: "done",
    details: {
      es: [
        "Cierre en reales contempla el dinero de apertura de caja",
        "Valor en reales ya no se confunde con pesos"
      ],
      pt: [
        "Fechamento em reais contempla o dinheiro de abertura de caixa",
        "Valor em reais não se confunde mais com pesos"
      ],
    },
  },
  {
    at: "2026-04-30T12:00:00-03:00",
    module: { es: "Caja", pt: "Caixa" },
    moduleHref: "propuestas/caja.html",
    title: {
      es: "Pendiente: nomenclatura cierre R$ / tarjetas UY-BR / ítems intermediarios avanzados",
      pt: "Pendente: nomenclatura fechamento R$ / cartões UY-BR / itens intermediários avançados",
    },
    status: "progress",
    details: {
      es: [
        "Cierre: nomenclaturas en R$; PIX permanece en reales",
        "Al pagar: elegir tarjetas UY (Mercado Pago) o BR",
        "Materia prima → ítems intermediarios (ej. Molho Branco) con costo según NF de componentes"
      ],
      pt: [
        "Fechamento: nomenclaturas em R$; PIX permanece em reais",
        "Ao pagar: escolher cartões UY (Mercado Pago) ou BR",
        "Matéria-prima → itens intermediários (ex. Molho Branco) com custo conforme NF dos componentes"
      ],
    },
  },
  {
    at: "2026-04-29T14:00:00-03:00",
    module: "SuperAdmin",
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Gastos fijos/variables: buscador, status y colores automáticos",
      pt: "Gastos fixos/variáveis: busca, status e cores automáticas",
    },
    status: "done",
    details: {
      es: [
        "Buscador por mes/día en tabla de gastos",
        "Status: PAGO / EM ABERTO / A VENCER (mayúsculas)",
        "Colores automáticos; si vence sin pagar → Vencido en rojo",
        "Filtro en Reporte de ventas por producto específico y cantidad"
      ],
      pt: [
        "Busca por mês/dia na tabela de gastos",
        "Status: PAGO / EM ABERTO / A VENCER (maiúsculas)",
        "Cores automáticas; se vencer sem pagar → Vencido em vermelho",
        "Filtro no Relatório de vendas por produto específico e quantidade"
      ],
    },
  },
  {
    at: "2026-04-27T14:00:00-03:00",
    module: "SuperAdmin",
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Costo promedio ponderado de MP, UI y redondeo Dashboard",
      pt: "Custo médio ponderado de MP, UI e arredondamento Dashboard",
    },
    status: "done",
    details: {
      es: [
        "Suma entradas con cantidad y costo; resta hasta agotar lote; popup al cambiar costo",
        "Editar MP sin scrollbar horizontal; decimal en ficha técnica",
        "Botón refrescar con animación; redondeo de valores en Dashboard"
      ],
      pt: [
        "Soma entradas com quantidade e custo; baixa até esgotar lote; popup ao mudar custo",
        "Editar MP sem scrollbar horizontal; decimal na ficha técnica",
        "Botão atualizar com animação; arredondamento de valores no Dashboard"
      ],
    },
  },
  {
    at: "2026-04-25T12:00:00-03:00",
    module: "SuperAdmin",
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Fix: materia prima no grababa en edición (producción)",
      pt: "Fix: matéria-prima não gravava na edição (produção)",
    },
    status: "done",
    details: {
      es: [
        "Datos de MP se persisten correctamente al editar en producción"
      ],
      pt: [
        "Dados de MP persistem corretamente ao editar em produção"
      ],
    },
  },
  {
    at: "2026-04-24T15:00:00-03:00",
    module: "PDV",
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Extra queijo e batata, sangría en nota, historial y DANFE",
      pt: "Extra queijo e batata, sangria na nota, histórico e DANFE",
    },
    status: "done",
    details: {
      es: [
        "Producto «queijo e batata» con ingredientes de ficha; entra como extra",
        "Sangría sale en la nota; clase puede mostrarse/ocultarse en PDV",
        "Aba Vendas: historial del día; generar NF/DANFE tras pedido (CPF)"
      ],
      pt: [
        "Produto «queijo e batata» com ingredientes da ficha; entra como extra",
        "Sangria sai na nota; classe pode mostrar/ocultar no PDV",
        "Aba Vendas: histórico do dia; gerar NF/DANFE após pedido (CPF)"
      ],
    },
  },
  {
    at: "2026-04-18T12:00:00-03:00",
    module: { es: "Caja", pt: "Caixa" },
    moduleHref: "propuestas/caja.html",
    title: {
      es: "Propuesta: CNPJ por turno y filtro de movimientos con NF",
      pt: "Proposta: CNPJ por turno e filtro de movimentos com NF",
    },
    status: "proposal",
    details: {
      es: [
        "Switch para ver solo transacciones con nota fiscal",
        "Al login PDV elegir CNPJ (teoría: delivery vs loja; práctica: por turno, tope 50 mil)",
        "Pesos y reales deben cerrar con auditoría (teórico / informado / auditado)"
      ],
      pt: [
        "Switch para ver só transações com nota fiscal",
        "No login PDV escolher CNPJ (teoria: delivery vs loja; prática: por turno, teto 50 mil)",
        "Pesos e reais devem fechar com auditoria (teórico / informado / auditado)"
      ],
    },
  },
  {
    at: "2026-04-17T15:00:00-03:00",
    module: { es: "Caja", pt: "Caixa" },
    moduleHref: "propuestas/caja.html",
    title: {
      es: "Sangría, edición MP y auditoría",
      pt: "Sangria, edição MP e auditoria",
    },
    status: "done",
    details: {
      es: [
        "Sangría implementada",
        "Editar MP: unidad entera; misma nomenclatura unidad de compra; cards fijos",
        "Costo variable; ajuste de auditoría"
      ],
      pt: [
        "Sangria implementada",
        "Editar MP: unidade inteira; mesma nomenclatura unidade de compra; cards fixos",
        "Custo variável; ajuste de auditoria"
      ],
    },
  },
  {
    at: "2026-04-17T12:00:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "Temporizador de preparación por pedido",
      pt: "Temporizador de preparo por pedido",
    },
    status: "done",
    details: {
      es: [
        "Timer en cada pedido enviado a cocina",
        "Tiempo de preparación visible en SuperAdmin"
      ],
      pt: [
        "Timer em cada pedido enviado à cozinha",
        "Tempo de preparo visível no SuperAdmin"
      ],
    },
  },
  {
    at: "2026-04-15T15:00:00-03:00",
    module: "SuperAdmin",
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Pesos en productos/MP, promos, sobregiro y descuentos",
      pt: "Pesos em produtos/MP, promos, sobregiro e descontos",
    },
    status: "done",
    details: {
      es: [
        "Edición de productos y materia prima en pesos uruguayos",
        "Tab PROMOS con activar/desactivar",
        "Sobregiro = tope que el funcionario puede gastar",
        "Filtro de descuentos de venta en Ventas por vendedor"
      ],
      pt: [
        "Edição de produtos e matéria-prima em pesos uruguaios",
        "Aba PROMOS com ativar/desativar",
        "Sobregiro = teto que o funcionário pode gastar",
        "Filtro de descontos de venda em Vendas por vendedor"
      ],
    },
  },
  {
    at: "2026-04-14T16:00:00-03:00",
    module: "SuperAdmin",
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Contabilidad, reportes y nomenclatura en pesos",
      pt: "Contabilidade, relatórios e nomenclatura em pesos",
    },
    status: "done",
    details: {
      es: [
        "Ventas por clase/producto con fecha-hora y gráfica; productos por vendedor con detalle",
        "Vincular contabilidad y Relatorio de vendas no balcão",
        "Siñeriz en pesos uruguayos; formato con punto cada 3 cifras",
        "Control de cuentas con datos del sistema + ingreso manual; nombres de tabs en ventana",
        "Hover datos con letra blanca; bonificaciones editables por usuario",
        "Abrir caja con valor 0 permitido; imágenes redimensionadas en cards"
      ],
      pt: [
        "Vendas por classe/produto com data-hora e gráfica; produtos por vendedor com detalhe",
        "Vincular contabilidade e Relatório de vendas no balcão",
        "Siñeriz em pesos uruguaios; formato com ponto a cada 3 cifras",
        "Controle de contas com dados do sistema + entrada manual; nomes das abas na janela",
        "Hover dados com letra branca; bonificações editáveis por usuário",
        "Abrir caixa com valor 0 permitido; imagens redimensionadas nos cards"
      ],
    },
  },
  {
    at: "2026-04-13T15:00:00-03:00",
    module: { es: "KDS - Kitchen", pt: "KDS - Kitchen" },
    moduleHref: "propuestas/kitchen.html",
    title: {
      es: "Pager/mesa en cocina y revertir «listo»",
      pt: "Pager/mesa na cozinha e reverter «pronto»",
    },
    status: "done",
    details: {
      es: [
        "Número de pager/mesa visible en KDS para avisar al cliente",
        "Botón para volver un pedido marcado como listo (con confirmación)",
        "Colores de clases alineados con PDV"
      ],
      pt: [
        "Número de pager/mesa visível no KDS para avisar o cliente",
        "Botão para voltar um pedido marcado como pronto (com confirmação)",
        "Cores de classes alinhadas com o PDV"
      ],
    },
  },
  {
    at: "2026-04-12T16:00:00-03:00",
    module: "PDV",
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "PDV 15″, aba entrega, cancelación y descuentos",
      pt: "PDV 15″, aba entrega, cancelamento e descontos",
    },
    status: "done",
    details: {
      es: [
        "Sin scroll; carrito y cards más compactos; adaptado a pantalla de uso",
        "«Ítems» (no ingredientes); aba de entrega; operador elige motoboy y da salida",
        "Notificación al cliente: pedido a camino",
        "Cancelar con justificación (error/sin pago/troca); imprimir solo comanda completa",
        "Observación de preparo editable; descuento cliente o manual (% / absoluto)",
        "Ficha técnica + costo/precio de venta; crear otro pancho; idiomas en ingredientes",
        "Pago en Pesos y Reales (no «Dinero U$»); pager obligatorio para avanzar"
      ],
      pt: [
        "Sem scroll; carrinho e cards mais compactos; adaptado à tela de uso",
        "«Itens» (não ingredientes); aba de entrega; operador escolhe motoboy e dá saída",
        "Notificação ao cliente: pedido a caminho",
        "Cancelar com justificativa (erro/sem pagamento/troca); imprimir só comanda completa",
        "Observação de preparo editável; desconto cliente ou manual (% / absoluto)",
        "Ficha técnica + custo/preço de venda; criar outro pancho; idiomas nos ingredientes",
        "Pagamento em Pesos e Reais (não «Dinheiro U$»); pager obrigatório para avançar"
      ],
    },
  },
  {
    at: "2026-04-11T15:00:00-03:00",
    module: "PDV",
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Línea de tiempo del dog, coberturas y pasarela",
      pt: "Linha do tempo do dog, coberturas e passarela",
    },
    status: "done",
    details: {
      es: [
        "Modal: salsicha → ingredientes → coberturas → extras (con valor)",
        "Opción «Sin cobertura» obligatoria elegir un ítem",
        "Pasarela: seña/mesa con número de comanda; sin botón PIX en débito",
        "Flujo de confección usa productos de ficha técnica",
        "Botones del PDV autorizados por SuperAdmin o contraseña de gerente",
        "Lápiz para editar pedido; 10% funcionarios/clientes cadastrados"
      ],
      pt: [
        "Modal: salsicha → ingredientes → coberturas → extras (com valor)",
        "Opção «Sem cobertura» obrigatória escolher um item",
        "Passarela: senha/mesa com número da comanda; sem botão PIX no débito",
        "Fluxo de confecção usa produtos da ficha técnica",
        "Botões do PDV autorizados pelo SuperAdmin ou senha do gerente",
        "Lápis para editar pedido; 10% funcionários/clientes cadastrados"
      ],
    },
  },
  {
    at: "2026-04-10T15:00:00-03:00",
    module: "SuperAdmin",
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Multi-tienda, bonificaciones, clientes y catálogo base",
      pt: "Multi-loja, bonificações, clientes e catálogo base",
    },
    status: "done",
    details: {
      es: [
        "Traducción SuperAdmin; elegir/crear tienda al entrar (admin por loja)",
        "Matriz / Siñeriz: producto disponible por tienda al cadastrar",
        "Sidebar a la derecha sin scroll; pantalla completa",
        "Clientes en sidebar; CPF opcional + RUT; bonificación editable",
        "Bonificación colaborador con sobregiro hasta $5000; vendedor elige beneficiario",
        "Motoboys (nombre + celular); varios pedidos al mismo motoboy",
        "Códigos crecientes irrepetibles; cadastro: todos / estoque / mercadorías",
        "Cajero puede entrar en varias tiendas; scroll horizontal móvil en funciones",
        "Extras bajo ficha técnica; sacar todos los ingredientes; valores ficha corregidos"
      ],
      pt: [
        "Tradução SuperAdmin; escolher/criar loja ao entrar (admin por loja)",
        "Matriz / Siñeriz: produto disponível por loja ao cadastrar",
        "Sidebar à direita sem scroll; tela cheia",
        "Clientes na sidebar; CPF opcional + RUT; bonificação editável",
        "Bonificação colaborador com sobregiro até $5000; vendedor escolhe beneficiário",
        "Motoboys (nome + celular); vários pedidos ao mesmo motoboy",
        "Códigos crescentes irrepetíveis; cadastro: todos / estoque / mercadorias",
        "Caixa pode entrar em várias lojas; scroll horizontal móvel nas funções",
        "Extras sob ficha técnica; tirar todos os ingredientes; valores ficha corrigidos"
      ],
    },
  },
  {
    at: "2026-04-06T14:00:00-03:00",
    module: "SuperAdmin",
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Propuesta: filtros contables y delivery como el PDV",
      pt: "Proposta: filtros contábeis e delivery como o PDV",
    },
    status: "proposal",
    details: {
      es: [
        "Contabilidad → ventas por vendedor: filtrar productos vendidos con hora de venta",
        "Delivery: mismos filtros que el PDV"
      ],
      pt: [
        "Contabilidade → vendas por vendedor: filtrar produtos vendidos com hora da venda",
        "Delivery: mesmos filtros do PDV"
      ],
    },
  },
  {
    at: "2026-04-05T16:00:00-03:00",
    module: { es: "Franquicias", pt: "Franquias" },
    moduleHref: "propuestas/franquicias.html",
    title: {
      es: "Propuesta: sistema de franquicias",
      pt: "Proposta: sistema de franquias",
    },
    status: "proposal",
    details: {
      es: [
        "SuperAdmin global ve todas las franquicias",
        "Franqueado con permisos de SuperAdmin solo de su tienda"
      ],
      pt: [
        "SuperAdmin global vê todas as franquias",
        "Franqueado com permissões de SuperAdmin só da sua loja"
      ],
    },
  },
  {
    at: "2026-04-05T14:00:00-03:00",
    module: "SuperAdmin",
    moduleHref: "propuestas/superadmin.html",
    title: {
      es: "Propuesta: acceso contador, totem y cardápio digital",
      pt: "Proposta: acesso contador, totem e cardápio digital",
    },
    status: "proposal",
    details: {
      es: [
        "Acceso del contador al sistema (datos y números; costos fijos agua/luz)",
        "Acceso al Totem en login; tabs Cardápio digital / Totem / PDV al crear producto",
        "Tab SuperAdmin Cardápio digital + adicionais de comanda (ej. taxa de serviço)",
        "API Google Maps en servicio de pedidos; cadastro de clientes en pantalla de pedidos"
      ],
      pt: [
        "Acesso do contador ao sistema (dados e números; custos fixos água/luz)",
        "Acesso ao Totem no login; abas Cardápio digital / Totem / PDV ao criar produto",
        "Aba SuperAdmin Cardápio digital + adicionais de comanda (ex. taxa de serviço)",
        "API Google Maps no serviço de pedidos; cadastro de clientes na tela de pedidos"
      ],
    },
  },
  {
    at: "2026-04-05T12:00:00-03:00",
    module: "PDV",
    moduleHref: "propuestas/pdv.html",
    title: {
      es: "Propuesta: emballage, stock al quitar ingredientes y UX de carrito",
      pt: "Proposta: embalagem, estoque ao tirar ingredientes e UX do carrinho",
    },
    status: "proposal",
    details: {
      es: [
        "Botón costo de embalagem junto a agregar ingrediente",
        "Al sacar ingredientes, restar esa cantidad del stock",
        "Pago solo vía cardápio digital y totem; efecto carrito desde la izquierda",
        "Factor de conversión MP (gramatura por unidad); CMOD y markup en producto",
        "Redondeo de valores; lacres por vendedor; limitar operadores de caja"
      ],
      pt: [
        "Botão custo de embalagem junto a adicionar ingrediente",
        "Ao tirar ingredientes, baixar essa quantidade do estoque",
        "Pagamento só via cardápio digital e totem; efeito carrinho da esquerda",
        "Fator de conversão MP (gramatura por unidade); CMOD e markup no produto",
        "Arredondamento de valores; lacres por vendedor; limitar operadores de caixa"
      ],
    },
  }
];
