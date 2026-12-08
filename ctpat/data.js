const MODULES = [
  {
    "id": 1,
    "title": "Fundamentos CTPAT",
    "icon": "🛡️",
    "summary": "CTPAT protege la cadena de suministro internacional.",
    "lesson": "Customs Trade Partnership Against Terrorism es un programa voluntario de U.S. Customs and Border Protection (CBP). Las empresas elegibles colaboran con CBP, implementan criterios mínimos de seguridad (MSC) y demuestran su cumplimiento. Los beneficios pueden incluir menos inspecciones y procesamiento prioritario; no garantizan evitar inspecciones.",
    "example": "Una maquiladora mexicana que exporta a EE. UU. protege su carga desde el origen hasta la entrega.",
    "flow": "Proveedor → planta → transporte → aduana → destino",
    "questions": [
      {
        "prompt": "¿Quién administra CTPAT?",
        "options": [
          "CBP de Estados Unidos",
          "STPS de México",
          "Una empresa de transporte"
        ],
        "correct": 0,
        "explanation": "CBP dirige el programa."
      },
      {
        "prompt": "¿La participación es voluntaria?",
        "options": [
          "Sí, para empresas elegibles",
          "No, es obligatoria para todas",
          "Solo para personas físicas"
        ],
        "correct": 0,
        "explanation": "La participación en el programa es voluntaria."
      },
      {
        "prompt": "¿CTPAT garantiza que nunca inspeccionen la carga?",
        "options": [
          "No",
          "Sí",
          "Solo los lunes"
        ],
        "correct": 0,
        "explanation": "Los beneficios no eliminan la autoridad de inspección."
      }
    ]
  },
  {
    "id": 2,
    "title": "Visión y responsabilidad",
    "icon": "🎯",
    "summary": "La dirección debe respaldar y mantener el programa de seguridad.",
    "lesson": "Define responsables, objetivos, políticas, recursos, comunicación y seguimiento. Integra seguridad con logística, recursos humanos, sistemas, compras y operaciones. Los responsables de CTPAT deben conocer los criterios y comunicar avances a la dirección.",
    "example": "La dirección revisa hallazgos de auditoría y asigna recursos para corregirlos.",
    "flow": "Compromiso → responsables → seguimiento → mejora",
    "questions": [
      {
        "prompt": "¿Quién respalda el programa?",
        "options": [
          "La alta dirección",
          "Solo el vigilante",
          "Solo el transportista"
        ],
        "correct": 0,
        "explanation": "La dirección asigna prioridades y recursos."
      },
      {
        "prompt": "¿Qué evidencia ayuda a demostrar gestión?",
        "options": [
          "Responsables, políticas y seguimiento",
          "Solo un logotipo",
          "Una promesa verbal"
        ],
        "correct": 0,
        "explanation": "La evidencia permite verificar implementación."
      },
      {
        "prompt": "¿CTPAT corresponde solo a vigilancia?",
        "options": [
          "No, involucra diversas áreas",
          "Sí",
          "Solo a contabilidad"
        ],
        "correct": 0,
        "explanation": "La cadena de suministro atraviesa varias funciones."
      }
    ]
  },
  {
    "id": 3,
    "title": "Evaluación de riesgos",
    "icon": "⚠️",
    "summary": "Identifica amenazas, vulnerabilidades y controles.",
    "lesson": "La evaluación analiza el contexto, los socios, procesos y trayectos de la cadena. Documenta amenazas y debilidades, estima riesgos, prioriza controles y revisa cambios. La frecuencia y alcance deben seguir el MSC aplicable.",
    "example": "Un cambio de proveedor o de operación exige revisar los riesgos asociados.",
    "flow": "Mapear → identificar → evaluar → controlar → revisar",
    "questions": [
      {
        "prompt": "¿Para qué sirve evaluar riesgos?",
        "options": [
          "Priorizar medidas de seguridad",
          "Evitar toda documentación",
          "Eliminar todas las inspecciones"
        ],
        "correct": 0,
        "explanation": "Permite decidir controles según exposición."
      },
      {
        "prompt": "¿Qué haces ante un cambio importante?",
        "options": [
          "Revisar la evaluación",
          "Ignorarlo",
          "Borrar registros"
        ],
        "correct": 0,
        "explanation": "Los riesgos pueden cambiar."
      },
      {
        "prompt": "¿Qué es una vulnerabilidad?",
        "options": [
          "Una debilidad de seguridad",
          "Un certificado",
          "Una mercancía"
        ],
        "correct": 0,
        "explanation": "Una debilidad puede facilitar un incidente."
      }
    ]
  },
  {
    "id": 4,
    "title": "Socios comerciales",
    "icon": "🤝",
    "summary": "Verifica que proveedores y transportistas cumplen medidas pertinentes.",
    "lesson": "Aplica selección y seguimiento documentados, basados en riesgo. Solicita evidencia adecuada, verifica la condición de certificación cuando proceda y evalúa a socios no certificados según el criterio aplicable. Revisa subcontratación y cambios relevantes.",
    "example": "Antes de contratar un transportista, compras y seguridad verifican antecedentes empresariales y controles.",
    "flow": "Seleccionar → verificar → contratar → monitorear",
    "questions": [
      {
        "prompt": "¿Cómo seleccionas un socio?",
        "options": [
          "Con criterios documentados y basados en riesgo",
          "Solo por precio",
          "Sin verificar"
        ],
        "correct": 0,
        "explanation": "La evaluación reduce riesgos de terceros."
      },
      {
        "prompt": "¿Se monitorea a socios existentes?",
        "options": [
          "Sí, según riesgo y criterios",
          "No, nunca",
          "Solo al terminar contrato"
        ],
        "correct": 0,
        "explanation": "Las condiciones pueden cambiar."
      },
      {
        "prompt": "¿Qué haces con una brecha relevante?",
        "options": [
          "Solicitar corrección y evaluar continuidad",
          "Ocultarla",
          "Eliminar evidencias"
        ],
        "correct": 0,
        "explanation": "El seguimiento debe gestionar la brecha."
      }
    ]
  },
  {
    "id": 5,
    "title": "Ciberseguridad",
    "icon": "💻",
    "summary": "Protege sistemas, cuentas e información de la cadena.",
    "lesson": "Usa controles de acceso, cuentas individuales, autenticación apropiada, actualizaciones, copias de seguridad, capacitación y respuesta a incidentes. Aplica pruebas de seguridad y corrige hallazgos conforme a los criterios y riesgos.",
    "example": "Un correo sospechoso solicita modificar datos de un embarque: verifica por un canal conocido antes de actuar.",
    "flow": "Prevenir → detectar → reportar → recuperar",
    "questions": [
      {
        "prompt": "¿Qué haces ante un correo sospechoso?",
        "options": [
          "Reportar y verificar por canal autorizado",
          "Abrir el adjunto",
          "Compartir contraseñas"
        ],
        "correct": 0,
        "explanation": "La verificación evita fraudes."
      },
      {
        "prompt": "¿Qué significa mínimo privilegio?",
        "options": [
          "Solo acceso necesario para la función",
          "Acceso total para todos",
          "No usar cuentas"
        ],
        "correct": 0,
        "explanation": "Reduce accesos innecesarios."
      },
      {
        "prompt": "¿Para qué sirven los respaldos?",
        "options": [
          "Recuperar información",
          "Compartir claves",
          "Eliminar controles"
        ],
        "correct": 0,
        "explanation": "Apoyan continuidad y recuperación."
      }
    ]
  },
  {
    "id": 6,
    "title": "Vehículos y unidades de carga",
    "icon": "🚛",
    "summary": "Verifica la integridad de la unidad mediante procedimientos autorizados.",
    "lesson": "La empresa establece inspecciones de seguridad y agrícolas según tipo de unidad y criterios aplicables. Personal capacitado registra resultados antes de operaciones relevantes. Ante señales de manipulación o anomalías, suspende la operación y escala al responsable.",
    "example": "Se detecta daño no explicado durante una inspección: se documenta y el responsable determina la acción.",
    "flow": "Inspeccionar → registrar → autorizar → custodiar",
    "questions": [
      {
        "prompt": "¿Quién debe inspeccionar la unidad?",
        "options": [
          "Personal capacitado según procedimiento",
          "Cualquier persona sin instrucción",
          "Solo el comprador"
        ],
        "correct": 0,
        "explanation": "La inspección requiere competencia."
      },
      {
        "prompt": "¿Qué haces si detectas una anomalía?",
        "options": [
          "Detener y reportar conforme al protocolo",
          "Continuar sin registro",
          "Ocultarla"
        ],
        "correct": 0,
        "explanation": "Se debe evaluar la integridad antes de continuar."
      },
      {
        "prompt": "¿Qué conserva evidencia?",
        "options": [
          "Registro de inspección",
          "Un comentario informal únicamente",
          "Borrar fotografías"
        ],
        "correct": 0,
        "explanation": "Los registros permiten seguimiento."
      }
    ]
  },
  {
    "id": 7,
    "title": "Seguridad de sellos",
    "icon": "🔐",
    "summary": "Mantén trazabilidad del sello y reporta discrepancias.",
    "lesson": "Utiliza sellos de alta seguridad que cumplan el estándar ISO 17712 cuando el criterio aplicable lo exige. Gestiona su custodia, asignación, colocación y verificación por personal autorizado. Registra identificadores y discrepancias; no sustituyas ni abras sellos fuera del procedimiento.",
    "example": "El número del sello no coincide con el documento: se detiene la liberación y se reporta.",
    "flow": "Custodiar → asignar → verificar → registrar",
    "questions": [
      {
        "prompt": "¿Qué estándar corresponde a sellos de alta seguridad?",
        "options": [
          "ISO 17712",
          "ISO 14001",
          "NOM-035"
        ],
        "correct": 0,
        "explanation": "ISO 17712 se refiere a sellos mecánicos para contenedores."
      },
      {
        "prompt": "¿Qué haces si el número no coincide?",
        "options": [
          "Detener y reportar",
          "Cambiar el documento sin autorización",
          "Continuar"
        ],
        "correct": 0,
        "explanation": "Es una discrepancia que requiere revisión."
      },
      {
        "prompt": "¿Un sello reemplaza los controles restantes?",
        "options": [
          "No",
          "Sí",
          "Solo con carga pequeña"
        ],
        "correct": 0,
        "explanation": "Es un control dentro de un sistema integral."
      }
    ]
  },
  {
    "id": 8,
    "title": "Seguridad de procedimientos",
    "icon": "📋",
    "summary": "Protege la exactitud de documentos y operaciones.",
    "lesson": "Define procedimientos para recepción, almacenamiento, carga, despacho, cadena de custodia y discrepancias. Concilia cantidades y documentos, controla cambios y registra personas autorizadas. Escala eventos sospechosos y conserva evidencia según política.",
    "example": "El conteo de mercancía no coincide con el registro: se investiga antes de liberar.",
    "flow": "Recibir → verificar → documentar → despachar",
    "questions": [
      {
        "prompt": "¿Qué haces con un faltante?",
        "options": [
          "Registrar y escalar",
          "Inventar cantidades",
          "Liberar sin revisar"
        ],
        "correct": 0,
        "explanation": "La discrepancia debe investigarse."
      },
      {
        "prompt": "¿Por qué verificar documentación?",
        "options": [
          "Para mantener trazabilidad y exactitud",
          "Para evitar toda inspección",
          "Solo por apariencia"
        ],
        "correct": 0,
        "explanation": "Permite comprobar la operación."
      },
      {
        "prompt": "¿Quién modifica datos sensibles?",
        "options": [
          "Personal autorizado",
          "Cualquier visitante",
          "Un proveedor sin permiso"
        ],
        "correct": 0,
        "explanation": "El acceso controlado protege la información."
      }
    ]
  },
  {
    "id": 9,
    "title": "Seguridad agrícola",
    "icon": "🌱",
    "summary": "Evita contaminación por plagas y material agrícola no autorizado.",
    "lesson": "Incorpora inspecciones y limpieza conforme al procedimiento y requisitos aplicables. Identifica signos de contaminación y reporta al personal responsable. Los embalajes de madera sujetos a NIMF 15 deben cumplir sus requisitos cuando proceda.",
    "example": "Se observa material vegetal sospechoso en una unidad: se detiene su liberación y se consulta el protocolo.",
    "flow": "Observar → reportar → gestionar → verificar",
    "questions": [
      {
        "prompt": "¿Qué busca la seguridad agrícola?",
        "options": [
          "Prevenir introducción de plagas",
          "Aumentar peso de carga",
          "Eliminar documentos"
        ],
        "correct": 0,
        "explanation": "Protege la agricultura y los ecosistemas."
      },
      {
        "prompt": "¿Qué haces ante posible contaminación?",
        "options": [
          "Reportar y seguir el procedimiento",
          "Ignorarla",
          "Liberar sin revisar"
        ],
        "correct": 0,
        "explanation": "La empresa debe gestionar el hallazgo."
      },
      {
        "prompt": "¿A qué se refiere NIMF 15?",
        "options": [
          "Embalajes de madera en comercio internacional",
          "Contraseñas",
          "Cascos"
        ],
        "correct": 0,
        "explanation": "Es una norma fitosanitaria internacional."
      }
    ]
  },
  {
    "id": 10,
    "title": "Seguridad física y accesos",
    "icon": "🏢",
    "summary": "Solo personas autorizadas deben acceder a áreas restringidas.",
    "lesson": "Mantén barreras, iluminación, vigilancia y controles de ingreso adecuados al riesgo. Registra visitantes, confirma identidad y autorización, entrega credenciales según política y controla llaves. Reporta presencia no autorizada sin exponerte.",
    "example": "Un visitante llega sin autorización: recepción verifica con su anfitrión antes de permitir el ingreso.",
    "flow": "Identificar → autorizar → registrar → supervisar",
    "questions": [
      {
        "prompt": "¿Qué haces con un visitante sin autorización?",
        "options": [
          "Verificar antes de permitir acceso",
          "Dejarlo pasar",
          "Prestar tu credencial"
        ],
        "correct": 0,
        "explanation": "El acceso debe estar autorizado."
      },
      {
        "prompt": "¿Qué protege la seguridad física?",
        "options": [
          "Instalaciones y áreas de carga",
          "Solo contraseñas",
          "El salario"
        ],
        "correct": 0,
        "explanation": "Las barreras y controles físicos reducen accesos indebidos."
      },
      {
        "prompt": "¿Se comparte una credencial?",
        "options": [
          "No",
          "Sí, libremente",
          "Solo con amigos"
        ],
        "correct": 0,
        "explanation": "Es personal y su uso debe controlarse."
      }
    ]
  },
  {
    "id": 11,
    "title": "Seguridad del personal y capacitación",
    "icon": "👥",
    "summary": "Personas informadas y autorizadas sostienen la seguridad.",
    "lesson": "Implementa selección y revisión del personal conforme a legislación aplicable, altas y bajas de accesos, formación inicial y periódica, reconocimiento de incidentes y canales de reporte. Registra capacitación y evalúa comprensión.",
    "example": "Al terminar una relación laboral se revocan los accesos según procedimiento.",
    "flow": "Seleccionar → capacitar → evaluar → mantener",
    "questions": [
      {
        "prompt": "¿Qué haces con accesos al terminar una relación laboral?",
        "options": [
          "Revocarlos según procedimiento",
          "Mantenerlos indefinidamente",
          "Compartirlos con terceros"
        ],
        "correct": 0,
        "explanation": "Reduce accesos no autorizados."
      },
      {
        "prompt": "¿Qué demuestra la capacitación?",
        "options": [
          "Registro y evaluación de comprensión",
          "Solo asistencia sin evidencia",
          "Un mensaje informal"
        ],
        "correct": 0,
        "explanation": "La evidencia muestra alcance y aprendizaje."
      },
      {
        "prompt": "¿Cómo reportas actividad sospechosa?",
        "options": [
          "Por el canal interno autorizado",
          "En redes sociales",
          "Confrontando al sospechoso"
        ],
        "correct": 0,
        "explanation": "Protege a las personas y la investigación."
      }
    ]
  },
  {
    "id": 12,
    "title": "Validación, auditoría e incidentes",
    "icon": "🔍",
    "summary": "Demuestra cumplimiento y mejora continua.",
    "lesson": "La empresa elegible presenta su perfil de seguridad a CBP y sigue el proceso de certificación y validación. Distingue criterios obligatorios (must) de recomendaciones (should) según el documento aplicable. Realiza revisiones internas, registra hallazgos, corrige causas y reporta incidentes conforme al protocolo.",
    "example": "Una auditoría detecta una brecha: se asignan responsable, plazo y evidencia de cierre.",
    "flow": "Evaluar → documentar → corregir → verificar",
    "questions": [
      {
        "prompt": "¿Quién valida el programa CTPAT?",
        "options": [
          "CBP",
          "Cualquier instructor",
          "El empleado individual"
        ],
        "correct": 0,
        "explanation": "CBP evalúa el cumplimiento del programa."
      },
      {
        "prompt": "¿Qué debe incluir una acción correctiva?",
        "options": [
          "Responsable, plazo y evidencia",
          "Solo una promesa",
          "Eliminar el hallazgo"
        ],
        "correct": 0,
        "explanation": "Permite comprobar la corrección."
      },
      {
        "prompt": "¿Qué significa must en los MSC?",
        "options": [
          "Requisito obligatorio aplicable",
          "Sugerencia opcional",
          "Nombre de un sello"
        ],
        "correct": 0,
        "explanation": "Distingue requisitos de recomendaciones."
      }
    ]
  }
];
const EXTRA = [
  [
    "CTPAT no sustituye HSE: HSE protege salud, seguridad ocupacional y ambiente; CTPAT se centra en seguridad de la cadena de suministro.",
    "La participación depende de elegibilidad por tipo de entidad; no se obtiene certificación individual al aprobar este curso.",
    "La empresa debe revisar los MSC específicos de su categoría y mantener evidencia de cumplimiento."
  ],
  [
    "La seguridad es parte de la cultura organizacional.",
    "La dirección debe conocer el estado del programa y apoyar acciones correctivas.",
    "Las políticas deben convertirse en prácticas verificables."
  ],
  [
    "Amenaza: situación que puede producir daño; vulnerabilidad: debilidad que facilita su ocurrencia.",
    "Riesgo residual es el riesgo que permanece después de controles.",
    "Una evaluación debe ser documentada y revisada cuando cambian circunstancias relevantes."
  ],
  [
    "La certificación del socio no sustituye toda debida diligencia.",
    "La evaluación puede incluir cuestionarios, evidencias y visitas autorizadas.",
    "Documenta decisiones, hallazgos y acciones correctivas."
  ],
  [
    "Evita compartir contraseñas y aplica mínimos privilegios.",
    "Protege documentos de embarque y datos de clientes.",
    "Reporta mensajes sospechosos por los canales internos."
  ],
  [
    "Usa listas de verificación aprobadas por la empresa.",
    "No manipules objetos sospechosos ni improvises reparaciones.",
    "La inspección no equivale a autorización aduanera."
  ],
  [
    "El sello permite detectar indicios de manipulación; no garantiza por sí solo la integridad.",
    "Conserva evidencia de discrepancias.",
    "No se debe usar un sello de procedencia no autorizada."
  ],
  [
    "La información del embarque debe ser exacta y protegida.",
    "Separa responsabilidades cuando sea apropiado.",
    "Reporta faltantes, sobrantes y cambios no autorizados."
  ],
  [
    "La seguridad agrícola protege contra introducción de plagas.",
    "NIMF 15 se refiere a embalajes de madera en comercio internacional, con excepciones y condiciones.",
    "No improvises tratamientos ni elimines evidencia de una incidencia."
  ],
  [
    "Seguridad física protege instalaciones; control de acceso regula quién puede entrar.",
    "Credenciales, llaves y permisos se revocan cuando corresponde.",
    "No confrontes una situación peligrosa: avisa a seguridad."
  ],
  [
    "Protege la privacidad y respeta legislación laboral.",
    "Enseña a reconocer y reportar irregularidades sin confrontación.",
    "La capacitación debe ser pertinente al puesto y quedar documentada."
  ],
  [
    "Certificación y validación son etapas distintas del programa.",
    "No todos los criterios son idénticos para cada entidad.",
    "No es una certificación personal ni una garantía de despacho."
  ]
];
