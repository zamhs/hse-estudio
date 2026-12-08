const MODULES = [
  {
    "id": 1,
    "title": "Introducción",
    "icon": "📦",
    "summary": "Citypaq es la red de taquillas inteligentes de Correos en España.",
    "lesson": "Permite recoger pedidos y depositar envíos o devoluciones compatibles. El registro no es obligatorio para utilizar el servicio; la app permite gestionar operaciones y guardar puntos favoritos.",
    "example": "Recibes una compra en un punto cercano en lugar de esperar en casa.",
    "flow": "Elegir punto → recibir aviso → gestionar paquete",
    "questions": [
      {
        "prompt": "¿Qué es Citypaq?",
        "options": [
          "Una red de taquillas inteligentes",
          "Una empresa de taxis",
          "Un banco"
        ],
        "correct": 0,
        "explanation": "Es un servicio de Correos para gestionar paquetes."
      },
      {
        "prompt": "¿Para qué sirve?",
        "options": [
          "Recogidas, depósitos y devoluciones compatibles",
          "Solo pagar facturas",
          "Solo guardar documentos"
        ],
        "correct": 0,
        "explanation": "Permite varias operaciones de paquetería."
      },
      {
        "prompt": "¿Es obligatorio registrarse para usar el servicio?",
        "options": [
          "No",
          "Sí, siempre",
          "Solo los domingos"
        ],
        "correct": 0,
        "explanation": "Correos indica que el registro no es obligatorio."
      }
    ]
  },
  {
    "id": 2,
    "title": "Encontrar una taquilla",
    "icon": "📍",
    "summary": "Comprueba ubicación y horario.",
    "lesson": "Busca puntos en el localizador de Correos. Pueden estar en oficinas, supermercados, estaciones y otros establecimientos. Muchas tienen acceso amplio, pero verifica las condiciones de cada ubicación.",
    "example": "Eliges una taquilla de camino a casa.",
    "flow": "Buscar → comprobar acceso → elegir",
    "questions": [
      {
        "prompt": "¿Dónde localizas los puntos?",
        "options": [
          "En los canales oficiales de Correos",
          "En una factura de electricidad",
          "En cualquier mapa sin verificar"
        ],
        "correct": 0,
        "explanation": "El localizador oficial permite comprobar la ubicación."
      },
      {
        "prompt": "¿Todas tienen acceso permanente?",
        "options": [
          "No necesariamente",
          "Sí, sin excepción",
          "Solo por la noche"
        ],
        "correct": 0,
        "explanation": "El horario depende de la ubicación."
      },
      {
        "prompt": "¿Dónde recoges un paquete ya depositado?",
        "options": [
          "En el punto indicado en el aviso",
          "En cualquier taquilla",
          "En tu punto favorito aunque sea otro"
        ],
        "correct": 0,
        "explanation": "El paquete se encuentra en una ubicación concreta."
      }
    ]
  },
  {
    "id": 3,
    "title": "Recibir compras",
    "icon": "🛒",
    "summary": "Selecciona una entrega compatible y espera el aviso.",
    "lesson": "Cuando el comercio ofrezca Citypaq, selecciona el punto y sigue las instrucciones de compra. No acudas hasta recibir confirmación de disponibilidad. El código de apertura llega por los canales asociados al envío.",
    "example": "Una tienda ofrece entrega Citypaq y eliges un punto cercano.",
    "flow": "Comprar → seleccionar punto → esperar confirmación",
    "questions": [
      {
        "prompt": "¿Cuándo acudes?",
        "options": [
          "Cuando esté disponible para recoger",
          "Justo después de pagar",
          "Antes de comprar"
        ],
        "correct": 0,
        "explanation": "El pedido debe estar depositado."
      },
      {
        "prompt": "¿Toda tienda ofrece Citypaq?",
        "options": [
          "No, depende de las condiciones",
          "Sí",
          "Solo tiendas físicas"
        ],
        "correct": 0,
        "explanation": "Comprueba la opción de entrega."
      },
      {
        "prompt": "¿Qué revisas en el aviso?",
        "options": [
          "Punto, código y disponibilidad",
          "Color del teléfono",
          "Nombre de un vecino"
        ],
        "correct": 0,
        "explanation": "Son datos útiles para la recogida."
      }
    ]
  },
  {
    "id": 4,
    "title": "Recogida paso a paso",
    "icon": "🔑",
    "summary": "Usa el código de recogida de ocho dígitos o escanea el código de barras.",
    "lesson": "Selecciona la operación de recogida en pantalla, valida el código, saca el envío y cierra el compartimento. El PIN se puede recibir por correo, SMS o notificación de la app.",
    "example": "Vas al punto indicado y utilizas tu código de recogida.",
    "flow": "Seleccionar recogida → validar código → retirar → cerrar",
    "questions": [
      {
        "prompt": "¿Cuántos dígitos tiene el PIN de recogida según Correos?",
        "options": [
          "8",
          "4",
          "12"
        ],
        "correct": 0,
        "explanation": "La guía oficial indica ocho dígitos."
      },
      {
        "prompt": "¿Qué haces al retirar el paquete?",
        "options": [
          "Cerrar el compartimento",
          "Dejar la puerta abierta",
          "Meter otro paquete"
        ],
        "correct": 0,
        "explanation": "La puerta debe quedar cerrada."
      },
      {
        "prompt": "¿Cómo puedes identificar el envío?",
        "options": [
          "PIN o código de barras recibido",
          "Contraseña bancaria",
          "Número aleatorio"
        ],
        "correct": 0,
        "explanation": "Usa los datos oficiales de recogida."
      }
    ]
  },
  {
    "id": 5,
    "title": "Plazo de recogida",
    "icon": "⏳",
    "summary": "Comprueba siempre la fecha límite.",
    "lesson": "La guía de Correos publicada en 2026 señala cinco días naturales de recogida. Revisa las condiciones y el aviso de tu envío concreto. Si no puedes acudir, consulta a atención al cliente antes de vencer el plazo.",
    "example": "Si estás de viaje, comprueba cuándo debes recoger.",
    "flow": "Aviso → revisar plazo → organizar recogida",
    "questions": [
      {
        "prompt": "¿Qué plazo general indica la guía de 2026?",
        "options": [
          "5 días naturales",
          "30 días hábiles",
          "Sin límite"
        ],
        "correct": 0,
        "explanation": "Comprueba el aviso concreto."
      },
      {
        "prompt": "¿Los días naturales incluyen fines de semana?",
        "options": [
          "Sí",
          "No",
          "Solo los sábados"
        ],
        "correct": 0,
        "explanation": "Incluyen todos los días."
      },
      {
        "prompt": "Si no puedes acudir a tiempo:",
        "options": [
          "Consulta a Correos antes del vencimiento",
          "Ignora el aviso",
          "Inventa otro PIN"
        ],
        "correct": 0,
        "explanation": "Las alternativas dependen del envío."
      }
    ]
  },
  {
    "id": 6,
    "title": "Depositar un envío",
    "icon": "🚚",
    "summary": "Prepara el envío y utiliza su código autorizado.",
    "lesson": "Contrata una modalidad compatible, embala el paquete y sigue las instrucciones de depósito. En la taquilla valida el código y selecciona un hueco adecuado cuando se solicite. Correos puede imprimir y colocar la etiqueta tras recoger el depósito conforme a su servicio.",
    "example": "Depositas un regalo correctamente embalado.",
    "flow": "Contratar → embalar → validar código → depositar",
    "questions": [
      {
        "prompt": "¿Qué necesitas para depositar?",
        "options": [
          "Un código de envío válido",
          "El PIN de recogida de otra persona",
          "Una caja sin preparar"
        ],
        "correct": 0,
        "explanation": "El código identifica el envío."
      },
      {
        "prompt": "¿Cómo debe estar el paquete?",
        "options": [
          "Bien embalado",
          "Abierto",
          "Con objetos sueltos"
        ],
        "correct": 0,
        "explanation": "El embalaje protege el contenido."
      },
      {
        "prompt": "¿Depósito equivale a entrega al destinatario?",
        "options": [
          "No",
          "Sí",
          "Solo los lunes"
        ],
        "correct": 0,
        "explanation": "Aún debe transportarse hasta destino."
      }
    ]
  },
  {
    "id": 7,
    "title": "Devoluciones",
    "icon": "↩️",
    "summary": "Solicita la devolución al comercio y sigue sus instrucciones.",
    "lesson": "Si es compatible con Citypaq, el comercio proporciona el código. Puedes acudir a una taquilla, validar el código y elegir un hueco. La app permite reservar hueco cuando corresponda. Correos explica que puede colocar la etiqueta de devolución.",
    "example": "Devuelves una prenda en una taquilla compatible.",
    "flow": "Solicitar → preparar paquete → validar → depositar",
    "questions": [
      {
        "prompt": "¿Quién inicia la devolución?",
        "options": [
          "El comercio según su política",
          "Un desconocido",
          "Cualquier cliente"
        ],
        "correct": 0,
        "explanation": "Sigue las condiciones del vendedor."
      },
      {
        "prompt": "¿Qué conviene conservar?",
        "options": [
          "Código y justificante de seguimiento",
          "Una contraseña bancaria",
          "El PIN de otro cliente"
        ],
        "correct": 0,
        "explanation": "Ayuda a consultar la devolución."
      },
      {
        "prompt": "¿Depositar garantiza reembolso inmediato?",
        "options": [
          "No",
          "Sí",
          "Solo en domingo"
        ],
        "correct": 0,
        "explanation": "El comercio procesa el reembolso según condiciones."
      }
    ]
  },
  {
    "id": 8,
    "title": "Tamaño y embalaje",
    "icon": "📏",
    "summary": "Comprueba dimensiones, peso y restricciones.",
    "lesson": "Los huecos y condiciones dependen de la modalidad y tipo de taquilla. Mide y pesa el paquete, consulta límites aplicables y verifica contenido permitido. No fuerces compartimentos.",
    "example": "Una caja no cabe; eliges otra modalidad compatible.",
    "flow": "Medir → pesar → comprobar → elegir",
    "questions": [
      {
        "prompt": "Si una caja no cabe:",
        "options": [
          "Elegir otra modalidad compatible",
          "Forzar la puerta",
          "Dejarla fuera"
        ],
        "correct": 0,
        "explanation": "Evita daños y extravíos."
      },
      {
        "prompt": "¿Todos los huecos tienen igual tamaño?",
        "options": [
          "No",
          "Sí",
          "No importa"
        ],
        "correct": 0,
        "explanation": "Hay distintos tamaños."
      },
      {
        "prompt": "¿Qué se comprueba antes de enviar?",
        "options": [
          "Medidas, peso y contenido permitido",
          "El fondo del teléfono",
          "El color de la caja únicamente"
        ],
        "correct": 0,
        "explanation": "Las condiciones dependen del servicio."
      }
    ]
  },
  {
    "id": 9,
    "title": "Incidencias",
    "icon": "🛠️",
    "summary": "Comprueba los datos y contacta con Correos.",
    "lesson": "Si no encuentras el PIN de recogida, atención al cliente puede ayudarte a obtener uno nuevo. Si falla la puerta o el paquete no está, no fuerces nada. Conserva la referencia y ubicación para reportar.",
    "example": "La pantalla muestra un error: verificas los datos y solicitas ayuda.",
    "flow": "Comprobar → documentar → contactar",
    "questions": [
      {
        "prompt": "¿Qué haces si no encuentras el PIN?",
        "options": [
          "Contactar con Correos",
          "Probar códigos aleatorios",
          "Usar un código ajeno"
        ],
        "correct": 0,
        "explanation": "La atención oficial puede gestionar el problema."
      },
      {
        "prompt": "Si la puerta no abre:",
        "options": [
          "Reportar sin forzarla",
          "Golpearla",
          "Abrirla con herramientas"
        ],
        "correct": 0,
        "explanation": "Evita causar daños."
      },
      {
        "prompt": "¿Qué información ayuda?",
        "options": [
          "Referencia y ubicación",
          "Contraseña bancaria",
          "PIN de otro cliente"
        ],
        "correct": 0,
        "explanation": "Comparte solo datos necesarios por canales oficiales."
      }
    ]
  },
  {
    "id": 10,
    "title": "Seguridad y estafas",
    "icon": "🛡️",
    "summary": "Protege tus códigos y verifica mensajes inesperados.",
    "lesson": "El PIN permite acceso al envío y no debe publicarse. Desconfía de mensajes que soliciten contraseñas, pagos inesperados o datos bancarios; consulta directamente los canales oficiales. Los simuladores de esta guía solo utilizan códigos ficticios.",
    "example": "Recibes un SMS inesperado con enlace de pago: compruebas directamente en Correos.",
    "flow": "Desconfiar → verificar → proteger → reportar",
    "questions": [
      {
        "prompt": "¿Publicas tu PIN?",
        "options": [
          "No",
          "Sí",
          "Solo en redes"
        ],
        "correct": 0,
        "explanation": "El código concede acceso al paquete."
      },
      {
        "prompt": "Ante un SMS sospechoso:",
        "options": [
          "Verificar por canales oficiales",
          "Introducir datos bancarios",
          "Reenviar el enlace"
        ],
        "correct": 0,
        "explanation": "Comprueba el aviso por vías independientes."
      },
      {
        "prompt": "¿Necesitas un PIN real para estudiar aquí?",
        "options": [
          "No",
          "Sí",
          "Solo para el examen"
        ],
        "correct": 0,
        "explanation": "Usamos datos ficticios."
      }
    ]
  }
];
const EXTRA = MODULES.map(m=>[m.summary,m.flow]);
