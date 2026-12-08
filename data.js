const MODULES = [
  {
    "id": 1,
    "title": "Fundamentos HSE",
    "icon": "🛡️",
    "summary": "HSE = Health, Safety & Environment: salud, seguridad y medio ambiente.",
    "lesson": "Salud previene enfermedades; seguridad evita lesiones; medio ambiente reduce impactos. Un peligro es una fuente de daño; riesgo es la combinación de probabilidad y gravedad. Un incidente puede causar daño o no; un casi accidente es una oportunidad de prevenir.",
    "example": "Una manguera atravesada en un pasillo es un peligro; tropezar es el evento posible; la lesión es la consecuencia.",
    "flow": "Peligro → exposición → evento → consecuencia",
    "questions": [
      {
        "prompt": "¿Qué es un peligro?",
        "options": [
          "Fuente con potencial de causar daño",
          "Probabilidad de daño",
          "Una lesión ya ocurrida"
        ],
        "correct": 0,
        "explanation": "El peligro existe aunque nadie esté expuesto."
      },
      {
        "prompt": "Un objeto cae sin herir a nadie. ¿Qué es?",
        "options": [
          "Casi accidente",
          "Enfermedad laboral",
          "Condición segura"
        ],
        "correct": 0,
        "explanation": "Debe reportarse para prevenir recurrencias."
      },
      {
        "prompt": "¿Qué significa la E de HSE?",
        "options": [
          "Medio ambiente",
          "Electricidad",
          "Emergencia"
        ],
        "correct": 0,
        "explanation": "Environment significa medio ambiente."
      }
    ]
  },
  {
    "id": 2,
    "title": "Identificación y evaluación de riesgos",
    "icon": "⚠️",
    "summary": "Identifica primero, evalúa después y controla antes de empezar.",
    "lesson": "Observa personas, equipos, materiales, ambiente y tarea. Una matriz didáctica combina probabilidad y severidad. El ATS/JSA divide la tarea en pasos, identifica peligros y define controles. Reevalúa cuando cambian condiciones.",
    "example": "Antes de mover una carga, revisa peso, ruta, equipo y presencia de personas.",
    "flow": "Identificar → evaluar → controlar → verificar",
    "questions": [
      {
        "prompt": "¿Qué haces si cambia la tarea?",
        "options": [
          "Reevaluar los riesgos",
          "Continuar sin cambios",
          "Esperar un accidente"
        ],
        "correct": 0,
        "explanation": "El análisis debe reflejar las condiciones reales."
      },
      {
        "prompt": "En una matriz didáctica, 4 × 5 equivale a:",
        "options": [
          "20",
          "9",
          "1"
        ],
        "correct": 0,
        "explanation": "Se multiplica probabilidad por severidad; no es un método normativo universal."
      },
      {
        "prompt": "¿Para qué sirve un ATS?",
        "options": [
          "Analizar pasos, peligros y controles",
          "Sustituir toda capacitación",
          "Registrar únicamente lesiones"
        ],
        "correct": 0,
        "explanation": "Permite anticipar riesgos antes de la actividad."
      }
    ]
  },
  {
    "id": 3,
    "title": "Jerarquía de controles",
    "icon": "🏗️",
    "summary": "El mejor control elimina el peligro; el EPP es la última barrera.",
    "lesson": "Orden preferente: eliminación, sustitución, controles de ingeniería, administrativos y EPP. Combina medidas y verifica su eficacia; no traslades el riesgo a otra persona.",
    "example": "Una guarda física evita el contacto con partes móviles; capacitar y señalizar complementa la guarda.",
    "flow": "Eliminar → sustituir → ingeniería → administración → EPP",
    "questions": [
      {
        "prompt": "¿Cuál es el control preferente?",
        "options": [
          "Eliminar el peligro",
          "Colocar un cartel",
          "Usar guantes"
        ],
        "correct": 0,
        "explanation": "Eliminar evita la exposición a la fuente."
      },
      {
        "prompt": "Una barrera física es un control de:",
        "options": [
          "Ingeniería",
          "Administración",
          "EPP"
        ],
        "correct": 0,
        "explanation": "Modifica físicamente el entorno."
      },
      {
        "prompt": "¿Dónde se ubica el EPP?",
        "options": [
          "Última barrera",
          "Primera opción siempre",
          "Fuera de la jerarquía"
        ],
        "correct": 0,
        "explanation": "Complementa, no reemplaza controles superiores."
      }
    ]
  },
  {
    "id": 4,
    "title": "Equipo de protección personal",
    "icon": "🥽",
    "summary": "Selecciona el EPP según el riesgo, no por costumbre.",
    "lesson": "Casco, protección ocular, auditiva, respiratoria, calzado y guantes tienen aplicaciones distintas. Revisa ajuste, compatibilidad, daño, capacitación y mantenimiento. La protección respiratoria requiere selección y programa adecuados. NOM-017-STPS-2024.",
    "example": "Un guante anticorte no necesariamente protege contra sustancias químicas.",
    "flow": "Riesgo → selección → inspección → uso → mantenimiento",
    "questions": [
      {
        "prompt": "¿Cómo eliges guantes?",
        "options": [
          "Según el riesgo y la compatibilidad",
          "Por el color",
          "Usando cualquiera"
        ],
        "correct": 0,
        "explanation": "Los materiales tienen limitaciones específicas."
      },
      {
        "prompt": "Si el casco está dañado:",
        "options": [
          "Retirarlo del servicio y reportar",
          "Pintarlo",
          "Ignorarlo"
        ],
        "correct": 0,
        "explanation": "Un daño puede reducir su protección."
      },
      {
        "prompt": "¿El EPP sustituye una guarda?",
        "options": [
          "No",
          "Sí, siempre",
          "Solo de noche"
        ],
        "correct": 0,
        "explanation": "El EPP es una barrera complementaria."
      }
    ]
  },
  {
    "id": 5,
    "title": "Señalización y químicos",
    "icon": "🧪",
    "summary": "La etiqueta avisa; la hoja de datos de seguridad amplía la información.",
    "lesson": "SGA/GHS comunica peligros químicos mediante pictogramas, palabras de advertencia e indicaciones. La HDS/SDS contiene información sobre peligros, manejo, almacenamiento, exposición y emergencias. En señalización, rojo suele indicar prohibición o equipo contra incendio, amarillo advertencia, azul obligación y verde condición segura. NOM-018 y NOM-026.",
    "example": "Si encuentras un recipiente sin etiqueta, no lo uses ni lo identifiques por olor; reporta.",
    "flow": "Etiqueta → HDS → controles → respuesta",
    "questions": [
      {
        "prompt": "¿Qué haces con un químico sin identificar?",
        "options": [
          "Detener su uso y reportar",
          "Olerlo",
          "Mezclarlo con agua"
        ],
        "correct": 0,
        "explanation": "No se improvisa la identificación."
      },
      {
        "prompt": "¿Qué color suele indicar obligación?",
        "options": [
          "Azul",
          "Verde",
          "Amarillo"
        ],
        "correct": 0,
        "explanation": "El azul se usa para señales de obligación."
      },
      {
        "prompt": "¿Dónde consultas medidas de exposición?",
        "options": [
          "HDS/SDS",
          "Factura",
          "Horario"
        ],
        "correct": 0,
        "explanation": "La HDS contiene información de protección y respuesta."
      }
    ]
  },
  {
    "id": 6,
    "title": "Incendios y emergencias",
    "icon": "🔥",
    "summary": "Protege la vida: alerta, evacúa y sigue el plan.",
    "lesson": "El fuego requiere combustible, comburente, calor y reacción en cadena. Los extintores se seleccionan según la clase de fuego y el plan. Solo personal capacitado debe intentar controlar un conato si es seguro y existe salida. Si hay humo, propagación o duda, evacúa. NOM-002-STPS-2010.",
    "example": "Una salida bloqueada debe reportarse y liberarse según procedimiento antes de una emergencia.",
    "flow": "Detectar → alertar → evacuar → punto de reunión",
    "questions": [
      {
        "prompt": "Ante incendio fuera de control:",
        "options": [
          "Evacuar y activar el plan",
          "Buscar objetos personales",
          "Intentar apagarlo solo"
        ],
        "correct": 0,
        "explanation": "La prioridad es proteger la vida."
      },
      {
        "prompt": "¿Qué haces en el punto de reunión?",
        "options": [
          "Reportar presencia y seguir instrucciones",
          "Volver por tus cosas",
          "Separarte sin avisar"
        ],
        "correct": 0,
        "explanation": "El conteo permite identificar personas faltantes."
      },
      {
        "prompt": "¿Qué elemento pertenece al tetraedro del fuego?",
        "options": [
          "Reacción en cadena",
          "Ruido",
          "Presión arterial"
        ],
        "correct": 0,
        "explanation": "Es uno de los cuatro elementos del fuego."
      }
    ]
  },
  {
    "id": 7,
    "title": "Energías peligrosas y maquinaria",
    "icon": "🔒",
    "summary": "Un equipo apagado no necesariamente está aislado.",
    "lesson": "LOTO (bloqueo y etiquetado) controla energías eléctrica, mecánica, neumática, hidráulica, térmica y almacenada. Personal autorizado aplica el procedimiento específico, aísla, bloquea, controla energía residual y verifica el estado seguro antes de intervenir. No retirar bloqueos ajenos fuera del procedimiento autorizado. NOM-004 y NOM-029 según actividad.",
    "example": "Una prensa detenida puede conservar presión hidráulica.",
    "flow": "Identificar → aislar → bloquear → verificar",
    "questions": [
      {
        "prompt": "¿Apagar un interruptor garantiza seguridad?",
        "options": [
          "No",
          "Sí",
          "Solo si es rojo"
        ],
        "correct": 0,
        "explanation": "Puede existir energía residual o reactivación."
      },
      {
        "prompt": "¿Quién aplica LOTO?",
        "options": [
          "Personal autorizado y capacitado",
          "Cualquier visitante",
          "Quien tenga prisa"
        ],
        "correct": 0,
        "explanation": "Se requiere procedimiento y autorización."
      },
      {
        "prompt": "¿Por qué verificar el aislamiento?",
        "options": [
          "Confirmar el estado seguro",
          "Ahorrar etiquetas",
          "Evitar reportes"
        ],
        "correct": 0,
        "explanation": "La verificación detecta fallas de aislamiento."
      }
    ]
  },
  {
    "id": 8,
    "title": "Alturas y espacios confinados",
    "icon": "🪜",
    "summary": "No entres ni trabajes sin evaluación, autorización y rescate previsto.",
    "lesson": "En altura, prioriza evitar la exposición y protección colectiva; usa sistemas de protección contra caídas según evaluación. Un espacio confinado puede presentar atmósfera peligrosa, atrapamiento o acceso limitado; exige clasificación, controles, monitoreo, autorización y plan de rescate aplicable. NOM-009 y NOM-033.",
    "example": "Si un compañero colapsa dentro de un tanque, no entres impulsivamente: activa rescate previsto.",
    "flow": "Planificar → autorizar → controlar → supervisar",
    "questions": [
      {
        "prompt": "Un compañero colapsa en un tanque. ¿Qué haces?",
        "options": [
          "Activar el plan de rescate sin entrar improvisadamente",
          "Entrar de inmediato",
          "Esperar sin avisar"
        ],
        "correct": 0,
        "explanation": "El rescatista improvisado puede convertirse en otra víctima."
      },
      {
        "prompt": "Antes de trabajo en altura:",
        "options": [
          "Evaluar y priorizar protección colectiva",
          "Solo llevar casco",
          "Improvisar anclaje"
        ],
        "correct": 0,
        "explanation": "El sistema debe ser adecuado y verificado."
      },
      {
        "prompt": "¿Un espacio confinado siempre parece peligroso?",
        "options": [
          "No",
          "Sí",
          "Solo si huele mal"
        ],
        "correct": 0,
        "explanation": "Las atmósferas peligrosas pueden no ser detectables por los sentidos."
      }
    ]
  },
  {
    "id": 9,
    "title": "Higiene industrial y ergonomía",
    "icon": "🩺",
    "summary": "Prevenir también significa evitar enfermedades de aparición lenta.",
    "lesson": "Agentes físicos: ruido, vibración, temperatura; químicos: polvos, vapores; biológicos: microorganismos; ergonómicos: fuerza, repetición, postura; psicosociales: organización y cargas. Anticipar, reconocer, evaluar y controlar exposición. NOM-010, NOM-011, NOM-035 y NOM-036-1 según aplique.",
    "example": "Ajustar la altura de una estación reduce posturas forzadas; medir exposición ayuda a decidir controles.",
    "flow": "Reconocer → medir → controlar → revisar",
    "questions": [
      {
        "prompt": "¿Qué es un riesgo ergonómico?",
        "options": [
          "Postura forzada repetida",
          "Un cartel verde",
          "Una alarma"
        ],
        "correct": 0,
        "explanation": "La carga física puede causar trastornos musculoesqueléticos."
      },
      {
        "prompt": "¿El ruido puede causar daño gradual?",
        "options": [
          "Sí",
          "No",
          "Solo si duele"
        ],
        "correct": 0,
        "explanation": "La exposición puede afectar audición sin dolor inmediato."
      },
      {
        "prompt": "¿Cómo se evalúa exposición?",
        "options": [
          "Con métodos y mediciones apropiados",
          "Solo por percepción",
          "Por antigüedad"
        ],
        "correct": 0,
        "explanation": "La percepción no basta para cuantificar exposición."
      }
    ]
  },
  {
    "id": 10,
    "title": "Medio ambiente",
    "icon": "🌱",
    "summary": "Reduce el impacto en origen y evita contaminar.",
    "lesson": "Aspecto ambiental: elemento de una actividad que interactúa con el ambiente; impacto: cambio resultante. Gestiona residuos, derrames, agua, energía y emisiones. Segrega y etiqueta según clasificación y procedimientos; nunca mezcles residuos desconocidos. El cumplimiento ambiental depende de jurisdicción y actividad.",
    "example": "Un derrame de aceite es un evento que puede contaminar suelo y agua.",
    "flow": "Prevenir → contener si es seguro → reportar → gestionar",
    "questions": [
      {
        "prompt": "¿Qué haces ante derrame desconocido?",
        "options": [
          "Aislar, alertar y seguir el plan",
          "Tocarlo",
          "Verterlo al drenaje"
        ],
        "correct": 0,
        "explanation": "No intervengas sin identificación, capacitación y controles."
      },
      {
        "prompt": "¿Cuál es un impacto ambiental?",
        "options": [
          "Contaminación del agua",
          "Un tanque",
          "Una lista de asistencia"
        ],
        "correct": 0,
        "explanation": "Es un cambio en el ambiente."
      },
      {
        "prompt": "¿Qué prioriza la gestión de residuos?",
        "options": [
          "Prevenir y reducir en origen",
          "Mezclar todo",
          "Quemarlos sin autorización"
        ],
        "correct": 0,
        "explanation": "Evitar generar residuos reduce impactos."
      }
    ]
  },
  {
    "id": 11,
    "title": "Investigación de incidentes",
    "icon": "🔍",
    "summary": "Investigar busca evitar recurrencias, no repartir culpas.",
    "lesson": "Primero protege y atiende a las personas; reporta, preserva evidencia cuando sea seguro, identifica causas inmediatas y sistémicas, asigna acciones con responsable y plazo y verifica eficacia. Los 5 porqués ayudan a explorar causas, no sustituyen análisis completo.",
    "example": "Una caída puede tener causas de diseño, orden, mantenimiento y supervisión, no solo distracción.",
    "flow": "Atender → reportar → analizar → corregir → verificar",
    "questions": [
      {
        "prompt": "¿Objetivo de investigar?",
        "options": [
          "Prevenir recurrencias",
          "Buscar culpables",
          "Ocultar datos"
        ],
        "correct": 0,
        "explanation": "Las causas sistémicas permiten mejoras duraderas."
      },
      {
        "prompt": "¿Qué debe tener una acción correctiva?",
        "options": [
          "Responsable, plazo y verificación",
          "Solo un título",
          "Una sanción siempre"
        ],
        "correct": 0,
        "explanation": "Debe poder implementarse y evaluarse."
      },
      {
        "prompt": "¿Se reporta un casi accidente?",
        "options": [
          "Sí",
          "No",
          "Solo si cuesta dinero"
        ],
        "correct": 0,
        "explanation": "Es información preventiva valiosa."
      }
    ]
  },
  {
    "id": 12,
    "title": "Normas y gestión HSE en México",
    "icon": "📋",
    "summary": "Cumplir exige identificar qué disposiciones aplican al centro de trabajo.",
    "lesson": "STPS: NOM-002 incendios, 004 maquinaria, 009 alturas, 017 EPP, 018 químicos, 019 comisiones, 026 señales, 029 instalaciones eléctricas, 030 servicios preventivos, 033 espacios confinados, 035 riesgos psicosociales. ISO 45001 trata sistemas de SST; ISO 14001 sistemas ambientales. No sustituyen obligaciones legales. PHVA: planear, hacer, verificar, actuar.",
    "example": "Una auditoría identifica brechas; una inspección verifica condiciones; indicadores permiten seguir desempeño.",
    "flow": "Planear → hacer → verificar → actuar",
    "questions": [
      {
        "prompt": "¿Qué norma trata EPP?",
        "options": [
          "NOM-017-STPS-2024",
          "NOM-002",
          "NOM-035"
        ],
        "correct": 0,
        "explanation": "La NOM-017 se refiere a selección, uso y manejo de EPP."
      },
      {
        "prompt": "¿Qué norma trata señalización?",
        "options": [
          "NOM-026-STPS-2008",
          "NOM-009",
          "NOM-033"
        ],
        "correct": 0,
        "explanation": "Incluye colores y señales de seguridad."
      },
      {
        "prompt": "¿Qué significa PHVA?",
        "options": [
          "Planear, hacer, verificar, actuar",
          "Proteger, hablar, vigilar, avisar",
          "Prever, huir, volver, apagar"
        ],
        "correct": 0,
        "explanation": "Es un ciclo de mejora continua."
      }
    ]
  }
];
const EXTRA = [
  [
    "Distingue un acto o condición insegura de una lesión: ambos se reportan según el procedimiento.",
    "La prevención es responsabilidad compartida, con obligaciones específicas de empleador y trabajadores.",
    "Si detectas peligro grave, aléjate, comunica y sigue los mecanismos de suspensión segura del trabajo.",
    "Ejercicio mental: identifica peligro, exposición, consecuencia y control en tu puesto."
  ],
  [
    "Probabilidad: posibilidad de que ocurra el evento; severidad: magnitud potencial de su consecuencia.",
    "Riesgo inicial: antes de controles; residual: después de implementar y verificar los controles.",
    "Una matriz no sustituye mediciones, criterios técnicos ni requisitos legales.",
    "Antes de iniciar, confirma personal autorizado, equipo, ambiente y cambios respecto a lo planeado."
  ],
  [
    "Eliminación: retirar la fuente del peligro; sustitución: reemplazarla por una alternativa menos peligrosa.",
    "Ingeniería: guardas, extracción localizada, separación física o automatización segura.",
    "Administración: procedimientos, capacitación, permisos, señalización y supervisión.",
    "El EPP depende de selección, uso y mantenimiento; verifica también si el control genera peligros nuevos."
  ],
  [
    "Cabeza: casco adecuado; ojos y cara: protección compatible con partículas, salpicaduras o radiación según exposición.",
    "Oído y respiración: selección según evaluación de exposición y requisitos aplicables.",
    "Manos y pies: materiales, resistencia y talla adecuados; evita guantes donde puedan generar atrapamiento según la tarea.",
    "Antes de usar: inspecciona, ajusta, confirma compatibilidad y conoce limitaciones y reemplazo."
  ],
  [
    "Pictogramas SGA: llama, corrosión, calavera, exclamación, peligro para la salud y otros según clasificación.",
    "La HDS tiene 16 secciones, entre ellas identificación de peligros, primeros auxilios, controles de exposición y derrames.",
    "No trasvases a envases de alimentos ni mezcles sustancias sin evaluación y autorización.",
    "Mantén etiquetas legibles, hojas accesibles y almacenamiento compatible."
  ],
  [
    "Conoce alarmas, rutas, punto de reunión, responsables y números de emergencia de tu centro.",
    "Clases comunes: A sólidos ordinarios, B líquidos/gases inflamables, C equipo eléctrico energizado, D metales combustibles y K aceites de cocina, según clasificación aplicable.",
    "No uses elevadores durante evacuación salvo que el plan y equipo específicamente lo permitan.",
    "En un conato, solo actúa si estás capacitado, tienes el agente adecuado y una salida segura; si no, evacúa."
  ],
  [
    "Una guarda retirada, un paro de emergencia o un botón apagado no prueban aislamiento.",
    "Identifica todas las fuentes de energía y posibles movimientos por gravedad o presión.",
    "El procedimiento LOTO debe definir responsables, dispositivos, verificación y restauración autorizada.",
    "No reinicies ni intervengas un equipo con bloqueo ajeno; comunica al responsable."
  ],
  [
    "En altura verifica superficies, protección colectiva, condiciones meteorológicas y rescate.",
    "En espacios confinados evalúa atmósfera, energías, acceso, comunicación y rescate según procedimiento.",
    "La autorización no elimina el riesgo: los controles deben mantenerse durante toda la actividad.",
    "Interrumpe el trabajo si cambian las condiciones o falla un control crítico."
  ],
  [
    "Diferencia peligro agudo de exposición crónica: ambos pueden causar daño.",
    "El control en la fuente suele ser preferible a limitar exclusivamente la exposición individual.",
    "Considera frecuencia, duración, intensidad y vías de exposición (inhalación, piel, ingestión).",
    "Reporta síntomas y condiciones; evaluación médica y mediciones corresponden a personal competente."
  ],
  [
    "Aspecto: consumo de agua; impacto: reducción de disponibilidad del recurso.",
    "Los residuos deben clasificarse, separarse y almacenarse conforme al procedimiento y normativa.",
    "No descargues sustancias al drenaje sin autorización; controla fugas y reporta desviaciones.",
    "Registra consumos, emisiones y residuos para encontrar oportunidades de reducción."
  ],
  [
    "Recoge hechos verificables, no suposiciones: qué ocurrió, dónde, cuándo y bajo qué condiciones.",
    "Distingue causas inmediatas (situación observada) de fallas sistémicas (diseño, mantenimiento, gestión).",
    "Una acción debe eliminar o reducir el riesgo, no limitarse a recordar que se tenga cuidado.",
    "Verifica implementación y eficacia; comunica lecciones aprendidas sin divulgar datos personales."
  ],
  [
    "NOM: requisito obligatorio cuando aplica; ISO: sistema de gestión que no reemplaza requisitos legales.",
    "Comisión de seguridad e higiene: participa en recorridos, identificación y seguimiento de condiciones.",
    "Indicadores reactivos: incidentes y lesiones; preventivos: inspecciones, capacitación y cierre de acciones.",
    "Consulta el marco normativo STPS según actividad, riesgos y centro de trabajo."
  ]
];
