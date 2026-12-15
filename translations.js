/* =====================================================
   L'Ametller · Translation system
   Languages: ca (default), es, en, fr
   ===================================================== */

const T = {
  ca: {
    /* — NAV — */
    nav_home:      "Inici",
    nav_casa:      "La casa",
    nav_entorn:    "L'entorn",
    nav_ubicacio:  "Ubicació",
    nav_contacte:  "Contacte",
    nav_reservar:  "Reservar",
    brand_sub:     "Casa de poble · Ordis",

    /* — HERO (index) — */
    faq_eyebrow:       "— Preguntes freqüents",
    faq_h2:            "Les preguntes<br/><em>que ens feu.</em>",
    faq_q1:            "És apta de debò per a 13 persones?",
    faq_a1:            "Sí. La casa té cinc habitacions i dos banys complets, amb capacitat real per a 13 persones. El menjador i la taula exterior són per a tretze coberts, de manera que tot el grup pot sopar junt sense dividir-se.",
    faq_q2:            "Hi ha piscina per als nens?",
    faq_a2:            "Sí. Hi ha una piscina petita pensada per a nens, amb quatre gandules al voltant i un inflable infantil. No és una piscina de mida adulta: és una piscina de poca fondària perquè la canalla s'hi banyi amb tranquil·litat.",
    faq_q3:            "Com són el jardí i la barbacoa?",
    faq_a3:            "El jardí fa uns 800 m² i envolta tota la casa. Hi ha barbacoa, taula exterior per a tretze, zona chill·out amb gandules, pista de vòlei, taula de ping-pong i cistella de bàsquet. L'espai exterior és el centre de la vida a la casa.",
    faq_q4:            "S'accepten gossos?",
    faq_a4:            "Els gossos no poden entrar a l'interior de la casa, però són benvinguts al jardí. Si veniu amb gos, escriviu-nos abans de reservar i ho parlem: ho valorem cas per cas.",
    faq_q5:            "Quins són els horaris d'entrada i sortida?",
    faq_a5:            "L'entrada és a partir de les 16 h i la sortida, abans de les 11 h. Si necessiteu flexibilitat amb els horaris, demaneu-nos-ho i mirem d'adaptar-nos.",
    faq_q6:            "A quina distància queden la platja i Figueres?",
    faq_a6:            "Les platges de Roses, l'Escala i Empúries són a uns 20 minuts en cotxe. Figueres i Besalú, a uns 15 minuts. Banyoles, a 20, i Cadaqués, a uns 45. La casa queda a un quart d'hora de l'AP-7.",
    faq_q7:            "Es poden fer celebracions familiars?",
    faq_a7:            "Sí. És una casa pensada per a grups: aniversaris, retrobaments familiars i celebracions hi encaixen bé, amb la taula gran per a tretze i el jardí. Escriviu-nos explicant què teniu pensat i ho acabem de concretar.",
    hero_overline: "— Ordis · Alt Empordà",
    hero_title:    "Casa de poble per a grups a l'<em>Alt Empordà</em>.",
    hero_cap:      "13 persones · 5 habitacions",
    hero_ext:      "Jardí · piscina infantil · barbacoa · vòlei",
    hero_sea:      "20 min · Roses, l'Escala, Empúries",
    hero_scroll:   "Desplaça",

    /* — INTRO BAND — */
    intro_eyebrow: "— La casa",
    intro_h2:      "Una casa gran,<br/><em>pensada per a grups.</em>",
    intro_p1:      "L'Ametller és una casa de poble familiar amb capacitat per a 13 persones al cor de l'Empordà. Cinc habitacions, dos banys, cuina independent equipada i un jardí gran amb piscina petita per a nens, 4 gandules, inflable infantil, barbacoa i pista de vòlei.",
    intro_p2:      "A uns 20 minuts de Roses, l'Escala i Empúries, a 45 de Cadaqués, a 15 de Figueres i Besalú, i a 20 de Banyoles. La casa és la base: mar al matí, pobles medievals a la tarda i sopars al jardí.",
    stat_hab:      "Habitacions",
    stat_places:   "Places",
    stat_banys:    "Banys complets",
    stat_jardi:    "Jardí",

    /* — LA CASA SECTION — */
    lacasa_h2:     "La casa<br/><em>i el jardí.</em>",
    lacasa_p:      "Un jardí gran que envolta tota la casa: piscina petita per a nens, 4 gandules, inflable infantil, zona chill·out, xarxa de vòlei i barbacoa.",
    lacasa_cap_n:  "02 — Jardí · 800 m²",
    lacasa_cap_h3: "L'espai que marca la diferència",
    lacasa_cap_p:  "Piscina petita per a nens, barbacoa al jardí, 4 gandules, inflable infantil, xarxa de vòlei i zona chill·out.",
    lacasa_pill:   "Veure tota la casa",
    lacasa_f1k:    "Piscina petita", lacasa_f1v: "Per als nens",
    lacasa_f2k:    "Barbacoa",       lacasa_f2v: "Al jardí",
    lacasa_f3k:    "Gandules",     lacasa_f3v: "Zona chill·out",
    lacasa_f4k:    "Vòlei",        lacasa_f4v: "Xarxa al jardí",

    /* — ENTORN — */
    entorn_h2:     "L'Empordà,<br/><em>a tocar del mar.</em>",
    entorn_p:      "Al cor de l'Empordà: a uns 20 minuts de Roses, l'Escala i Empúries, a 45 de Cadaqués, a 15 de Figueres i Besalú, i a 20 de Banyoles.",
    entorn_link:   "Tot l'entorn",
    entorn_also:   "També · Roses, Cap de Creus, Empuriabrava, Besalú, Peralada, Castelló d'Empúries",

    /* — REVIEWS — */
    reviews_h2:    "El que diuen<br/><em>els qui hi han estat</em>.",
    reviews_lbl:   "ressenyes",

    /* — CTA — */
    cta_eyebrow:   "— Veniu",
    cta_h2:        "Veniu a viure l'Empordà,<br/><em>una setmana</em>.",
    cta_p:         "Responem en menys de 24 hores. Si voleu venir-la a veure abans de reservar, som a quinze minuts de l'AP-7.",
    cta_btn:       "Comprovar disponibilitat",

    /* — FOOTER — */
    footer_la_casa_col: "La casa",
    footer_contact_col: "Contacte",
    footer_write:       "Escriviu-nos",
    footer_legal:       "Seguiu-nos · Instagram",

    /* — LA CASA page — */
    page_lacasa_bc:    "L'Ametller / La casa",
    page_lacasa_h1:    "La casa,<br/><em>per dins</em>.",
    page_lacasa_lede:  "Cinc habitacions, dos banys, cuina independent totalment equipada, zones d'estar àmplies i un jardí amb piscina petita per a nens, barbacoa, 4 gandules, inflable infantil i pista de vòlei.",
    room_living_num:   "01 — Planta baixa · 48 m²",
    room_living_h2:    "Menjador<br/>i <em>sala d'estar</em>",
    room_living_p:     "Una sala llarga, assolellada, amb sofàs profunds i taula gran per tretze, i vistes al jardí. El cor de la casa: llargues sobretaules, tardes de cartes, partides de Trivial.",
    room_kitchen_num:  "02 — Planta baixa · 22 m²",
    room_kitchen_h2:   "Cuina<br/><em>independent</em>",
    room_kitchen_p:    "Cuina independent, separada del menjador, totalment equipada: forn, vitroceràmica, rentavaixelles, nevera gran, llar de foc, cafetera exprés i italiana. Pensada per cuinar de debò.",
    room_garden_num:   "01 — Exterior · 800 m²",
    room_garden_h2:    "Jardí,<br/><em>piscina i barbacoa</em>",
    room_garden_p:     "Piscina petita per a nens, barbacoa al jardí, 4 gandules, inflable infantil, zona chill·out, jardí gran i pista de vòlei. L'espai exterior és el centre de la vida a la casa.",
    gallery_h2:        "Galeria <em>completa</em>",
    spec_cap:          "Capacitat", spec_cap_v: "13 persones",
    spec_hab:          "Habitacions", spec_hab_v: "5",
    spec_ban:          "Banys", spec_ban_v: "2 complets",
    spec_ext:          "Exterior", spec_ext_v: "Piscina petita nens · BBQ",
    spec_jard:         "Jardí", spec_jard_v: "800 m²",
    spec_plant:        "Plantes", spec_plant_v: "2 + terrassa",
    layout_eyebrow:    "— Distribució",
    layout_h2:         "Com està<br/><em>distribuïda</em>.",
    layout_p:          "Esquema orientatiu de la planta baixa segons la distribució real: la cuina és independent, el menjador ocupa l'espai central i la terrassa coberta connecta directament amb el jardí i la pista de vòlei.",
    layout_bath:       "Bany 1<small>Planta baixa</small>",
    layout_bed:        "Habitació 1<small>Independent</small>",
    layout_hall:       "Passadís",
    layout_kitchen:    "Cuina<small>Independent</small>",
    layout_vestibule:  "Vestíbul",
    layout_living:     "Menjador<small>Espai central</small>",
    layout_terrace:    "Terrassa coberta",
    layout_garden:     "Jardí · pista de vòlei",

    /* — CONTACTE page — */
    contact_h1:        "Escriviu-nos,<br/><em>responem el mateix dia</em>.",
    contact_p:         "Si voleu venir a veure-la abans de reservar o preguntar qualsevol cosa — feu-nos arribar el missatge.",
    contact_form_h2:   "Un missatge.",
    contact_send:      "Enviar missatge",
    contact_success_h: "Rebut. Gràcies.",
    contact_success_p: "T'escrivim de tornada en poques hores. Si és urgent, truca'ns al +34 629 32 43 96.",

    /* — UBICACIÓ page — */
    ubic_h1:          "On som,<br/><em>i com s'hi arriba</em>.",
    ubic_distancias_h2: "Al cor<br/>de <em>l'Empordà</em>.",
    ubic_arrive_h2:   "Com s'hi<br/><em>arriba</em>.",
    ubic_map_h: "L'Empordà<br/><em>en un cop d'ull</em>.",
    ubic_map_p: "La casa és a Ordis, al cor de l'Empordà, a uns 20 minuts de la costa.",

    /* — L'ENTORN page — */
    entorn_h1:         "L'<em>Empordà</em><br/>al voltant.",
    entorn_costa_h2:   "La <em>costa.</em>",
    entorn_interior_h2: "L'<em>interior.</em>",
    entorn_dali_h2:    "El Triangle<br/><em>Dalí.</em>",

    /* — RESERVAR page — */
    res_h1:            "Reservar<br/><em>L'Ametller</em>.",
    res_lede:          "Trieu les dates, ompliu el formulari i us confirmem en menys de 24 hores. La reserva només es confirma quan rebeu correu nostre — no us cobrem res abans.",
    res_conditions_h2: "Les <em>condicions</em>.",
    res_send:          "Enviar sol·licitud",
    res_tarifes_h2:    "Les <em>tarifes</em>.",
    rate_gen_abr:      "Gener — Abril",
    rate_maig:         "Maig",
    rate_juny:         "Juny",
    rate_juliol:       "Juliol",
    rate_agost:        "Agost",
    rate_setembre:     "Setembre",
    rate_oct_des:      "Octubre — Desembre",
    rate_especials:    "— Períodes especials",
    rate_santjoan:     "Sant Joan <small>23–24 juny</small>",
    rate_purissima:    "Pont de la Puríssima <small>5–8 desembre</small>",
    rate_nadal:        "Nadal <small>24 desembre – 1 gener</small>",
    res_baixa_h:       "Temporada baixa",
    res_baixa_desc:    "Fora de juliol, agost, Nadal i festius",
    res_baixa_min:     "— Mínim 2 nits",
    res_alta_h:        "Temporada alta",
    res_alta_desc:     "Juliol · Agost · Nadal · Festius",
    res_alta_min:      "— Mínim 3–4 nits",
    res_tarifes_note:  "Preu final sense sorpreses — neteja final i llençols inclosos.",
  },

  es: {
    nav_home:      "Inicio",
    nav_casa:      "La casa",
    nav_entorn:    "El entorno",
    nav_ubicacio:  "Ubicación",
    nav_contacte:  "Contacto",
    nav_reservar:  "Reservar",
    brand_sub:     "Casa de pueblo · Ordis",

    faq_eyebrow:       "— Preguntas frecuentes",
    faq_h2:            "Las preguntas<br/><em>que nos hacéis.</em>",
    faq_q1:            "¿Es apta de verdad para 13 personas?",
    faq_a1:            "Sí. La casa tiene cinco habitaciones y dos baños completos, con capacidad real para 13 personas. El comedor y la mesa exterior son para trece cubiertos, así que todo el grupo puede cenar junto sin dividirse.",
    faq_q2:            "¿Hay piscina para los niños?",
    faq_a2:            "Sí. Hay una piscina pequeña pensada para niños, con cuatro tumbonas alrededor y un castillo hinchable. No es una piscina de tamaño adulto: es de poca profundidad para que los niños se bañen con tranquilidad.",
    faq_q3:            "¿Cómo son el jardín y la barbacoa?",
    faq_a3:            "El jardín mide unos 800 m² y rodea toda la casa. Hay barbacoa, mesa exterior para trece, zona chill·out con tumbonas, pista de vóley, mesa de ping-pong y canasta de baloncesto. El espacio exterior es el centro de la vida en la casa.",
    faq_q4:            "¿Se aceptan perros?",
    faq_a4:            "Los perros no pueden entrar en el interior de la casa, pero son bienvenidos en el jardín. Si venís con perro, escribidnos antes de reservar y lo hablamos: lo valoramos caso por caso.",
    faq_q5:            "¿Cuáles son los horarios de entrada y salida?",
    faq_a5:            "La entrada es a partir de las 16 h y la salida, antes de las 11 h. Si necesitáis flexibilidad con los horarios, pedídnoslo e intentamos adaptarnos.",
    faq_q6:            "¿A qué distancia quedan la playa y Figueres?",
    faq_a6:            "Las playas de Roses, l'Escala y Empúries están a unos 20 minutos en coche. Figueres y Besalú, a unos 15 minutos. Banyoles, a 20, y Cadaqués, a unos 45. La casa queda a un cuarto de hora de la AP-7.",
    faq_q7:            "¿Se pueden hacer celebraciones familiares?",
    faq_a7:            "Sí. Es una casa pensada para grupos: cumpleaños, reencuentros familiares y celebraciones encajan bien, con la mesa grande para trece y el jardín. Escribidnos contando qué tenéis pensado y lo concretamos.",
    hero_overline: "— Ordis · Alt Empordà",
    hero_title:    "Casa de pueblo para grupos en el <em>Alt Empordà</em>.",
    hero_cap:      "13 personas · 5 habitaciones",
    hero_ext:      "Jardín · piscina infantil · barbacoa · vóley",
    hero_sea:      "20 min · Roses, l'Escala, Empúries",
    hero_scroll:   "Desplaza",

    intro_eyebrow: "— La casa",
    intro_h2:      "Una casa grande,<br/><em>pensada para grupos.</em>",
    intro_p1:      "L'Ametller es una casa de pueblo familiar con capacidad para 13 personas en el corazón del Empordà. Cinco habitaciones, dos baños, cocina independiente equipada y un jardín amplio con piscina pequeña para niños, 4 tumbonas, castillo hinchable, barbacoa y pista de vóley.",
    intro_p2:      "A unos 20 minutos de Roses, l'Escala y Empúries, a 45 de Cadaqués, a 15 de Figueres y Besalú, y a 20 de Banyoles. La casa es la base: mar por la mañana, pueblos medievales por la tarde y cenas en el jardín.",
    stat_hab:      "Habitaciones",
    stat_places:   "Plazas",
    stat_banys:    "Baños completos",
    stat_jardi:    "Jardín",

    lacasa_h2:     "La casa<br/><em>y el jardín.</em>",
    lacasa_p:      "Un jardín grande que rodea toda la casa: piscina pequeña para niños, 4 tumbonas, castillo hinchable, zona chill·out, red de vóley y barbacoa.",
    lacasa_cap_n:  "02 — Jardín · 800 m²",
    lacasa_cap_h3: "El espacio que marca la diferencia",
    lacasa_cap_p:  "Piscina pequeña para niños, barbacoa en el jardín, 4 tumbonas, castillo hinchable, red de vóley y zona chill·out.",
    lacasa_pill:   "Ver toda la casa",
    lacasa_f1k:    "Piscina pequeña", lacasa_f1v: "Para niños",
    lacasa_f2k:    "Barbacoa",        lacasa_f2v: "En el jardín",
    lacasa_f3k:    "Tumbonas",     lacasa_f3v: "Zona chill·out",
    lacasa_f4k:    "Vóley",        lacasa_f4v: "Red en el jardín",

    entorn_h2:   "El Empordà,<br/><em>junto al mar.</em>",
    entorn_p:    "En el corazón del Empordà: a unos 20 minutos de Roses, l'Escala y Empúries, a 45 de Cadaqués, a 15 de Figueres y Besalú, y a 20 de Banyoles.",
    entorn_link: "Todo el entorno",
    entorn_also: "También · Roses, Cap de Creus, Empuriabrava, Besalú, Peralada, Castelló d'Empúries",

    reviews_h2:  "Lo que dicen<br/><em>los que han estado</em>.",
    reviews_lbl: "reseñas",

    cta_eyebrow: "— Venid",
    cta_h2:      "Venid a vivir el Empordà,<br/><em>una semana</em>.",
    cta_p:       "Respondemos en menos de 24 horas. Si queréis verla antes de reservar, estamos a quince minutos de la AP-7.",
    cta_btn:     "Comprobar disponibilidad",

    footer_la_casa_col: "La casa",
    footer_contact_col: "Contacto",
    footer_write:       "Escríbenos",
    footer_legal:       "Síguenos · Instagram",

    page_lacasa_bc:    "L'Ametller / La casa",
    page_lacasa_h1:    "La casa,<br/><em>por dentro</em>.",
    page_lacasa_lede:  "Cinco habitaciones, dos baños, cocina independiente totalmente equipada, amplias zonas de estar y un jardín con piscina pequeña para niños, barbacoa, 4 tumbonas, castillo hinchable y pista de vóley.",
    room_living_num:   "01 — Planta baja · 48 m²",
    room_living_h2:    "Comedor<br/>y <em>sala de estar</em>",
    room_living_p:     "Una sala larga, soleada, con sofás profundos y mesa grande para trece, y vistas al jardín. El corazón de la casa: largas sobremesas, tardes de cartas, partidas de Trivial.",
    room_kitchen_num:  "02 — Planta baja · 22 m²",
    room_kitchen_h2:   "Cocina<br/><em>independiente</em>",
    room_kitchen_p:    "Cocina independiente, separada del comedor, totalmente equipada: horno, vitrocerámica, lavavajillas, 1 nevera grande, chimenea propia, cafetera exprés e italiana. Pensada para cocinar de verdad.",
    room_garden_num:   "01 — Exterior · 800 m²",
    room_garden_h2:    "Jardín,<br/><em>piscina y barbacoa</em>",
    room_garden_p:     "Piscina pequeña para niños, barbacoa en el jardín, 4 tumbonas, castillo hinchable, zona chill·out, jardín grande y pista de vóley. El exterior es el centro de la vida en la casa.",
    gallery_h2:        "Galería <em>completa</em>",
    spec_cap: "Capacidad", spec_cap_v: "13 personas",
    spec_hab: "Habitaciones", spec_hab_v: "5",
    spec_ban: "Baños", spec_ban_v: "2 completos",
    spec_ext: "Exterior", spec_ext_v: "Piscina pequeña niños · BBQ",
    spec_jard: "Jardín", spec_jard_v: "800 m²",
    spec_plant: "Plantas", spec_plant_v: "2 + terraza",
    layout_eyebrow:    "— Distribución",
    layout_h2:         "Cómo está<br/><em>distribuida</em>.",
    layout_p:          "Esquema orientativo de la planta baja según la distribución real: la cocina es independiente, el comedor ocupa el espacio central y la terraza cubierta conecta directamente con el jardín y la pista de vóley.",
    layout_bath:       "Baño 1<small>Planta baja</small>",
    layout_bed:        "Habitación 1<small>Independiente</small>",
    layout_hall:       "Pasillo",
    layout_kitchen:    "Cocina<small>Independiente</small>",
    layout_vestibule:  "Vestíbulo",
    layout_living:     "Comedor<small>Espacio central</small>",
    layout_terrace:    "Terraza cubierta",
    layout_garden:     "Jardín · pista de vóley",

    contact_h1:        "Escríbenos,<br/><em>respondemos el mismo día</em>.",
    contact_p:         "Si queréis venir a verla antes de reservar o hacer cualquier pregunta — mandadnos un mensaje.",
    contact_form_h2:   "Un mensaje.",
    contact_send:      "Enviar mensaje",
    contact_success_h: "Recibido. Gracias.",
    contact_success_p: "Os escribimos de vuelta en pocas horas. Si es urgente, llamadnos al +34 629 32 43 96.",

    ubic_h1:          "Dónde estamos,<br/><em>y cómo llegar</em>.",
    ubic_distancias_h2: "En el corazón<br/>del <em>Empordà</em>.",
    ubic_arrive_h2:   "Cómo<br/><em>llegar</em>.",
    ubic_map_h: "El Empordà<br/><em>de un vistazo</em>.",
    ubic_map_p: "La casa está en Ordis, en el corazón del Empordà, a unos 20 minutos de la costa.",

    entorn_h1:         "El <em>Empordà</em>,<br/>a tu alrededor.",
    entorn_costa_h2:   "La <em>costa.</em>",
    entorn_interior_h2: "El <em>interior.</em>",
    entorn_dali_h2:    "El Triángulo<br/><em>Dalí.</em>",

    res_h1:            "Reservar<br/><em>L'Ametller</em>.",
    res_lede:          "Elegid las fechas, completad el formulario y os confirmamos en menos de 24 horas. La reserva solo se confirma cuando recibís nuestro correo — no os cobramos nada antes.",
    res_conditions_h2: "Las <em>condiciones</em>.",
    res_send:          "Enviar solicitud",
    res_tarifes_h2:    "Las <em>tarifas</em>.",
    rate_gen_abr:      "Enero — Abril",
    rate_maig:         "Mayo",
    rate_juny:         "Junio",
    rate_juliol:       "Julio",
    rate_agost:        "Agosto",
    rate_setembre:     "Septiembre",
    rate_oct_des:      "Octubre — Diciembre",
    rate_especials:    "— Periodos especiales",
    rate_santjoan:     "San Juan <small>23–24 junio</small>",
    rate_purissima:    "Puente de la Purísima <small>5–8 diciembre</small>",
    rate_nadal:        "Navidad <small>24 diciembre – 1 enero</small>",
    res_baixa_h:       "Temporada baja",
    res_baixa_desc:    "Fuera de julio, agosto, Navidad y festivos",
    res_baixa_min:     "— Mínimo 2 noches",
    res_alta_h:        "Temporada alta",
    res_alta_desc:     "Julio · Agosto · Navidad · Festivos",
    res_alta_min:      "— Mínimo 3–4 noches",
    res_tarifes_note:  "Precio final sin sorpresas — limpieza final y ropa de cama incluidas.",
  },

  en: {
    nav_home:      "Home",
    nav_casa:      "The house",
    nav_entorn:    "The area",
    nav_ubicacio:  "Location",
    nav_contacte:  "Contact",
    nav_reservar:  "Book",
    brand_sub:     "Village house · Ordis",

    faq_eyebrow:       "— Frequently asked questions",
    faq_h2:            "The questions<br/><em>you ask us.</em>",
    faq_q1:            "Does it really sleep 13 people?",
    faq_a1:            "Yes. The house has five bedrooms and two full bathrooms, with genuine capacity for 13 people. The dining room and the outdoor table both seat thirteen, so the whole group can eat together without splitting up.",
    faq_q2:            "Is there a pool for children?",
    faq_a2:            "Yes. There is a small pool designed for children, with four sun loungers around it and an inflatable castle. It is not an adult-sized pool: it is shallow so that children can swim safely.",
    faq_q3:            "What are the garden and barbecue like?",
    faq_a3:            "The garden is around 800 m² and wraps around the whole house. There is a barbecue, an outdoor table for thirteen, a chill-out area with loungers, a volleyball court, a ping-pong table and a basketball hoop. The outdoor space is the heart of life at the house.",
    faq_q4:            "Are dogs allowed?",
    faq_a4:            "Dogs are not allowed inside the house, but they are welcome in the garden. If you are travelling with a dog, write to us before booking and we will talk it through — we consider each case individually.",
    faq_q5:            "What are the check-in and check-out times?",
    faq_a5:            "Check-in is from 4 pm and check-out is before 11 am. If you need flexibility with the times, just ask and we will try to accommodate you.",
    faq_q6:            "How far are the beach and Figueres?",
    faq_a6:            "The beaches at Roses, l'Escala and Empúries are about 20 minutes away by car. Figueres and Besalú are around 15 minutes. Banyoles is 20, and Cadaqués about 45. The house is a quarter of an hour from the AP-7 motorway.",
    faq_q7:            "Can we hold family celebrations?",
    faq_a7:            "Yes. This is a house built for groups: birthdays, family reunions and celebrations work well here, with the large table for thirteen and the garden. Write to us with what you have in mind and we will sort out the details.",
    hero_overline: "— Ordis · Alt Empordà",
    hero_title:    "Village house for groups in <em>Alt Empordà</em>.",
    hero_cap:      "13 guests · 5 bedrooms",
    hero_ext:      "Garden · kids' pool · BBQ · volleyball",
    hero_sea:      "20 min · Roses, l'Escala, Empúries",
    hero_scroll:   "Scroll",

    intro_eyebrow: "— The house",
    intro_h2:      "A big house,<br/><em>designed for groups.</em>",
    intro_p1:      "L'Ametller is a family village house sleeping up to 13 people in the heart of Empordà. Five bedrooms, two bathrooms, an independent equipped kitchen and a large garden with a small pool for children, 4 sun loungers, inflatable castle, BBQ and volleyball court.",
    intro_p2:      "Around 20 minutes from Roses, l'Escala and Empúries, 45 from Cadaqués, 15 from Figueres and Besalú, and 20 from Banyoles. The house is your base: sea in the morning, medieval villages in the afternoon and dinner in the garden.",
    stat_hab:      "Bedrooms",
    stat_places:   "Guests",
    stat_banys:    "Full bathrooms",
    stat_jardi:    "Garden",

    lacasa_h2:     "The house<br/><em>and the garden.</em>",
    lacasa_p:      "A large garden surrounding the whole house: a small pool for children, 4 sun loungers, inflatable castle, chill-out area, volleyball net and a BBQ.",
    lacasa_cap_n:  "02 — Garden · 800 m²",
    lacasa_cap_h3: "The space that makes the difference",
    lacasa_cap_p:  "Small pool for children, BBQ in the garden, 4 sun loungers, inflatable castle, volleyball net and chill-out zone.",
    lacasa_pill:   "See the full house",
    lacasa_f1k:    "Small pool", lacasa_f1v: "For children",
    lacasa_f2k:    "BBQ",        lacasa_f2v: "In the garden",
    lacasa_f3k:    "Loungers",   lacasa_f3v: "Chill-out zone",
    lacasa_f4k:    "Volleyball", lacasa_f4v: "Net in the garden",

    entorn_h2:   "Empordà,<br/><em>by the sea.</em>",
    entorn_p:    "In the heart of Empordà: around 20 minutes from Roses, l'Escala and Empúries, 45 from Cadaqués, 15 from Figueres and Besalú, and 20 from Banyoles.",
    entorn_link: "Explore the area",
    entorn_also: "Also · Roses, Cap de Creus, Empuriabrava, Besalú, Peralada, Castelló d'Empúries",

    reviews_h2:  "What guests say<br/><em>after their stay</em>.",
    reviews_lbl: "reviews",

    cta_eyebrow: "— Come stay",
    cta_h2:      "Come experience Empordà,<br/><em>for a week</em>.",
    cta_p:       "We reply within 24 hours. If you'd like to visit before reserving, we're 15 minutes from the AP-7 motorway.",
    cta_btn:     "Check availability",

    footer_la_casa_col: "The house",
    footer_contact_col: "Contact",
    footer_write:       "Write to us",
    footer_legal:       "Follow us · Instagram",

    page_lacasa_bc:    "L'Ametller / The house",
    page_lacasa_h1:    "The house,<br/><em>inside</em>.",
    page_lacasa_lede:  "Five bedrooms, two bathrooms, fully equipped independent kitchen, spacious living areas and a garden with a small pool for children, BBQ, 4 sun loungers, inflatable castle and volleyball court.",
    room_living_num:   "01 — Ground floor · 48 m²",
    room_living_h2:    "Living room<br/>and <em>dining area</em>",
    room_living_p:     "A long, bright and south-facing room with deep sofas and a large table for thirteen, with garden views. The heart of the house: long meals, card afternoons and rainy-day board games.",
    room_kitchen_num:  "02 — Ground floor · 22 m²",
    room_kitchen_h2:   "Kitchen<br/><em>independent</em>",
    room_kitchen_p:    "Independent kitchen, separate from the dining room, fully equipped: oven, hob, dishwasher, 1 large fridge, a fireplace, espresso and Italian coffee makers. Designed for real cooking.",
    room_garden_num:   "01 — Exterior · 800 m²",
    room_garden_h2:    "Garden,<br/><em>pool & BBQ</em>",
    room_garden_p:     "A small pool for children, BBQ in the garden, 4 sun loungers, inflatable castle, chill-out zone, large garden and volleyball court. Outdoor living is at the heart of the house.",
    gallery_h2:        "Full <em>gallery</em>",
    spec_cap: "Capacity", spec_cap_v: "13 guests",
    spec_hab: "Bedrooms", spec_hab_v: "5",
    spec_ban: "Bathrooms", spec_ban_v: "2 full",
    spec_ext: "Outdoor", spec_ext_v: "Kids' pool · BBQ",
    spec_jard: "Garden", spec_jard_v: "800 m²",
    spec_plant: "Floors", spec_plant_v: "2 + terrace",
    layout_eyebrow:    "— Layout",
    layout_h2:         "How it is<br/><em>arranged</em>.",
    layout_p:          "Indicative ground-floor layout based on the real distribution: the kitchen is independent, the dining room occupies the central space and the covered terrace connects directly with the garden and volleyball court.",
    layout_bath:       "Bathroom 1<small>Ground floor</small>",
    layout_bed:        "Bedroom 1<small>Independent</small>",
    layout_hall:       "Hallway",
    layout_kitchen:    "Kitchen<small>Independent</small>",
    layout_vestibule:  "Vestibule",
    layout_living:     "Dining room<small>Central space</small>",
    layout_terrace:    "Covered terrace",
    layout_garden:     "Garden · volleyball court",

    contact_h1:        "Write to us,<br/><em>we reply same day</em>.",
    contact_p:         "Whether you want to visit before reserving or just have a question — send us a message.",
    contact_form_h2:   "A message.",
    contact_send:      "Send message",
    contact_success_h: "Got it. Thank you.",
    contact_success_p: "We'll reply within a few hours. For urgent enquiries call +34 629 32 43 96.",

    ubic_h1:          "Where we are,<br/><em>and how to get here</em>.",
    ubic_distancias_h2: "In the heart<br/>of <em>Empordà</em>.",
    ubic_arrive_h2:   "How to<br/><em>get here</em>.",
    ubic_map_h: "Empordà<br/><em>at a glance</em>.",
    ubic_map_p: "The house is in Ordis, in the heart of Empordà, around 20 minutes from the coast.",

    entorn_h1:         "The <em>Empordà</em>,<br/>all around.",
    entorn_costa_h2:   "The <em>coast.</em>",
    entorn_interior_h2: "The <em>inland.</em>",
    entorn_dali_h2:    "The Dalí<br/><em>Triangle.</em>",

    res_h1:            "Book<br/><em>L'Ametller</em>.",
    res_lede:          "Choose your dates, fill in the form and we'll confirm within 24 hours. Your booking is only confirmed once you receive our email — we charge nothing beforehand.",
    res_conditions_h2: "The <em>conditions</em>.",
    res_send:          "Send request",
    res_tarifes_h2:    "Our <em>rates</em>.",
    rate_gen_abr:      "January — April",
    rate_maig:         "May",
    rate_juny:         "June",
    rate_juliol:       "July",
    rate_agost:        "August",
    rate_setembre:     "September",
    rate_oct_des:      "October — December",
    rate_especials:    "— Special periods",
    rate_santjoan:     "Sant Joan <small>23–24 June</small>",
    rate_purissima:    "Puríssima long weekend <small>5–8 December</small>",
    rate_nadal:        "Christmas <small>24 December – 1 January</small>",
    res_baixa_h:       "Low season",
    res_baixa_desc:    "Outside July, August, Christmas & holidays",
    res_baixa_min:     "— 2-night minimum",
    res_alta_h:        "High season",
    res_alta_desc:     "July · August · Christmas · Holidays",
    res_alta_min:      "— 3–4 night minimum",
    res_tarifes_note:  "Final price, no surprises — final clean and linen included.",
  },

  fr: {
    nav_home:      "Accueil",
    nav_casa:      "La maison",
    nav_entorn:    "Les environs",
    nav_ubicacio:  "Situation",
    nav_contacte:  "Contact",
    nav_reservar:  "Réserver",
    brand_sub:     "Maison de village · Ordis",

    faq_eyebrow:       "— Questions fréquentes",
    faq_h2:            "Les questions<br/><em>que vous nous posez.</em>",
    faq_q1:            "Peut-elle vraiment accueillir 13 personnes ?",
    faq_a1:            "Oui. La maison compte cinq chambres et deux salles de bains complètes, avec une capacité réelle de 13 personnes. La salle à manger et la table extérieure sont prévues pour treize couverts, afin que tout le groupe puisse dîner ensemble.",
    faq_q2:            "Y a-t-il une piscine pour les enfants ?",
    faq_a2:            "Oui. Il y a une petite piscine pensée pour les enfants, avec quatre transats autour et un château gonflable. Ce n'est pas une piscine de taille adulte : elle est peu profonde pour que les enfants s'y baignent en toute tranquillité.",
    faq_q3:            "Comment sont le jardin et le barbecue ?",
    faq_a3:            "Le jardin fait environ 800 m² et entoure toute la maison. On y trouve un barbecue, une table extérieure pour treize, un coin chill-out avec transats, un terrain de volley, une table de ping-pong et un panier de basket. L'extérieur est le cœur de la vie dans la maison.",
    faq_q4:            "Les chiens sont-ils acceptés ?",
    faq_a4:            "Les chiens ne peuvent pas entrer dans la maison, mais ils sont les bienvenus au jardin. Si vous venez avec un chien, écrivez-nous avant de réserver et nous en parlons : nous étudions chaque cas.",
    faq_q5:            "Quels sont les horaires d'arrivée et de départ ?",
    faq_a5:            "L'arrivée se fait à partir de 16 h et le départ avant 11 h. Si vous avez besoin de souplesse sur les horaires, demandez-nous et nous essaierons de nous adapter.",
    faq_q6:            "À quelle distance se trouvent la plage et Figueres ?",
    faq_a6:            "Les plages de Roses, l'Escala et Empúries sont à environ 20 minutes en voiture. Figueres et Besalú, à une quinzaine de minutes. Banyoles à 20 et Cadaqués à environ 45. La maison est à un quart d'heure de l'AP-7.",
    faq_q7:            "Peut-on y organiser des fêtes de famille ?",
    faq_a7:            "Oui. C'est une maison conçue pour les groupes : anniversaires, retrouvailles familiales et célébrations s'y prêtent bien, avec la grande table pour treize et le jardin. Écrivez-nous ce que vous avez en tête et nous réglons les détails.",
    hero_overline: "— Ordis · Alt Empordà",
    hero_title:    "Maison de village pour groupes dans l'<em>Alt Empordà</em>.",
    hero_cap:      "13 personnes · 5 chambres",
    hero_ext:      "Jardin · piscine pour enfants · barbecue · volley",
    hero_sea:      "20 min · Roses, l'Escala, Empúries",
    hero_scroll:   "Défiler",

    intro_eyebrow: "— La maison",
    intro_h2:      "Une grande maison,<br/><em>pour les groupes.</em>",
    intro_p1:      "L'Ametller est une maison de village familiale pouvant accueillir jusqu'à 13 personnes au cœur de l'Empordà. Cinq chambres, deux salles de bains, cuisine indépendante équipée et grand jardin avec petite piscine pour les enfants, 4 transats, château gonflable, barbecue et terrain de volley.",
    intro_p2:      "À environ 20 minutes de Roses, l'Escala et Empúries, 45 de Cadaqués, 15 de Figueres et Besalú, et 20 de Banyoles. La maison est votre base : mer le matin, villages médiévaux l'après-midi et dîner au jardin.",
    stat_hab:      "Chambres",
    stat_places:   "Personnes",
    stat_banys:    "Salles de bains",
    stat_jardi:    "Jardin",

    lacasa_h2:     "La maison<br/><em>et le jardin.</em>",
    lacasa_p:      "Un grand jardin entourant toute la maison : petite piscine pour les enfants, 4 transats, château gonflable, coin chill-out, filet de volley et barbecue.",
    lacasa_cap_n:  "02 — Jardin · 800 m²",
    lacasa_cap_h3: "L'espace qui fait la différence",
    lacasa_cap_p:  "Petite piscine pour les enfants, barbecue dans le jardin, 4 transats, château gonflable, filet de volley et coin chill-out.",
    lacasa_pill:   "Voir toute la maison",
    lacasa_f1k:    "Petite piscine", lacasa_f1v: "Pour les enfants",
    lacasa_f2k:    "Barbecue",       lacasa_f2v: "Dans le jardin",
    lacasa_f3k:    "Transats",     lacasa_f3v: "Coin chill-out",
    lacasa_f4k:    "Volley",       lacasa_f4v: "Filet dans le jardin",

    entorn_h2:   "L'Empordà,<br/><em>au bord de la mer.</em>",
    entorn_p:    "Au cœur de l'Empordà : à environ 20 minutes de Roses, l'Escala et Empúries, 45 de Cadaqués, 15 de Figueres et Besalú, et 20 de Banyoles.",
    entorn_link: "Tout l'environnement",
    entorn_also: "Aussi · Roses, Cap de Creus, Empuriabrava, Besalú, Peralada, Castelló d'Empúries",

    reviews_h2:  "Ce que disent<br/><em>nos hôtes</em>.",
    reviews_lbl: "avis",

    cta_eyebrow: "— Venez",
    cta_h2:      "Venez vivre l'Empordà,<br/><em>une semaine</em>.",
    cta_p:       "Nous répondons en moins de 24 heures. Si vous souhaitez visiter avant de réserver, nous sommes à quinze minutes de l'AP-7.",
    cta_btn:     "Vérifier la disponibilité",

    footer_la_casa_col: "La maison",
    footer_contact_col: "Contact",
    footer_write:       "Écrivez-nous",
    footer_legal:       "Suivez-nous · Instagram",

    page_lacasa_bc:    "L'Ametller / La maison",
    page_lacasa_h1:    "La maison,<br/><em>de l'intérieur</em>.",
    page_lacasa_lede:  "Cinq chambres, deux salles de bains, cuisine indépendante entièrement équipée, grands espaces de vie et jardin avec petite piscine pour les enfants, barbecue, 4 transats, château gonflable et terrain de volley.",
    room_living_num:   "01 — Rez-de-chaussée · 48 m²",
    room_living_h2:    "Salle à manger<br/>et <em>salon</em>",
    room_living_p:     "Une grande pièce ensoleillée avec canapés profonds et grande table pour treize, avec vue sur le jardin. Le cœur de la maison : longues tablées, après-midis de cartes, soirées Trivial.",
    room_kitchen_num:  "02 — Rez-de-chaussée · 22 m²",
    room_kitchen_h2:   "Cuisine<br/><em>indépendante</em>",
    room_kitchen_p:    "Cuisine indépendante, séparée de la salle à manger, entièrement équipée : four, plaques, lave-vaisselle, 1 grand réfrigérateur, cheminée, cafetière expresso et italienne. Pensée pour vraiment cuisiner.",
    room_garden_num:   "01 — Extérieur · 800 m²",
    room_garden_h2:    "Jardin,<br/><em>piscine et barbecue</em>",
    room_garden_p:     "Petite piscine pour les enfants, barbecue dans le jardin, 4 transats, château gonflable, coin chill-out, grand jardin et terrain de volley. L'extérieur est le cœur de la maison.",
    gallery_h2:        "Galerie <em>complète</em>",
    spec_cap: "Capacité", spec_cap_v: "13 personnes",
    spec_hab: "Chambres", spec_hab_v: "5",
    spec_ban: "Salles de bains", spec_ban_v: "2 complètes",
    spec_ext: "Extérieur", spec_ext_v: "Petite piscine enfants · BBQ",
    spec_jard: "Jardin", spec_jard_v: "800 m²",
    spec_plant: "Étages", spec_plant_v: "2 + terrasse",
    layout_eyebrow:    "— Distribution",
    layout_h2:         "Comment elle est<br/><em>distribuée</em>.",
    layout_p:          "Schéma indicatif du rez-de-chaussée selon la distribution réelle : la cuisine est indépendante, la salle à manger occupe l'espace central et la terrasse couverte rejoint directement le jardin et le terrain de volley.",
    layout_bath:       "Salle de bains 1<small>Rez-de-chaussée</small>",
    layout_bed:        "Chambre 1<small>Indépendante</small>",
    layout_hall:       "Couloir",
    layout_kitchen:    "Cuisine<small>Indépendante</small>",
    layout_vestibule:  "Vestibule",
    layout_living:     "Salle à manger<small>Espace central</small>",
    layout_terrace:    "Terrasse couverte",
    layout_garden:     "Jardin · terrain de volley",

    contact_h1:        "Écrivez-nous,<br/><em>nous répondons le jour même</em>.",
    contact_p:         "Que vous souhaitiez visiter avant de réserver ou poser une question — envoyez-nous un message.",
    contact_form_h2:   "Un message.",
    contact_send:      "Envoyer le message",
    contact_success_h: "Reçu. Merci.",
    contact_success_p: "Nous vous répondrons dans quelques heures. Pour les urgences, appelez le +34 629 32 43 96.",

    ubic_h1:          "Où nous sommes,<br/><em>et comment arriver</em>.",
    ubic_distancias_h2: "Au cœur<br/>de <em>l'Empordà</em>.",
    ubic_arrive_h2:   "Comment<br/><em>arriver</em>.",
    ubic_map_h: "L'Empordà<br/><em>en un coup d'œil</em>.",
    ubic_map_p: "La maison est à Ordis, au cœur de l'Empordà, à environ 20 minutes de la côte.",

    entorn_h1:         "L'<em>Empordà</em>,<br/>tout autour.",
    entorn_costa_h2:   "La <em>côte.</em>",
    entorn_interior_h2: "L'<em>intérieur.</em>",
    entorn_dali_h2:    "Le Triangle<br/><em>Dalí.</em>",

    res_h1:            "Réserver<br/><em>L'Ametller</em>.",
    res_lede:          "Choisissez vos dates, remplissez le formulaire et nous confirmons dans les 24 heures. La réservation n'est confirmée que lorsque vous recevez notre e-mail — nous ne prélevons rien avant.",
    res_conditions_h2: "Les <em>conditions</em>.",
    res_send:          "Envoyer la demande",
    res_tarifes_h2:    "Nos <em>tarifs</em>.",
    rate_gen_abr:      "Janvier — Avril",
    rate_maig:         "Mai",
    rate_juny:         "Juin",
    rate_juliol:       "Juillet",
    rate_agost:        "Août",
    rate_setembre:     "Septembre",
    rate_oct_des:      "Octobre — Décembre",
    rate_especials:    "— Périodes spéciales",
    rate_santjoan:     "Sant Joan <small>23–24 juin</small>",
    rate_purissima:    "Pont de la Puríssima <small>5–8 décembre</small>",
    rate_nadal:        "Noël <small>24 décembre – 1 janvier</small>",
    res_baixa_h:       "Basse saison",
    res_baixa_desc:    "Hors juillet, août, Noël et jours fériés",
    res_baixa_min:     "— Minimum 2 nuits",
    res_alta_h:        "Haute saison",
    res_alta_desc:     "Juillet · Août · Noël · Jours fériés",
    res_alta_min:      "— Minimum 3–4 nuits",
    res_tarifes_note:  "Prix final sans surprises — ménage final et linge inclus.",
  }
};

/* Extra static text translator.
   Keeps the HTML readable while covering text that is not wired with data-i18n. */
const STATIC_TEXT = {
  es: {
    "Inici": "Inicio",
    "La casa": "La casa",
    "L'entorn": "El entorno",
    "Ubicació": "Ubicación",
    "Contacte": "Contacto",
    "Reservar": "Reservar",
    "Escriviu-nos": "Escríbenos",
    "Casa de poble · Ordis": "Casa de poble · Ordis",
    "Casa de poble familiar al cor de l'Alt Empordà. Plaça Catalunya 11, 17772 Ordis, Girona.": "Casa de poble familiar en el corazón del Alt Empordà. Plaça Catalunya 11, 17772 Ordis, Girona.",
    "Registre: HUTS-001756": "Registro: HUTS-001756",
    "Seguiu-nos ·": "Síguenos ·",
    "Tancar ✕": "Cerrar ✕",
    "Capacitat": "Capacidad",
    "Habitacions": "Habitaciones",
    "Exterior": "Exterior",
    "Distància al mar": "Distancia al mar",
    "Fins a 13 persones": "Hasta 13 personas",
    "5 dormitoris · 2 banys": "5 dormitorios · 2 baños",
    "Piscina petita per a nens, barbacoa, jardí, vòlei": "Piscina pequeña para niños, barbacoa, jardín, vóley",
    "Descobreix-la": "Descúbrela",
    "Una casa de poble a Ordis": "Una casa de pueblo en Ordis",
    "L'Ametller, al cor de l'Empordà.": "L'Ametller, en el corazón del Empordà.",
    "No. 01 — Casa de poble · Alt Empordà": "No. 01 — Casa de poble · Alt Empordà",
    "Foto · 01 / XXIV": "Foto · 01 / XXIV",
    "verificades": "verificadas",
    "La casa és exactament com es veu a les fotos, però encara més còmoda. El jardí és enorme i els nens van gaudir moltíssim de la piscina.": "La casa es exactamente como se ve en las fotos, pero aún más cómoda. El jardín es enorme y los niños disfrutaron muchísimo de la piscina.",
    "Hi vam anar 12 persones per un aniversari. Tothom va tenir el seu racó i, sobretot, vam sopar tres hores cada nit a la terrassa.": "Fuimos 12 personas para un cumpleaños. Todos tuvieron su rincón y, sobre todo, cenamos tres horas cada noche en la terraza.",
    "Una casa molt ben pensada per a grups. La cuina està equipada, les habitacions són àmplies i vam fer vida al jardí cada dia.": "Una casa muy bien pensada para grupos. La cocina está equipada, las habitaciones son amplias e hicimos vida en el jardín cada día.",
    "Marta & família": "Marta y familia",
    "Barcelona · Agost 2025": "Barcelona · Agosto 2025",
    "Girona · Juny 2025": "Girona · Junio 2025",
    "Vic · Maig 2025": "Vic · Mayo 2025",

    "L'Ametller / La casa": "L'Ametller / La casa",
    "01 · Façana · jardí · primavera 2026": "01 · Fachada · jardín · primavera 2026",
    "Llar de foc": "Chimenea",
    "Taula 13 coberts": "Mesa para 13",
    "Tocadiscos": "Tocadiscos",
    "Llibres i jocs": "Libros y juegos",
    "Calefacció central": "Calefacción central",
    "Forn · vitroceràmica": "Horno · vitrocerámica",
    "2 neveres": "2 neveras",
    "Rentavaixelles": "Lavavajillas",
    "Cafetera exprés i italiana": "Cafetera exprés e italiana",
    "Vaixella per 13": "Vajilla para 13",
    "Estris bàsics": "Utensilios básicos",
    "Les habitacions": "Las habitaciones",
    "— 5 habitacions · 13 places · 2 banys": "— 5 habitaciones · 13 plazas · 2 baños",
    "03 — Habitació 1 · 2 places": "03 — Habitación 1 · 2 plazas",
    "Doble": "Doble",
    "amb balcó": "con balcón",
    "La habitació principal. Llit de matrimoni, balcó amb vistes al jardí i armari ampli. La llum del matí entra de ple i la brisa de l'Empordà refresca les nits d'estiu.": "La habitación principal. Cama de matrimonio, balcón con vistas al jardín y armario amplio. La luz de la mañana entra de lleno y la brisa del Empordà refresca las noches de verano.",
    "Llit doble": "Cama doble",
    "Balcó · vistes jardí": "Balcón · vistas jardín",
    "Armari": "Armario",
    "Ventilador sostre": "Ventilador de techo",
    "Tauletes de nit": "Mesitas de noche",
    "Llençols inclosos": "Sábanas incluidas",
    "04 — Habitació 2 · 3 places": "04 — Habitación 2 · 3 plazas",
    "Triple": "Triple",
    "tres llits": "tres camas",
    "Una habitació molt lluminosa amb tres llits individuals i dues finestres grans. Perfecta per a nens o joves que prefereixen cadascun el seu espai.": "Una habitación muy luminosa con tres camas individuales y dos ventanas grandes. Perfecta para niños o jóvenes que prefieren tener su espacio.",
    "3 llits individuals": "3 camas individuales",
    "2 finestres grans": "2 ventanas grandes",
    "Aire condicionat": "Aire acondicionado",
    "Armaris": "Armarios",
    "05 — Habitació 3 · 3 places": "05 — Habitación 3 · 3 plazas",
    "+ individual": "+ individual",
    "Un llit de matrimoni i un llit individual al costat: la combinació ideal per a una parella amb un nen, o per a tres amics que volen anar junts. Ventilador de sostre i ambients tranquils.": "Una cama de matrimonio y una individual al lado: la combinación ideal para una pareja con un niño, o para tres amigos que quieren ir juntos. Ventilador de techo y ambiente tranquilo.",
    "Llit individual": "Cama individual",
    "06 — Habitació 4 · 3 places": "06 — Habitación 4 · 3 plazas",
    "Mateixa configuració que l'habitació 3 però amb un ambient diferent: armari de fusta, finestra a l'exterior i molta tranquil·litat. Ideal per a famílies amb un fill.": "Misma configuración que la habitación 3 pero con un ambiente diferente: armario de madera, ventana exterior y mucha tranquilidad. Ideal para familias con un hijo.",
    "Armari fusta": "Armario de madera",
    "Finestra exterior": "Ventana exterior",
    "07 — Habitació 5 · 2 places": "07 — Habitación 5 · 2 plazas",
    "tranquil·la": "tranquila",
    "La habitació més serena de la casa. Llit de matrimoni, tauleta de nit i llum suau. Perfecta per a una parella que vol descansar de debò.": "La habitación más serena de la casa. Cama de matrimonio, mesita de noche y luz suave. Perfecta para una pareja que quiere descansar de verdad.",
    "Tauleta de nit": "Mesita de noche",
    "08 — 2 banys complets": "08 — 2 baños completos",
    "Banys": "Baños",
    "complets": "completos",
    "La casa disposa de dos banys complets en total. Tots dos tenen marbre, espai per deixar-hi les coses i assecador. Les tovalloles estan incloses a totes les reserves.": "La casa dispone de dos baños completos en total. Ambos tienen mármol, espacio para dejar las cosas y secador. Las toallas están incluidas en todas las reservas.",
    "Bany 2 · dutxa": "Baño 2 · ducha",
    "Tovalloles incloses": "Toallas incluidas",
    "Assecadors": "Secadores",
    "Productes bàsics": "Productos básicos",
    "Piscina petita · per a nens": "Piscina pequeña · para niños",
    "Barbacoa al jardí": "Barbacoa en el jardín",
    "Pista de vòlei": "Pista de vóley",
    "Taula exterior · 13 coberts": "Mesa exterior · 13 cubiertos",
    "Inflable infantil": "Castillo hinchable",
    "Gandules · zona chill": "Tumbonas · zona chill",
    "Aparcament privat": "Aparcamiento privado",
    "Tot el que hi trobareu.": "Todo lo que encontraréis.",
    "— Cuina": "— Cocina",
    "— Confort": "— Confort",
    "— Exterior": "— Exterior",
    "Forn elèctric": "Horno eléctrico",
    "Vitroceràmica 4 focs": "Vitrocerámica 4 fuegos",
    "Nevera + congelador": "Nevera + congelador",
    "Cafetera exprés": "Cafetera exprés",
    "Cafetera italiana": "Cafetera italiana",
    "Microones": "Microondas",
    "Vaixella i coberts": "Vajilla y cubiertos",
    "Olis, sal, espècies bàsiques": "Aceites, sal, especias básicas",
    "Calefacció central": "Calefacción central",
    "Ventiladors de sostre": "Ventiladores de techo",
    "Llençols i tovalloles": "Sábanas y toallas",
    "Bressol i trona": "Cuna y trona",
    "Sota petició": "Bajo petición",
    "Jardí privat": "Jardín privado",
    "Taula exterior": "Mesa exterior",
    "Gandules": "Tumbonas",
    "Aparcament": "Aparcamiento",
    "Es permeten gossos": "Se permiten perros",
    "Carregador cotxe elèctric": "Cargador coche eléctrico",
    "Demanar": "Consultar",
    "Distribució": "Distribución",
    "Com està distribuïda.": "Cómo está distribuida.",
    "Bany 1": "Baño 1",
    "Habitació 1": "Habitación 1",
    "Passadís": "Pasillo",
    "Cuina": "Cocina",
    "Independent": "Independiente",
    "Vestíbul": "Vestíbulo",
    "Menjador": "Comedor",
    "Espai central": "Espacio central",
    "Terrassa coberta": "Terraza cubierta",
    "Jardí · pista de vòlei": "Jardín · pista de vóley",

    "L'Ametller / Ubicació": "L'Ametller / Ubicación",
    "On som, i com s'hi arriba.": "Dónde estamos y cómo llegar.",
    "A Ordis, un poble tranquil al cor de l'Empordà. A uns 20 minuts de la costa, a 15 de Figueres i Besalú, i a 20 de Banyoles.": "En Ordis, un pueblo tranquilo en el corazón del Empordà. A unos 20 minutos de la costa, a 15 de Figueres y Besalú, y a 20 de Banyoles.",
    "— Google Maps · cerca L'Ametller Ordis": "— Google Maps · busca L'Ametller Ordis",
    "— Distàncies": "— Distancias",
    "Al cor de l'Empordà.": "En el corazón del Empordà.",
    "Distàncies orientatives en cotxe des de la casa: costa, pobles medievals i Figueres queden molt a prop.": "Distancias orientativas en coche desde la casa: costa, pueblos medievales y Figueres quedan muy cerca.",
    "Com s'hi arriba.": "Cómo llegar.",
    "En cotxe, en tren o en avió. Si veniu sense cotxe, podem organitzar una recollida a l'estació de Figueres-Vilafant amb cita prèvia.": "En coche, tren o avión. Si venís sin coche, podemos organizar una recogida en la estación de Figueres-Vilafant con cita previa.",
    "01 — Cotxe": "01 — Coche",
    "AP-7, sortida 4": "AP-7, salida 4",
    "02 — Tren": "02 — Tren",
    "03 — Avió": "03 — Avión",
    "Aparcament privat": "Aparcamiento privado",
    "4 cotxes": "4 coches",
    "Recollida": "Recogida",
    "L'adreça": "La dirección",
    "Hi sou a casa.": "Estáis en casa.",
    "Obrir a Google Maps": "Abrir en Google Maps",
    "Des de Barcelona, AP-7 fins a Figueres Sud (sortida 4). Després N-260 direcció Llançà i girar a Ordis. 1 h 30 de Barcelona, 50 min de Perpinyà.": "Desde Barcelona, AP-7 hasta Figueres Sud (salida 4). Después N-260 dirección Llançà y girar en Ordis. 1 h 30 desde Barcelona, 50 min desde Perpiñán.",
    "AVE a Figueres-Vilafant": "AVE a Figueres-Vilafant",
    "Des de Barcelona-Sants, AVE en 55 minuts. Madrid-Barcelona-Figueres directe. De l'estació a la casa, 15 minuts en taxi (uns 22 €).": "Desde Barcelona-Sants, AVE en 55 minutos. Madrid-Barcelona-Figueres directo. De la estación a la casa, 15 minutos en taxi (unos 22 €).",
    "Girona o Barcelona": "Girona o Barcelona",
    "Aeroport de Girona-Costa Brava a 50 minuts. Barcelona-El Prat a 1 h 30. Lloguer de cotxe recomanat.": "Aeropuerto de Girona-Costa Brava a 50 minutos. Barcelona-El Prat a 1 h 30. Alquiler de coche recomendado.",
    "Girona · 45 km": "Girona · 45 km",
    "Barcelona · 140 km": "Barcelona · 140 km",
    "Plaça Catalunya 11": "Plaça Catalunya 11",
    "17772 Ordis · Alt Empordà · Girona": "17772 Ordis · Alt Empordà · Girona",
    "41° 58′ 12″ N · 2° 56′ 04″ E": "41° 58′ 12″ N · 2° 56′ 04″ E",
    "Comprovar dates": "Comprobar fechas",

    "L'Ametller / Contacte": "L'Ametller / Contacto",
    "Escriviu-nos, responem el mateix dia.": "Escríbenos, respondemos el mismo día.",
    "Si voleu venir a veure-la abans de reservar, dir-nos que veniu amb un nadó o fer qualsevol pregunta — feu-nos arribar el missatge i us responem en poques hores.": "Si queréis venir a verla antes de reservar, decirnos que venís con un bebé o hacer cualquier pregunta, enviadnos el mensaje y os respondemos en pocas horas.",
    "— Correu": "— Correo",
    "Resposta en menys de 24 h, normalment al matí": "Respuesta en menos de 24 h, normalmente por la mañana",
    "— Telèfon & WhatsApp": "— Teléfono y WhatsApp",
    "Dilluns a divendres · 9 a 20 h": "Lunes a viernes · 9 a 20 h",
    "Nom": "Nombre",
    "Correu": "Correo",
    "Telèfon (opcional)": "Teléfono (opcional)",
    "Quantes persones": "Cuántas personas",
    "Dates aproximades": "Fechas aproximadas",
    "Sobre què escriviu?": "¿Sobre qué escribís?",
    "El vostre missatge": "Vuestro mensaje",
    "En enviar, acceptes que guardem el teu correu només per respondre't.": "Al enviar, aceptas que guardemos tu correo solo para responderte.",
    "Rebut. Gràcies.": "Recibido. Gracias.",

    "L'Ametller / Reservar": "L'Ametller / Reservar",
    "Reservar L'Ametller.": "Reservar L'Ametller.",
    "Disponibilitat": "Disponibilidad",
    "← Anterior": "← Anterior",
    "Següent →": "Siguiente →",
    "Lliure": "Libre",
    "Reservat": "Reservado",
    "La vostra selecció": "Vuestra selección",
    "La vostra estada": "Vuestra estancia",
    "— Entrada": "— Entrada",
    "— Sortida": "— Salida",
    "— Nits": "— Noches",
    "Persones": "Personas",
    "Nom i cognoms": "Nombre y apellidos",
    "Telèfon": "Teléfono",
    "— Estimació": "— Estimación",
    "Sol·licitar reserva": "Solicitar reserva",
    "Les condicions.": "Las condiciones.",
    "Estades mínimes": "Estancias mínimas",
    "Entrada i sortida": "Entrada y salida",
    "Fiança": "Fianza",
    "Cancel·lació": "Cancelación",
    "Gossos": "Perros",
    "Neteja": "Limpieza",
    // Policy paragraphs
    "— Estada mínima · 2 nits en general · 3–7 nits (estiu & festius, consultar)": "— Estancia mínima · 2 noches en general · 3–7 noches (verano y festivos, consultar)",
    "En general 2 nits. Mesos d'estiu i festius, entre 3 i 7 nits (consultar).": "En general 2 noches. Meses de verano y festivos, entre 3 y 7 noches (consultar).",
    "Entrada a partir de les 16 h. Sortida abans de les 11 h. Si necessiteu flexibilitat, demaneu-nos-ho.": "Entrada a partir de las 16 h. Salida antes de las 11 h. Si necesitáis flexibilidad, pedídnoslo.",
    "Gratuïta fins a 30 dies abans. Després, 50% del total. Una setmana abans, 100%.": "Gratuita hasta 30 días antes. Después, 50% del total. Una semana antes, 100%.",
    "No permesos a l'interior de la casa. Benvinguts al jardí. Es pot parlar.": "No permitidos en el interior de la casa. Bienvenidos en el jardín. Se puede hablar.",
    "Neteja final inclosa al preu. Llençols i tovalloles també. Demanem que deixeu la cuina lliure de plats bruts.": "Limpieza final incluida en el precio. Sábanas y toallas también. Pedimos que dejéis la cocina libre de platos sucios.",
    "— Sense pagament fins a confirmació": "— Sin pago hasta confirmación",
    "— Cancel·lació gratuïta fins a 14 dies": "— Cancelación gratuita hasta 30 días",
    "— També podeu reservar directament aquí": "— También podéis reservar directamente aquí",
    // Room numbers (updated)
    "03 — Habitació 1 · 3 places": "03 — Habitación 1 · 3 plazas",
    "06 — Habitació 4 · 2 places": "06 — Habitación 4 · 2 plazas",
    "07 — Habitació 5 · 2 places": "07 — Habitación 5 · 2 plazas",
    // Hab 1 — Doble + individual amb balcó
    "+ individual amb balcó": "+ individual con balcón",
    "Llit de matrimoni i llit individual. Balcó propi amb vistes a l'exterior. La combinació ideal per a una parella amb un fill, o per a tres amics que volen el seu espai.": "Cama de matrimonio e individual. Balcón propio con vistas al exterior. La combinación ideal para una pareja con un hijo, o para tres amigos que quieren su espacio.",
    "Accés a balcó": "Acceso al balcón",
    "Tauletes de nit": "Mesitas de noche",
    // Hab 3 — Doble + individual
    "Llit de matrimoni i llit individual. Ventilador de sostre i ambient tranquil. Ideal per a famílies amb un fill o tres amics que volen cada un el seu espai.": "Cama de matrimonio e individual. Ventilador de techo y ambiente tranquilo. Ideal para familias con un hijo o tres amigos que quieren cada uno su espacio.",
    // Hab 5 — Doble amb balcó
    "Llit de matrimoni amb balcó amb vistes al jardí i armari ampli. La llum del matí entra de ple i la brisa de l'Empordà refresca les nits d'estiu.": "Cama de matrimonio con balcón con vistas al jardín y armario amplio. La luz de la mañana entra de lleno y la brisa del Empordà refresca las noches de verano.",
    // Kitchen updated
    "1 nevera gran": "1 nevera grande",
    // Amenities
    "Fora · consultar": "Fuera · consultar",
    "Wi-Fi fibra": "Wi-Fi fibra",
    "Televisió": "TV",
    "Sales": "Salones",
    "Hab.": "Hab.",
    "Inclòs": "Incluido",
    "3 mides": "3 tamaños",
    "Reglament.": "Reglam.",
    "1 ut.": "1 ud.",
    "13 places": "13 plazas",
    "La llista completa. Si necessiteu alguna cosa més (trona, llit per a bebè, ventiladors extra), només cal demanar-ho i ho preparem abans que arribeu.": "La lista completa. Si necesitáis algo más (trona, cuna, ventiladores extra), solo tenéis que pedirlo y lo preparamos antes de que lleguéis.",
    // CTA la-casa
    "— Endavant": "— Adelante",
    "Veieu disponibilitat": "Ved disponibilidad",
    "trieu les dates": "elegid las fechas",
    "Seguiu-nos": "Síguenos",
    // lentorn
    "L'Ametller / L'entorn": "L'Ametller / El entorno",
    "al voltant.": "alrededor.",
    "Mar, pobles medievals i el rastre de Dalí. L'Ametller és una base tranquil·la al cor de l'Alt Empordà — la costa i Figueres a menys de 20 minuts.": "Mar, pueblos medievales y el rastro de Dalí. L'Ametller es una base tranquila en el corazón del Alt Empordà — la costa y Figueres a menos de 20 minutos.",
    "01 — Costa": "01 — Costa",
    "costa.": "costa.",
    "A 20 minuts de l'Escala i Empúries, i a 45 de Cadaqués i el Cap de Creus. La Costa Brava comença a tocar de casa.": "A 20 minutos de l'Escala y Empúries, y a 45 de Cadaqués y el Cap de Creus. La Costa Brava empieza a tocar de casa.",
    "45 min · Cases blanques sobre el mar": "45 min · Casas blancas sobre el mar",
    "50 min · Parc natural, cales a peu": "50 min · Parque natural, calas a pie",
    "20 min · Ruïnes greco-romanes al mar": "20 min · Ruinas grecoromanas junto al mar",
    "45 min · Cala tranquil·la, estudi de Dalí": "45 min · Cala tranquila, estudio de Dalí",
    "02 — Interior": "02 — Interior",
    "interior.": "interior.",
    "Besalú a 15 minuts, Banyoles a 20. Sant Pere de Rodes, Peratallada i Castelló d'Empúries a menys d'una hora. Pedra, camps i pobles medievals.": "Besalú a 15 minutos, Banyoles a 20. Sant Pere de Rodes, Peratallada y Castelló d'Empúries a menos de una hora. Piedra, campos y pueblos medievales.",
    "15 min · Pont romànic, jueria medieval": "15 min · Puente románico, judería medieval",
    "35 min · Monestir benedictí, vistes al mar": "35 min · Monasterio benedictino, vistas al mar",
    "45 min · Poble medieval tallat en pedra": "45 min · Pueblo medieval tallado en piedra",
    "20 min · Llac natural, casc antic": "20 min · Lago natural, casco antiguo",
    "03 — Triangle Dalí": "03 — Triángulo Dalí",
    "El Triangle": "El Triángulo",
    "Tres espais que formen l'itinerari Dalí de l'Alt Empordà. El museu de Figueres, la casa de Portlligat i el castell de Púbol — tots a tocar d'Ordis.": "Tres espacios que forman el itinerario Dalí del Alt Empordà. El museo de Figueres, la casa de Portlligat y el castillo de Púbol — todos muy cerca de Ordis.",
    "15 min · El gran museu surrealista del món": "15 min · El gran museo surrealista del mundo",
    "45 min · L'estudi on va viure i treballar": "45 min · El estudio donde vivió y trabajó",
    "45 min · El castell que Dalí va regalar a la Gala": "45 min · El castillo que Dalí regaló a Gala",
    "L'Empordà és fàcil": "El Empordà es fácil",
    "d'explorar des": "de explorar desde",
    "d'Ordis.": "Ordis.",
    "A 15 minuts de Figueres, 20 de la costa i 45 del Cap de Creus. La casa és la base.": "A 15 minutos de Figueres, 20 de la costa y 45 del Cap de Creus. La casa es la base.",
    // Seasons
    "Quan": "¿Cuándo",
    "veniu?": "venís?",
    "Cada estació": "Cada estación",
    "té el seu Empordà.": "tiene su Empordà.",
    "Som oberts tot l'any. L'estiu és el moment evident, però la primavera i la tardor són, per a nosaltres, els millors moments.": "Estamos abiertos todo el año. El verano es el momento obvio, pero la primavera y el otoño son, para nosotros, los mejores momentos.",
    "Març · Abril · Maig": "Mar. · Abr. · May.",
    "Primavera": "Primavera",
    "Els ametllers floreixen al febrer, els camps es pinten de groc al març, i ja es pot dinar a la terrassa al sol. Cales buides.": "Los almendros florecen en febrero, los campos se pintan de amarillo en marzo, y ya se puede comer en la terraza al sol. Calas vacías.",
    "↓ Tramuntana": "↓ Tramontana",
    "Juny · Juliol · Agost": "Jun. · Jul. · Ago.",
    "Estiu": "Verano",
    "L'estació clàssica. Banys al matí, migdiada a l'ombra, sopars al jardí. Festes majors a tots els pobles de la comarca.": "La estación clásica. Baños por la mañana, siesta a la sombra, cenas en el jardín. Fiestas mayores en todos los pueblos de la comarca.",
    "● Alta temporada": "● Temporada alta",
    "Set. · Oct. · Nov.": "Sep. · Oct. · Nov.",
    "Tardor": "Otoño",
    "El mar encara és banyable fins a mitjans d'octubre. Verema, bolets, vins novells i caminades pels camps.": "El mar todavía está para bañarse hasta mediados de octubre. Vendimia, setas, vinos nuevos y caminatas por los campos.",
    "★ Recomanat": "★ Recomendado",
    "Des. · Gener · Febrer": "Dic. · Ene. · Feb.",
    "Hivern": "Invierno",
    "Sol baix, llar de foc encesa i mantes als sofàs. Bo per a estades llargues de feina remota o grups que busquen pau.": "Sol bajo, chimenea encendida y mantas en los sofás. Bueno para estancias largas de trabajo remoto o grupos que buscan paz.",
    "★ Baixa temporada": "★ Temporada baja",
    // Misc
    "Sou a quinze minuts de l'autopista.": "Estáis a quince minutos de la autopista.",
    "01 · Façana · jardí · primavera 2026": "01 · Fachada · jardín · primavera 2026",
    "No. 01 — Casa de poble · Alt Empordà": "No. 01 — Casa de poble · Alt Empordà",
    "Foto · 01 / XXIV": "Foto · 01 / XXIV",
    // Reviews (new)
    "Érem 10 persones per celebrar un aniversari i tothom va trobar el seu espai. El que més ens va sorprendre va ser la terrassa: vam sopar llarg cada nit, sense pressa. Exactament el que buscàvem.": "Éramos 10 personas para celebrar un aniversario y todos encontraron su espacio. Lo que más nos sorprendió fue la terraza: cenamos largo cada noche, sin prisa. Exactamente lo que buscábamos.",
    "Perfecta per a grups. La cuina té tot el que necessites, les habitacions són generoses i el jardí es converteix ràpidament en el lloc on passes el dia. Vam arribar amb ganes de desconnectar i ho vam aconseguir.": "Perfecta para grupos. La cocina tiene todo lo que necesitas, las habitaciones son generosas y el jardín se convierte rápidamente en el lugar donde pasas el día. Llegamos con ganas de desconectar y lo logramos.",
    "Juny 2025": "Junio 2025",
    "Maig 2025": "Mayo 2025",

    "Gener": "Enero", "Febrer": "Febrero", "Març": "Marzo", "Abril": "Abril", "Maig": "Mayo", "Juny": "Junio", "Juliol": "Julio", "Agost": "Agosto", "Setembre": "Septiembre", "Octubre": "Octubre", "Novembre": "Noviembre", "Desembre": "Diciembre",
    "dl": "lu", "dt": "ma", "dc": "mi", "dj": "ju", "dv": "vi", "ds": "sá", "dg": "do"
  },
  en: {},
  fr: {}
};

STATIC_TEXT.en = {
  ...Object.fromEntries(Object.keys(STATIC_TEXT.es).map(k => [k, k])),
  "Inici": "Home", "La casa": "The house", "L'entorn": "The area", "Ubicació": "Location", "Contacte": "Contact", "Reservar": "Book", "Escriviu-nos": "Write to us",
  "Casa de poble · Ordis": "Village house · Ordis",
  "Registre: HUTS-001756": "Registration: HUTS-001756", "Seguiu-nos ·": "Follow us ·", "Tancar ✕": "Close ✕",
  "Capacitat": "Capacity", "Habitacions": "Bedrooms", "Distància al mar": "Distance to sea", "Fins a 13 persones": "Up to 13 guests", "5 dormitoris · 2 banys": "5 bedrooms · 2 bathrooms",
  "Piscina petita per a nens, barbacoa, jardí, vòlei": "Small kids' pool, BBQ, garden, volleyball", "Descobreix-la": "Discover it",
  "Una casa de poble a Ordis": "A village house in Ordis", "L'Ametller, al cor de l'Empordà.": "L'Ametller, in the heart of Empordà.",
  "verificades": "verified",
  "L'Ametller / Ubicació": "L'Ametller / Location", "On som, i com s'hi arriba.": "Where we are and how to get here.",
  "A Ordis, un poble tranquil al cor de l'Empordà. A uns 20 minuts de la costa, a 15 de Figueres i Besalú, i a 20 de Banyoles.": "In Ordis, a quiet village in the heart of Empordà. Around 20 minutes from the coast, 15 from Figueres and Besalú, and 20 from Banyoles.",
  "— Distàncies": "— Distances", "Al cor de l'Empordà.": "In the heart of Empordà.",
  "Com s'hi arriba.": "How to get here.", "01 — Cotxe": "01 — Car", "AP-7, sortida 4": "AP-7, exit 4", "02 — Tren": "02 — Train", "03 — Avió": "03 — Plane",
  "Aparcament privat": "Private parking", "4 cotxes": "4 cars", "Recollida": "Pickup", "L'adreça": "The address", "Hi sou a casa.": "You're home.", "Obrir a Google Maps": "Open in Google Maps",
  "L'Ametller / Contacte": "L'Ametller / Contact", "Escriviu-nos, responem el mateix dia.": "Write to us, we reply the same day.",
  "— Correu": "— Email", "— Telèfon & WhatsApp": "— Phone & WhatsApp", "Nom": "Name", "Correu": "Email", "Telèfon": "Phone", "Telèfon (opcional)": "Phone (optional)",
  "Quantes persones": "How many guests", "Dates aproximades": "Approximate dates", "El vostre missatge": "Your message",
  "L'Ametller / Reservar": "L'Ametller / Book", "Reservar L'Ametller.": "Book L'Ametller.", "Disponibilitat": "Availability", "← Anterior": "← Previous", "Següent →": "Next →",
  "Lliure": "Available", "Reservat": "Booked", "La vostra selecció": "Your selection", "La vostra estada": "Your stay", "— Entrada": "— Check-in", "— Sortida": "— Check-out", "— Nits": "— Nights",
  "Persones": "Guests", "Nom i cognoms": "Full name", "— Estimació": "— Estimate", "Sol·licitar reserva": "Request booking",
  "Les condicions.": "The conditions.", "Estades mínimes": "Minimum stays", "Entrada i sortida": "Check-in and check-out", "Fiança": "Deposit", "Cancel·lació": "Cancellation", "Gossos": "Dogs", "Neteja": "Cleaning",
  "Les habitacions": "The bedrooms", "Llit doble": "Double bed", "Llit individual": "Single bed", "Llençols inclosos": "Sheets included", "Banys": "Bathrooms", "complets": "full", "Bany 1": "Bathroom 1", "Habitació 1": "Bedroom 1", "Passadís": "Hallway", "Cuina": "Kitchen", "Independent": "Independent", "Vestíbul": "Vestibule", "Menjador": "Dining room", "Terrassa coberta": "Covered terrace", "Jardí · pista de vòlei": "Garden · volleyball court",
  "Gener": "January", "Febrer": "February", "Març": "March", "Abril": "April", "Maig": "May", "Juny": "June", "Juliol": "July", "Agost": "August", "Setembre": "September", "Octubre": "October", "Novembre": "November", "Desembre": "December",
  "dl": "mo", "dt": "tu", "dc": "we", "dj": "th", "dv": "fr", "ds": "sa", "dg": "su"
};

/* ── English supplementary translations ── */
Object.assign(STATIC_TEXT.en, {
  // Room numbers
  "03 — Habitació 1 · 3 places": "03 — Bedroom 1 · 3 guests",
  "03 — Habitació 1 · 2 places": "03 — Bedroom 1 · 2 guests",
  "04 — Habitació 2 · 3 places": "04 — Bedroom 2 · 3 guests",
  "05 — Habitació 3 · 3 places": "05 — Bedroom 3 · 3 guests",
  "06 — Habitació 4 · 2 places": "06 — Bedroom 4 · 2 guests",
  "07 — Habitació 5 · 2 places": "07 — Bedroom 5 · 2 guests",
  "08 — 2 banys complets": "08 — 2 full bathrooms",
  // Room subtitles
  "Doble": "Double",
  "+ individual amb balcó": "+ single with balcony",
  "+ individual": "+ single",
  "amb balcó": "with balcony",
  "tranquil·la": "quiet",
  "tres llits": "three beds",
  "complets": "full",
  // Room descriptions — Hab 1
  "Llit de matrimoni i llit individual. Balcó propi amb vistes a l'exterior. La combinació ideal per a una parella amb un fill, o per a tres amics que volen el seu espai.": "Double bed and single bed. Private balcony with views to the outside. The ideal combination for a couple with a child, or three friends who each want their own space.",
  // Room descriptions — Hab 2
  "Una habitació molt lluminosa amb tres llits individuals i dues finestres grans. Perfecta per a nens o joves que prefereixen cadascun el seu espai.": "A very bright room with three single beds and two large windows. Perfect for children or young people who each prefer their own space.",
  // Room descriptions — Hab 3
  "Llit de matrimoni i llit individual. Ventilador de sostre i ambient tranquil. Ideal per a famílies amb un fill o tres amics que volen cada un el seu espai.": "Double bed and single bed. Ceiling fan and a quiet atmosphere. Ideal for families with a child or three friends who each want their own space.",
  // Room descriptions — Hab 4
  "La habitació més serena de la casa. Llit de matrimoni, tauleta de nit i llum suau. Perfecta per a una parella que vol descansar de debò.": "The most serene room in the house. Double bed, bedside table and soft light. Perfect for a couple who truly want to rest.",
  // Room descriptions — Hab 5
  "Llit de matrimoni amb balcó amb vistes al jardí i armari ampli. La llum del matí entra de ple i la brisa de l'Empordà refresca les nits d'estiu.": "Double bed with a balcony overlooking the garden and a large wardrobe. Morning light floods in and the Empordà breeze cools the summer nights.",
  // Room descriptions — old
  "La habitació principal. Llit de matrimoni, balcó amb vistes al jardí i armari ampli. La llum del matí entra de ple i la brisa de l'Empordà refresca les nits d'estiu.": "The main bedroom. Double bed, balcony with garden views and large wardrobe. Morning light floods in and the Empordà breeze cools the summer nights.",
  "Un llit de matrimoni i un llit individual al costat: la combinació ideal per a una parella amb un nen, o per a tres amics que volen anar junts. Ventilador de sostre i ambients tranquils.": "A double bed and a single: the ideal combination for a couple with a child, or three friends travelling together. Ceiling fan and a quiet atmosphere.",
  "Mateixa configuració que l'habitació 3 però amb un ambient diferent: armari de fusta, finestra a l'exterior i molta tranquil·litat. Ideal per a famílies amb un fill.": "Same layout as bedroom 3 but with a different feel: wooden wardrobe, window facing outside and great peace and quiet. Ideal for families with one child.",
  // Banys description
  "La casa disposa de dos banys complets en total. Tots dos tenen marbre, espai per deixar-hi les coses i assecador. Les tovalloles estan incloses a totes les reserves.": "The house has two full bathrooms. Both have marble surfaces, storage space and a hairdryer. Towels are included with every booking.",
  // Kitchen description
  "Cuina independent, separada del menjador, totalment equipada: forn, vitroceràmica, rentavaixelles, nevera gran, llar de foc, cafetera exprés i italiana. Pensada per cuinar de debò.": "Independent kitchen, separate from the dining room, fully equipped: oven, hob, dishwasher, large fridge, a fireplace, espresso and Italian coffee makers. Designed for real cooking.",
  // Living room description
  "Una sala llarga, assolellada, amb sofàs profunds i taula gran per tretze, i vistes al jardí. El cor de la casa: llargues sobretaules, tardes de cartes, partides de Trivial.": "A long, bright and south-facing room with deep sofas and a large table for thirteen, with garden views. The heart of the house: long meals, card afternoons, Trivial Pursuit evenings.",
  // Room features
  "Accés a balcó": "Balcony access",
  "Balcó · vistes jardí": "Balcony · garden views",
  "Armari": "Wardrobe",
  "Armaris": "Wardrobes",
  "Ventilador sostre": "Ceiling fan",
  "Tauletes de nit": "Bedside tables",
  "Tauleta de nit": "Bedside table",
  "Armari fusta": "Wooden wardrobe",
  "Finestra exterior": "Outside window",
  "3 llits individuals": "3 single beds",
  "2 finestres grans": "2 large windows",
  "Aire condicionat": "Air conditioning",
  "Llit doble": "Double bed",
  "Llit individual": "Single bed",
  "Llençols inclosos": "Sheets included",
  "Bany 2 · dutxa": "Bathroom 2 · shower",
  "Tovalloles incloses": "Towels included",
  "Assecadors": "Hair dryers",
  "Productes bàsics": "Basic toiletries",
  // Living & kitchen features
  "Llar de foc": "Fireplace",
  "Taula 13 coberts": "Table for 13",
  "Televisió": "TV",
  "Calefacció central": "Central heating",
  "Forn · vitroceràmica": "Oven · hob",
  "1 nevera gran": "1 large fridge",
  "Rentavaixelles": "Dishwasher",
  "Cafetera exprés i italiana": "Espresso and Italian coffee maker",
  "Vaixella per 13": "Crockery for 13",
  "Estris bàsics": "Basic utensils",
  // Garden features
  "Piscina petita · per a nens": "Small pool · for children",
  "Inflable infantil": "Inflatable castle",
  "Barbacoa al jardí": "BBQ in the garden",
  "Pista de vòlei": "Volleyball court",
  "Taula exterior · 13 coberts": "Outdoor table · 13 covers",
  "Gandules · zona chill": "Sun loungers · chill zone",
  // Room header
  "Les habitacions": "The bedrooms",
  "— 5 habitacions · 13 places · 2 banys": "— 5 bedrooms · 13 guests · 2 bathrooms",
  "Banys": "Bathrooms",
  // Amenities section titles
  "— Cuina": "— Kitchen",
  "— Confort": "— Comfort",
  "— Exterior": "— Outdoor",
  // Amenities items
  "Forn elèctric": "Electric oven",
  "Vitroceràmica 4 focs": "4-burner hob",
  "Nevera + congelador": "Fridge + freezer",
  "Cafetera exprés": "Espresso coffee maker",
  "Cafetera italiana": "Italian coffee maker",
  "Microones": "Microwave",
  "Vaixella i coberts": "Crockery and cutlery",
  "Olis, sal, espècies bàsiques": "Oils, salt, basic spices",
  "Wi-Fi fibra": "Fibre Wi-Fi",
  "Ventiladors de sostre": "Ceiling fans",
  "Llençols i tovalloles": "Sheets and towels",
  "Bressol i trona": "Cot and highchair",
  "Sota petició": "On request",
  "Jardí privat": "Private garden",
  "Taula exterior": "Outdoor table",
  "Gandules": "Sun loungers",
  "Aparcament": "Parking",
  "Es permeten gossos": "Dogs allowed",
  "Carregador cotxe elèctric": "Electric car charger",
  "Demanar": "Ask us",
  "Fora · consultar": "Outside · ask us",
  "Sales": "Lounges",
  "Hab.": "Beds.",
  "Inclòs": "Included",
  "3 mides": "3 sizes",
  "Reglament.": "Reg. size",
  "1 ut.": "1 unit",
  "13 places": "13 seats",
  "La llista completa. Si necessiteu alguna cosa més (trona, llit per a bebè, ventiladors extra), només cal demanar-ho i ho preparem abans que arribeu.": "The complete list. If you need anything else (highchair, cot, extra fans), just ask and we'll have it ready before you arrive.",
  "Tot el que hi trobareu.": "Everything you'll find.",
  // CTA la-casa
  "— Endavant": "— Next step",
  "Veieu disponibilitat": "Check availability",
  "trieu les dates": "choose your dates",
  // Footer
  "Seguiu-nos": "Follow us",
  // lentorn — page head
  "L'Ametller / L'entorn": "L'Ametller / The area",
  "al voltant.": "around.",
  "Mar, pobles medievals i el rastre de Dalí. L'Ametller és una base tranquil·la al cor de l'Alt Empordà — la costa i Figueres a menys de 20 minuts.": "Sea, medieval villages and Dalí's trail. L'Ametller is a quiet base in the heart of Alt Empordà — the coast and Figueres less than 20 minutes away.",
  // lentorn — coast
  "01 — Costa": "01 — Coast",
  "costa.": "coast.",
  "A 20 minuts de l'Escala i Empúries, i a 45 de Cadaqués i el Cap de Creus. La Costa Brava comença a tocar de casa.": "20 minutes from l'Escala and Empúries, and 45 from Cadaqués and Cap de Creus. The Costa Brava starts right here.",
  "45 min · Cases blanques sobre el mar": "45 min · White houses above the sea",
  "50 min · Parc natural, cales a peu": "50 min · Natural park, coves on foot",
  "20 min · Ruïnes greco-romanes al mar": "20 min · Greco-Roman ruins by the sea",
  "45 min · Cala tranquil·la, estudi de Dalí": "45 min · Quiet cove, Dalí's studio",
  // lentorn — interior
  "02 — Interior": "02 — Inland",
  "interior.": "inland.",
  "Besalú a 15 minuts, Banyoles a 20. Sant Pere de Rodes, Peratallada i Castelló d'Empúries a menys d'una hora. Pedra, camps i pobles medievals.": "Besalú 15 minutes away, Banyoles 20. Sant Pere de Rodes, Peratallada and Castelló d'Empúries under an hour. Stone, fields and medieval villages.",
  "15 min · Pont romànic, jueria medieval": "15 min · Romanesque bridge, medieval Jewish quarter",
  "35 min · Monestir benedictí, vistes al mar": "35 min · Benedictine monastery, sea views",
  "45 min · Poble medieval tallat en pedra": "45 min · Medieval village carved in stone",
  "20 min · Llac natural, casc antic": "20 min · Natural lake, old town",
  // lentorn — Dalí
  "03 — Triangle Dalí": "03 — Dalí Triangle",
  "El Triangle": "The Triangle",
  "Tres espais que formen l'itinerari Dalí de l'Alt Empordà. El museu de Figueres, la casa de Portlligat i el castell de Púbol — tots a tocar d'Ordis.": "Three spaces forming the Dalí itinerary of Alt Empordà. The Figueres museum, Portlligat house and Púbol castle — all close to Ordis.",
  "15 min · El gran museu surrealista del món": "15 min · The world's greatest surrealist museum",
  "45 min · L'estudi on va viure i treballar": "45 min · The studio where he lived and worked",
  "45 min · El castell que Dalí va regalar a la Gala": "45 min · The castle Dalí gave to Gala",
  // lentorn — end CTA
  "L'Empordà és fàcil": "Empordà is easy",
  "d'explorar des": "to explore from",
  "d'Ordis.": "Ordis.",
  "A 15 minuts de Figueres, 20 de la costa i 45 del Cap de Creus. La casa és la base.": "15 minutes from Figueres, 20 from the coast and 45 from Cap de Creus. The house is your base.",
  // Seasons
  "Quan": "When",
  "veniu?": "are you coming?",
  "Cada estació": "Every season",
  "té el seu Empordà.": "has its Empordà.",
  "Som oberts tot l'any. L'estiu és el moment evident, però la primavera i la tardor són, per a nosaltres, els millors moments.": "We're open all year. Summer is the obvious choice, but spring and autumn are, for us, the best times.",
  "Març · Abril · Maig": "Mar · Apr · May",
  "Primavera": "Spring",
  "Els ametllers floreixen al febrer, els camps es pinten de groc al març, i ja es pot dinar a la terrassa al sol. Cales buides.": "Almond trees blossom in February, fields turn yellow in March, and you can already have lunch on the sun-drenched terrace. Empty coves.",
  "↓ Tramuntana": "↓ Tramuntana",
  "Juny · Juliol · Agost": "Jun · Jul · Aug",
  "Estiu": "Summer",
  "L'estació clàssica. Banys al matí, migdiada a l'ombra, sopars al jardí. Festes majors a tots els pobles de la comarca.": "The classic season. Morning swims, siesta in the shade, dinners in the garden. Village festivals throughout the area.",
  "● Alta temporada": "● Peak season",
  "Set. · Oct. · Nov.": "Sep · Oct · Nov",
  "Tardor": "Autumn",
  "El mar encara és banyable fins a mitjans d'octubre. Verema, bolets, vins novells i caminades pels camps.": "The sea is still swimmable until mid-October. Grape harvest, mushrooms, new wines and walks through the fields.",
  "★ Recomanat": "★ Recommended",
  "Des. · Gener · Febrer": "Dec · Jan · Feb",
  "Hivern": "Winter",
  "Sol baix, llar de foc encesa i mantes als sofàs. Bo per a estades llargues de feina remota o grups que busquen pau.": "Low sun, lit fireplace and blankets on the sofas. Good for long remote-work stays or groups seeking peace and quiet.",
  "★ Baixa temporada": "★ Low season",
  // Misc
  "Sou a quinze minuts de l'autopista.": "You're fifteen minutes from the motorway.",
  "01 · Façana · jardí · primavera 2026": "01 · Façade · garden · spring 2026",
  "No. 01 — Casa de poble · Alt Empordà": "No. 01 — Village house · Alt Empordà",
  "Foto · 01 / XXIV": "Photo · 01 / XXIV",
  "Distribució": "Layout",
  "Com està distribuïda.": "How it is arranged.",
  "Espai central": "Central space",
  // Reviews
  "Érem 10 persones per celebrar un aniversari i tothom va trobar el seu espai. El que més ens va sorprendre va ser la terrassa: vam sopar llarg cada nit, sense pressa. Exactament el que buscàvem.": "We were 10 people celebrating an anniversary and everyone found their space. What surprised us most was the terrace: we had long dinners every night, without rush. Exactly what we were looking for.",
  "Perfecta per a grups. La cuina té tot el que necessites, les habitacions són generoses i el jardí es converteix ràpidament en el lloc on passes el dia. Vam arribar amb ganes de desconnectar i ho vam aconseguir.": "Perfect for groups. The kitchen has everything you need, the bedrooms are generous and the garden quickly becomes the place where you spend your day. We arrived wanting to switch off and we did.",
  "Juny 2025": "June 2025",
  "Maig 2025": "May 2025",
  // Ubicació — arrive cards
  "Des de Barcelona, AP-7 fins a Figueres Sud (sortida 4). Després N-260 direcció Llançà i girar a Ordis. 1 h 30 de Barcelona, 50 min de Perpinyà.": "From Barcelona, take the AP-7 to Figueres Sud (exit 4). Then N-260 towards Llançà and turn to Ordis. 1h 30 from Barcelona, 50 min from Perpignan.",
  "AVE a Figueres-Vilafant": "High-speed train to Figueres-Vilafant",
  "Des de Barcelona-Sants, AVE en 55 minuts. Madrid-Barcelona-Figueres directe. De l'estació a la casa, 15 minuts en taxi (uns 22 €).": "From Barcelona-Sants, high-speed train in 55 minutes. Madrid-Barcelona-Figueres direct. From the station to the house, 15 minutes by taxi (approx. €22).",
  "Girona o Barcelona": "Girona or Barcelona",
  "Aeroport de Girona-Costa Brava a 50 minuts. Barcelona-El Prat a 1 h 30. Lloguer de cotxe recomanat.": "Girona-Costa Brava airport 50 minutes away. Barcelona-El Prat 1h 30. Car rental recommended.",
  "Girona · 45 km": "Girona · 45 km",
  "Barcelona · 140 km": "Barcelona · 140 km",
  "Plaça Catalunya 11": "Plaça Catalunya 11",
  "17772 Ordis · Alt Empordà · Girona": "17772 Ordis · Alt Empordà · Girona",
  "41° 58′ 12″ N · 2° 56′ 04″ E": "41° 58′ 12″ N · 2° 56′ 04″ E",
  // Contacte paragraph
  "Si voleu venir a veure-la abans de reservar, dir-nos que veniu amb un nadó o fer qualsevol pregunta — feu-nos arribar el missatge i us responem en poques hores.": "If you'd like to visit before booking, let us know you're coming with a baby, or ask any question — send us a message and we'll get back to you within a few hours.",
  "Resposta en menys de 24 h, normalment al matí": "Reply within 24 h, usually in the morning",
  "Dilluns a divendres · 9 a 20 h": "Monday to Friday · 9am to 8pm",
  "En enviar, acceptes que guardem el teu correu només per respondre't.": "By sending, you agree that we store your email only to reply to you.",
  "Rebut. Gràcies.": "Got it. Thank you.",
  "T'escrivim de tornada en poques hores. Si és urgent, truca'ns o envia'ns un WhatsApp al +34 629 32 43 96.": "We'll reply within a few hours. For urgent enquiries, call or WhatsApp us at +34 629 32 43 96.",
  // Reservar
  "— Estada mínima · 2 nits en general · 3–7 nits (estiu & festius, consultar)": "— Minimum stay · 2 nights in general · 3–7 nights (summer & holidays, please enquire)",
  "En general 2 nits. Mesos d'estiu i festius, entre 3 i 7 nits (consultar).": "2 nights in general. Summer months and public holidays, between 3 and 7 nights (please enquire).",
  "Entrada a partir de les 16 h. Sortida abans de les 11 h. Si necessiteu flexibilitat, demaneu-nos-ho.": "Check-in from 4 pm. Check-out before 11 am. If you need flexibility, just ask.",
  "Gratuïta fins a 30 dies abans. Després, 50% del total. Una setmana abans, 100%.": "Free up to 30 days before. After that, 50% of total. One week before, 100%.",
  "No permesos a l'interior de la casa. Benvinguts al jardí. Es pot parlar.": "Not allowed inside the house. Welcome in the garden. Happy to discuss.",
  "Neteja final inclosa al preu. Llençols i tovalloles també. Demanem que deixeu la cuina lliure de plats bruts.": "Final cleaning included in the price. Sheets and towels too. We just ask that you leave the kitchen free of dirty dishes.",
  "— Sense pagament fins a confirmació": "— No payment until confirmed",
  "— Cancel·lació gratuïta fins a 14 dies": "— Free cancellation up to 30 days",
  "— També podeu reservar directament aquí": "— You can also book directly here",
});

STATIC_TEXT.fr = {
  ...Object.fromEntries(Object.keys(STATIC_TEXT.es).map(k => [k, k])),
  "Inici": "Accueil", "La casa": "La maison", "L'entorn": "Les environs", "Ubicació": "Situation", "Contacte": "Contact", "Reservar": "Réserver", "Escriviu-nos": "Écrivez-nous",
  "Casa de poble · Ordis": "Maison de village · Ordis",
  "Registre: HUTS-001756": "Registre : HUTS-001756", "Seguiu-nos ·": "Suivez-nous ·", "Tancar ✕": "Fermer ✕",
  "Capacitat": "Capacité", "Habitacions": "Chambres", "Distància al mar": "Distance de la mer", "Fins a 13 persones": "Jusqu'à 13 personnes", "5 dormitoris · 2 banys": "5 chambres · 2 salles de bains",
  "Piscina petita per a nens, barbacoa, jardí, vòlei": "Petite piscine pour enfants, barbecue, jardin, volley", "Descobreix-la": "Découvrez-la",
  "Una casa de poble a Ordis": "Une maison de village à Ordis", "L'Ametller, al cor de l'Empordà.": "L'Ametller, au cœur de l'Empordà.",
  "verificades": "vérifiés",
  "L'Ametller / Ubicació": "L'Ametller / Situation", "On som, i com s'hi arriba.": "Où nous sommes et comment arriver.",
  "A Ordis, un poble tranquil al cor de l'Empordà. A uns 20 minuts de la costa, a 15 de Figueres i Besalú, i a 20 de Banyoles.": "À Ordis, un village tranquille au cœur de l'Empordà. À environ 20 minutes de la côte, 15 de Figueres et Besalú, et 20 de Banyoles.",
  "— Distàncies": "— Distances", "Al cor de l'Empordà.": "Au cœur de l'Empordà.",
  "Com s'hi arriba.": "Comment arriver.", "01 — Cotxe": "01 — Voiture", "AP-7, sortida 4": "AP-7, sortie 4", "02 — Tren": "02 — Train", "03 — Avió": "03 — Avion",
  "Aparcament privat": "Parking privé", "4 cotxes": "4 voitures", "Recollida": "Accueil", "L'adreça": "L'adresse", "Hi sou a casa.": "Vous êtes chez vous.", "Obrir a Google Maps": "Ouvrir dans Google Maps",
  "L'Ametller / Contacte": "L'Ametller / Contact", "Escriviu-nos, responem el mateix dia.": "Écrivez-nous, nous répondons le jour même.",
  "— Correu": "— E-mail", "— Telèfon & WhatsApp": "— Téléphone et WhatsApp", "Nom": "Nom", "Correu": "E-mail", "Telèfon": "Téléphone", "Telèfon (opcional)": "Téléphone (optionnel)",
  "Quantes persones": "Nombre de personnes", "Dates aproximades": "Dates approximatives", "El vostre missatge": "Votre message",
  "L'Ametller / Reservar": "L'Ametller / Réserver", "Reservar L'Ametller.": "Réserver L'Ametller.", "Disponibilitat": "Disponibilité", "← Anterior": "← Précédent", "Següent →": "Suivant →",
  "Lliure": "Disponible", "Reservat": "Réservé", "La vostra selecció": "Votre sélection", "La vostra estada": "Votre séjour", "— Entrada": "— Arrivée", "— Sortida": "— Départ", "— Nits": "— Nuits",
  "Persones": "Personnes", "Nom i cognoms": "Nom et prénom", "— Estimació": "— Estimation", "Sol·licitar reserva": "Demander la réservation",
  "Les condicions.": "Les conditions.", "Estades mínimes": "Séjours minimums", "Entrada i sortida": "Arrivée et départ", "Fiança": "Caution", "Cancel·lació": "Annulation", "Gossos": "Chiens", "Neteja": "Ménage",
  "Les habitacions": "Les chambres", "Llit doble": "Lit double", "Llit individual": "Lit simple", "Llençols inclosos": "Draps inclus", "Banys": "Salles de bains", "complets": "complètes", "Bany 1": "Salle de bains 1", "Habitació 1": "Chambre 1", "Passadís": "Couloir", "Cuina": "Cuisine", "Independent": "Indépendante", "Vestíbul": "Vestibule", "Menjador": "Salle à manger", "Terrassa coberta": "Terrasse couverte", "Jardí · pista de vòlei": "Jardin · terrain de volley",
  "Gener": "Janvier", "Febrer": "Février", "Març": "Mars", "Abril": "Avril", "Maig": "Mai", "Juny": "Juin", "Juliol": "Juillet", "Agost": "Août", "Setembre": "Septembre", "Octubre": "Octobre", "Novembre": "Novembre", "Desembre": "Décembre",
  "dl": "lu", "dt": "ma", "dc": "me", "dj": "je", "dv": "ve", "ds": "sa", "dg": "di"
};

/* ── French supplementary translations ── */
Object.assign(STATIC_TEXT.fr, {
  // Room numbers
  "03 — Habitació 1 · 3 places": "03 — Chambre 1 · 3 personnes",
  "03 — Habitació 1 · 2 places": "03 — Chambre 1 · 2 personnes",
  "04 — Habitació 2 · 3 places": "04 — Chambre 2 · 3 personnes",
  "05 — Habitació 3 · 3 places": "05 — Chambre 3 · 3 personnes",
  "06 — Habitació 4 · 2 places": "06 — Chambre 4 · 2 personnes",
  "07 — Habitació 5 · 2 places": "07 — Chambre 5 · 2 personnes",
  "08 — 2 banys complets": "08 — 2 salles de bains complètes",
  // Room subtitles
  "Doble": "Double",
  "+ individual amb balcó": "+ simple avec balcon",
  "+ individual": "+ simple",
  "amb balcó": "avec balcon",
  "tranquil·la": "tranquille",
  "tres llits": "trois lits",
  "complets": "complètes",
  // Room descriptions — Hab 1
  "Llit de matrimoni i llit individual. Balcó propi amb vistes a l'exterior. La combinació ideal per a una parella amb un fill, o per a tres amics que volen el seu espai.": "Lit double et lit simple. Balcon privé avec vue sur l'extérieur. La combinaison idéale pour un couple avec un enfant, ou trois amis qui veulent chacun leur espace.",
  // Room descriptions — Hab 2
  "Una habitació molt lluminosa amb tres llits individuals i dues finestres grans. Perfecta per a nens o joves que prefereixen cadascun el seu espai.": "Une chambre très lumineuse avec trois lits simples et deux grandes fenêtres. Parfaite pour des enfants ou des jeunes qui préfèrent chacun leur espace.",
  // Room descriptions — Hab 3
  "Llit de matrimoni i llit individual. Ventilador de sostre i ambient tranquil. Ideal per a famílies amb un fill o tres amics que volen cada un el seu espai.": "Lit double et lit simple. Ventilateur de plafond et ambiance tranquille. Idéal pour les familles avec un enfant ou trois amis qui veulent chacun leur espace.",
  // Room descriptions — Hab 4
  "La habitació més serena de la casa. Llit de matrimoni, tauleta de nit i llum suau. Perfecta per a una parella que vol descansar de debò.": "La chambre la plus sereine de la maison. Lit double, table de chevet et lumière douce. Parfaite pour un couple qui souhaite vraiment se reposer.",
  // Room descriptions — Hab 5
  "Llit de matrimoni amb balcó amb vistes al jardí i armari ampli. La llum del matí entra de ple i la brisa de l'Empordà refresca les nits d'estiu.": "Lit double avec balcon donnant sur le jardin et grande armoire. La lumière du matin entre à flots et la brise de l'Empordà rafraîchit les nuits d'été.",
  // Room descriptions — old (kept for fallback)
  "La habitació principal. Llit de matrimoni, balcó amb vistes al jardí i armari ampli. La llum del matí entra de ple i la brisa de l'Empordà refresca les nits d'estiu.": "La chambre principale. Lit double, balcon avec vue sur le jardin et grande armoire. La lumière du matin entre à flots et la brise de l'Empordà rafraîchit les nuits d'été.",
  "Un llit de matrimoni i un llit individual al costat: la combinació ideal per a una parella amb un nen, o per a tres amics que volen anar junts. Ventilador de sostre i ambients tranquils.": "Un lit double et un simple à côté : la combinaison idéale pour un couple avec un enfant, ou trois amis qui voyagent ensemble. Ventilateur de plafond et ambiance tranquille.",
  "Mateixa configuració que l'habitació 3 però amb un ambient diferent: armari de fusta, finestra a l'exterior i molta tranquil·litat. Ideal per a famílies amb un fill.": "Même configuration que la chambre 3 mais dans une ambiance différente : armoire en bois, fenêtre sur l'extérieur et grande tranquillité. Idéal pour les familles avec un enfant.",
  // Banys
  "La casa disposa de dos banys complets en total. Tots dos tenen marbre, espai per deixar-hi les coses i assecador. Les tovalloles estan incloses a totes les reserves.": "La maison dispose de deux salles de bains complètes. Les deux ont du marbre, de l'espace de rangement et un sèche-cheveux. Les serviettes sont incluses dans toutes les réservations.",
  // Kitchen
  "Cuina independent, separada del menjador, totalment equipada: forn, vitroceràmica, rentavaixelles, nevera gran, llar de foc, cafetera exprés i italiana. Pensada per cuinar de debò.": "Cuisine indépendante, séparée de la salle à manger, entièrement équipée : four, plaques, lave-vaisselle, grand réfrigérateur, cheminée, cafetière expresso et italienne. Pensée pour vraiment cuisiner.",
  // Living room
  "Una sala llarga, assolellada, amb sofàs profunds i taula gran per tretze, i vistes al jardí. El cor de la casa: llargues sobretaules, tardes de cartes, partides de Trivial.": "Une grande pièce ensoleillée avec canapés profonds et grande table pour treize, avec vue sur le jardin. Le cœur de la maison : longues tablées, après-midis de cartes, soirées Trivial.",
  // Room features
  "Accés a balcó": "Accès au balcon",
  "Balcó · vistes jardí": "Balcon · vues sur le jardin",
  "Armari": "Armoire",
  "Armaris": "Armoires",
  "Ventilador sostre": "Ventilateur de plafond",
  "Tauletes de nit": "Tables de chevet",
  "Tauleta de nit": "Table de chevet",
  "Armari fusta": "Armoire en bois",
  "Finestra exterior": "Fenêtre extérieure",
  "3 llits individuals": "3 lits simples",
  "2 finestres grans": "2 grandes fenêtres",
  "Aire condicionat": "Climatisation",
  "Llit doble": "Lit double",
  "Llit individual": "Lit simple",
  "Llençols inclosos": "Draps inclus",
  "Bany 2 · dutxa": "Salle de bains 2 · douche",
  "Tovalloles incloses": "Serviettes incluses",
  "Assecadors": "Sèche-cheveux",
  "Productes bàsics": "Produits de base",
  // Living & kitchen features
  "Llar de foc": "Cheminée",
  "Taula 13 coberts": "Table pour 13",
  "Televisió": "TV",
  "Calefacció central": "Chauffage central",
  "Forn · vitroceràmica": "Four · plaques",
  "1 nevera gran": "1 grand réfrigérateur",
  "Rentavaixelles": "Lave-vaisselle",
  "Cafetera exprés i italiana": "Cafetière expresso et italienne",
  "Vaixella per 13": "Vaisselle pour 13",
  "Estris bàsics": "Ustensiles de base",
  // Garden
  "Piscina petita · per a nens": "Petite piscine · pour les enfants",
  "Inflable infantil": "Château gonflable",
  "Barbacoa al jardí": "Barbecue dans le jardin",
  "Pista de vòlei": "Terrain de volley",
  "Taula exterior · 13 coberts": "Table extérieure · 13 couverts",
  "Gandules · zona chill": "Transats · coin détente",
  // Room header
  "Les habitacions": "Les chambres",
  "— 5 habitacions · 13 places · 2 banys": "— 5 chambres · 13 personnes · 2 salles de bains",
  "Banys": "Salles de bains",
  // Amenities section titles
  "— Cuina": "— Cuisine",
  "— Confort": "— Confort",
  "— Exterior": "— Extérieur",
  // Amenities items
  "Forn elèctric": "Four électrique",
  "Vitroceràmica 4 focs": "Plaques 4 feux",
  "Nevera + congelador": "Réfrigérateur + congélateur",
  "Cafetera exprés": "Cafetière expresso",
  "Cafetera italiana": "Cafetière italienne",
  "Microones": "Micro-ondes",
  "Vaixella i coberts": "Vaisselle et couverts",
  "Olis, sal, espècies bàsiques": "Huiles, sel, épices de base",
  "Wi-Fi fibra": "Wi-Fi fibre",
  "Ventiladors de sostre": "Ventilateurs de plafond",
  "Llençols i tovalloles": "Draps et serviettes",
  "Bressol i trona": "Lit bébé et chaise haute",
  "Sota petició": "Sur demande",
  "Jardí privat": "Jardin privé",
  "Taula exterior": "Table extérieure",
  "Gandules": "Transats",
  "Aparcament": "Parking",
  "Es permeten gossos": "Chiens acceptés",
  "Carregador cotxe elèctric": "Chargeur voiture électrique",
  "Demanar": "Nous consulter",
  "Fora · consultar": "Dehors · nous consulter",
  "Sales": "Salons",
  "Hab.": "Ch.",
  "Inclòs": "Inclus",
  "3 mides": "3 tailles",
  "Reglament.": "Réglm.",
  "1 ut.": "1 unité",
  "13 places": "13 couverts",
  "La llista completa. Si necessiteu alguna cosa més (trona, llit per a bebè, ventiladors extra), només cal demanar-ho i ho preparem abans que arribeu.": "La liste complète. Si vous avez besoin de quelque chose d'autre (chaise haute, lit bébé, ventilateurs supplémentaires), demandez-le et nous le préparerons avant votre arrivée.",
  "Tot el que hi trobareu.": "Tout ce que vous trouverez.",
  // CTA la-casa
  "— Endavant": "— Étape suivante",
  "Veieu disponibilitat": "Voir la disponibilité",
  "trieu les dates": "choisissez vos dates",
  // Footer
  "Seguiu-nos": "Suivez-nous",
  // lentorn — page head
  "L'Ametller / L'entorn": "L'Ametller / Les environs",
  "al voltant.": "autour.",
  "Mar, pobles medievals i el rastre de Dalí. L'Ametller és una base tranquil·la al cor de l'Alt Empordà — la costa i Figueres a menys de 20 minuts.": "Mer, villages médiévaux et la trace de Dalí. L'Ametller est une base tranquille au cœur de l'Alt Empordà — la côte et Figueres à moins de 20 minutes.",
  // lentorn — coast
  "01 — Costa": "01 — Côte",
  "costa.": "côte.",
  "A 20 minuts de l'Escala i Empúries, i a 45 de Cadaqués i el Cap de Creus. La Costa Brava comença a tocar de casa.": "À 20 minutes de l'Escala et Empúries, et à 45 de Cadaqués et du Cap de Creus. La Costa Brava commence ici.",
  "45 min · Cases blanques sobre el mar": "45 min · Maisons blanches sur la mer",
  "50 min · Parc natural, cales a peu": "50 min · Parc naturel, criques à pied",
  "20 min · Ruïnes greco-romanes al mar": "20 min · Ruines gréco-romaines au bord de la mer",
  "45 min · Cala tranquil·la, estudi de Dalí": "45 min · Crique tranquille, atelier de Dalí",
  // lentorn — interior
  "02 — Interior": "02 — Intérieur",
  "interior.": "intérieur.",
  "Besalú a 15 minuts, Banyoles a 20. Sant Pere de Rodes, Peratallada i Castelló d'Empúries a menys d'una hora. Pedra, camps i pobles medievals.": "Besalú à 15 minutes, Banyoles à 20. Sant Pere de Rodes, Peratallada et Castelló d'Empúries à moins d'une heure. Pierre, champs et villages médiévaux.",
  "15 min · Pont romànic, jueria medieval": "15 min · Pont roman, juiverie médiévale",
  "35 min · Monestir benedictí, vistes al mar": "35 min · Monastère bénédictin, vues sur la mer",
  "45 min · Poble medieval tallat en pedra": "45 min · Village médiéval taillé dans la pierre",
  "20 min · Llac natural, casc antic": "20 min · Lac naturel, vieille ville",
  // lentorn — Dalí
  "03 — Triangle Dalí": "03 — Triangle Dalí",
  "El Triangle": "Le Triangle",
  "Tres espais que formen l'itinerari Dalí de l'Alt Empordà. El museu de Figueres, la casa de Portlligat i el castell de Púbol — tots a tocar d'Ordis.": "Trois espaces qui forment l'itinéraire Dalí de l'Alt Empordà. Le musée de Figueres, la maison de Portlligat et le château de Púbol — tous proches d'Ordis.",
  "15 min · El gran museu surrealista del món": "15 min · Le plus grand musée surréaliste du monde",
  "45 min · L'estudi on va viure i treballar": "45 min · L'atelier où il a vécu et travaillé",
  "45 min · El castell que Dalí va regalar a la Gala": "45 min · Le château que Dalí a offert à Gala",
  // lentorn — end CTA
  "L'Empordà és fàcil": "L'Empordà est facile",
  "d'explorar des": "à explorer depuis",
  "d'Ordis.": "Ordis.",
  "A 15 minuts de Figueres, 20 de la costa i 45 del Cap de Creus. La casa és la base.": "À 15 minutes de Figueres, 20 de la côte et 45 du Cap de Creus. La maison est votre base.",
  // Seasons
  "Quan": "Quand",
  "veniu?": "venez-vous ?",
  "Cada estació": "Chaque saison",
  "té el seu Empordà.": "a son Empordà.",
  "Som oberts tot l'any. L'estiu és el moment evident, però la primavera i la tardor són, per a nosaltres, els millors moments.": "Nous sommes ouverts toute l'année. L'été est le choix évident, mais le printemps et l'automne sont, pour nous, les meilleurs moments.",
  "Març · Abril · Maig": "Mar. · Avr. · Mai",
  "Primavera": "Printemps",
  "Els ametllers floreixen al febrer, els camps es pinten de groc al març, i ja es pot dinar a la terrassa al sol. Cales buides.": "Les amandiers fleurissent en février, les champs se peignent de jaune en mars, et on peut déjà déjeuner en terrasse au soleil. Criques désertes.",
  "↓ Tramuntana": "↓ Tramontane",
  "Juny · Juliol · Agost": "Juin · Juil. · Août",
  "Estiu": "Été",
  "L'estació clàssica. Banys al matí, migdiada a l'ombra, sopars al jardí. Festes majors a tots els pobles de la comarca.": "La saison classique. Baignades le matin, sieste à l'ombre, dîners au jardin. Fêtes locales dans tous les villages de la région.",
  "● Alta temporada": "● Haute saison",
  "Set. · Oct. · Nov.": "Sep. · Oct. · Nov.",
  "Tardor": "Automne",
  "El mar encara és banyable fins a mitjans d'octubre. Verema, bolets, vins novells i caminades pels camps.": "La mer est encore baignable jusqu'à mi-octobre. Vendanges, champignons, vins nouveaux et promenades dans les champs.",
  "★ Recomanat": "★ Recommandé",
  "Des. · Gener · Febrer": "Déc. · Jan. · Fév.",
  "Hivern": "Hiver",
  "Sol baix, llar de foc encesa i mantes als sofàs. Bo per a estades llargues de feina remota o grups que busquen pau.": "Soleil bas, cheminée allumée et couvertures sur les canapés. Idéal pour les longs séjours en télétravail ou les groupes cherchant la paix.",
  "★ Baixa temporada": "★ Basse saison",
  // Misc
  "Sou a quinze minuts de l'autopista.": "Vous êtes à quinze minutes de l'autoroute.",
  "01 · Façana · jardí · primavera 2026": "01 · Façade · jardin · printemps 2026",
  "No. 01 — Casa de poble · Alt Empordà": "No. 01 — Maison de village · Alt Empordà",
  "Foto · 01 / XXIV": "Photo · 01 / XXIV",
  "Distribució": "Distribution",
  "Com està distribuïda.": "Comment elle est distribuée.",
  "Espai central": "Espace central",
  "Aparcament privat": "Parking privé",
  // Ubicació — arrive cards
  "Des de Barcelona, AP-7 fins a Figueres Sud (sortida 4). Després N-260 direcció Llançà i girar a Ordis. 1 h 30 de Barcelona, 50 min de Perpinyà.": "Depuis Barcelone, AP-7 jusqu'à Figueres Sud (sortie 4). Puis N-260 direction Llançà et tourner vers Ordis. 1 h 30 depuis Barcelone, 50 min depuis Perpignan.",
  "AVE a Figueres-Vilafant": "TGV vers Figueres-Vilafant",
  "Des de Barcelona-Sants, AVE en 55 minuts. Madrid-Barcelona-Figueres directe. De l'estació a la casa, 15 minuts en taxi (uns 22 €).": "Depuis Barcelone-Sants, TGV en 55 minutes. Madrid-Barcelone-Figueres direct. De la gare à la maison, 15 minutes en taxi (environ 22 €).",
  "Girona o Barcelona": "Gérone ou Barcelone",
  "Aeroport de Girona-Costa Brava a 50 minuts. Barcelona-El Prat a 1 h 30. Lloguer de cotxe recomanat.": "Aéroport de Gérone-Costa Brava à 50 minutes. Barcelone-El Prat à 1 h 30. Location de voiture recommandée.",
  "Girona · 45 km": "Gérone · 45 km",
  "Barcelona · 140 km": "Barcelone · 140 km",
  "17772 Ordis · Alt Empordà · Girona": "17772 Ordis · Alt Empordà · Gérone",
  "41° 58′ 12″ N · 2° 56′ 04″ E": "41° 58′ 12″ N · 2° 56′ 04″ E",
  // Contacte
  "Si voleu venir a veure-la abans de reservar, dir-nos que veniu amb un nadó o fer qualsevol pregunta — feu-nos arribar el missatge i us responem en poques hores.": "Si vous souhaitez la visiter avant de réserver, nous dire que vous venez avec un bébé ou poser des questions — envoyez-nous un message et nous répondons en quelques heures.",
  "Resposta en menys de 24 h, normalment al matí": "Réponse dans les 24 h, habituellement le matin",
  "Dilluns a divendres · 9 a 20 h": "Lundi à vendredi · 9 h à 20 h",
  "En enviar, acceptes que guardem el teu correu només per respondre't.": "En envoyant, vous acceptez que nous conservions votre e-mail uniquement pour vous répondre.",
  "Rebut. Gràcies.": "Reçu. Merci.",
  "T'escrivim de tornada en poques hores. Si és urgent, truca'ns o envia'ns un WhatsApp al +34 629 32 43 96.": "Nous vous répondrons en quelques heures. Pour les urgences, appelez ou envoyez un WhatsApp au +34 629 32 43 96.",
  // Reservar
  "— Estada mínima · 2 nits en general · 3–7 nits (estiu & festius, consultar)": "— Séjour minimum · 2 nuits en général · 3–7 nuits (été et fériés, nous consulter)",
  "En general 2 nits. Mesos d'estiu i festius, entre 3 i 7 nits (consultar).": "En général 2 nuits. Mois d'été et jours fériés, entre 3 et 7 nuits (nous consulter).",
  "Entrada a partir de les 16 h. Sortida abans de les 11 h. Si necessiteu flexibilitat, demaneu-nos-ho.": "Arrivée à partir de 16 h. Départ avant 11 h. Si vous avez besoin de flexibilité, demandez-nous.",
  "Gratuïta fins a 30 dies abans. Després, 50% del total. Una setmana abans, 100%.": "Gratuite jusqu'à 30 jours avant. Ensuite 50 % du total. Une semaine avant, 100 %.",
  "No permesos a l'interior de la casa. Benvinguts al jardí. Es pot parlar.": "Non admis à l'intérieur. Bienvenus dans le jardin. Nous consulter.",
  "Neteja final inclosa al preu. Llençols i tovalloles també. Demanem que deixeu la cuina lliure de plats bruts.": "Nettoyage final inclus dans le prix. Draps et serviettes aussi. Nous demandons juste de laisser la cuisine sans vaisselle sale.",
  "— Sense pagament fins a confirmació": "— Aucun paiement avant confirmation",
  "— Cancel·lació gratuïta fins a 14 dies": "— Annulation gratuite jusqu'à 30 jours",
  "— També podeu reservar directament aquí": "— Vous pouvez aussi réserver directement ici",
  "Juny 2025": "Juin 2025",
  "Maig 2025": "Mai 2025",
});

const STATIC_ATTRS = {
  es: {
    "El vostre nom": "Vuestro nombre",
    "el-vostre@correu.com": "vuestro@correo.com",
    "+34 ___ __ __ __": "+34 ___ __ __ __",
    "p.ex. 14 — 21 de juliol": "p. ej. 14 — 21 de julio",
    "Una mica de context — quanta gent, què busqueu, dubtes…": "Un poco de contexto: cuánta gente, qué buscáis, dudas..."
  },
  en: {
    "El vostre nom": "Your name",
    "el-vostre@correu.com": "your@email.com",
    "+34 ___ __ __ __": "+34 ___ __ __ __",
    "p.ex. 14 — 21 de juliol": "e.g. 14 — 21 July",
    "Una mica de context — quanta gent, què busqueu, dubtes…": "A little context: how many guests, what you're looking for, questions..."
  },
  fr: {
    "El vostre nom": "Votre nom",
    "el-vostre@correu.com": "votre@email.com",
    "+34 ___ __ __ __": "+34 ___ __ __ __",
    "p.ex. 14 — 21 de juliol": "p. ex. 14 — 21 juillet",
    "Una mica de context — quanta gent, què busqueu, dubtes…": "Un peu de contexte : nombre de personnes, ce que vous cherchez, questions..."
  }
};

const PAGE_TITLES = {
  es: {
    "L'Ametller · Casa de poble a l'Alt Empordà": "L'Ametller · Casa de poble en el Alt Empordà",
    "La casa · L'Ametller": "La casa · L'Ametller",
    "L'entorn · L'Ametller": "El entorno · L'Ametller",
    "Ubicació · L'Ametller": "Ubicación · L'Ametller",
    "Contacte · L'Ametller": "Contacto · L'Ametller",
    "Reservar · L'Ametller": "Reservar · L'Ametller"
  },
  en: {
    "L'Ametller · Casa de poble a l'Alt Empordà": "L'Ametller · Village house in Alt Empordà",
    "La casa · L'Ametller": "The house · L'Ametller",
    "L'entorn · L'Ametller": "The area · L'Ametller",
    "Ubicació · L'Ametller": "Location · L'Ametller",
    "Contacte · L'Ametller": "Contact · L'Ametller",
    "Reservar · L'Ametller": "Book · L'Ametller"
  },
  fr: {
    "L'Ametller · Casa de poble a l'Alt Empordà": "L'Ametller · Maison de village dans l'Alt Empordà",
    "La casa · L'Ametller": "La maison · L'Ametller",
    "L'entorn · L'Ametller": "Les environs · L'Ametller",
    "Ubicació · L'Ametller": "Situation · L'Ametller",
    "Contacte · L'Ametller": "Contact · L'Ametller",
    "Reservar · L'Ametller": "Réserver · L'Ametller"
  }
};

/* ── Active language ── */
let currentLang = localStorage.getItem('ametller_lang') || 'ca';

function setLang(lang) {
  if (!T[lang]) return;
  currentLang = lang;
  localStorage.setItem('ametller_lang', lang);

  /* Update button states */
  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.lang === lang);
  });

  /* Apply translations */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (T[lang][key] !== undefined) {
      el.innerHTML = T[lang][key];
    }
  });

  applyStaticTranslations(lang);
  syncFaqSchema(lang);
}

function preserveWhitespace(original, translated) {
  const start = original.match(/^\s*/)?.[0] || "";
  const end = original.match(/\s*$/)?.[0] || "";
  return `${start}${translated}${end}`;
}

function plainText(html) {
  const tmp = document.createElement('template');
  tmp.innerHTML = html;
  return (tmp.content.textContent || '').replace(/\s+/g, ' ').trim();
}

function buildStaticLookup(lang) {
  const lookup = { ...(STATIC_TEXT[lang] || {}) };
  Object.keys(T.ca || {}).forEach(key => {
    if (T[lang]?.[key] !== undefined) {
      lookup[plainText(T.ca[key])] = plainText(T[lang][key]);
    }
  });
  return lookup;
}

function applyStaticTranslations(lang) {
  const lookup = buildStaticLookup(lang);
  const attrLookup = STATIC_ATTRS[lang] || {};

  if (!document.documentElement.dataset.caTitle) {
    document.documentElement.dataset.caTitle = document.title;
  }
  const caTitle = document.documentElement.dataset.caTitle;
  document.title = lang === 'ca' ? caTitle : (PAGE_TITLES[lang]?.[caTitle] || caTitle);

  document.querySelectorAll('[placeholder]').forEach(el => {
    if (!el.dataset.caPlaceholder) el.dataset.caPlaceholder = el.getAttribute('placeholder') || '';
    const ca = el.dataset.caPlaceholder;
    el.setAttribute('placeholder', lang === 'ca' ? ca : (attrLookup[ca] || ca));
  });

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
      if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement?.closest('[data-i18n]')) continue;
    if (node.__caText === undefined) node.__caText = node.nodeValue;
    const caText = node.__caText;
    const key = caText.replace(/\s+/g, ' ').trim();
    const translated = lang === 'ca' ? key : lookup[key];
    if (translated) node.nodeValue = preserveWhitespace(caText, translated);
  }
}


/* Manté el JSON-LD de FAQPage en l'idioma actiu, per als rastrejadors que executen JS */
function syncFaqSchema(lang) {
  const node = document.getElementById('faq-schema');
  if (!node || !T[lang]) return;
  const strip = html => {
    const d = document.createElement('div');
    d.innerHTML = html;
    return (d.textContent || '').trim();
  };
  const mainEntity = [];
  for (let i = 1; i <= 7; i++) {
    const q = T[lang]['faq_q' + i], a = T[lang]['faq_a' + i];
    if (q === undefined || a === undefined) return; // idioma incomplet: deixa el que hi ha
    mainEntity.push({
      '@type': 'Question',
      name: strip(q),
      acceptedAnswer: { '@type': 'Answer', text: strip(a) }
    });
  }
  node.textContent = JSON.stringify(
    { '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: lang, mainEntity },
    null, 2
  );
  document.documentElement.setAttribute('lang', lang);
}

/* ── Init on DOM ready ── */
document.addEventListener('DOMContentLoaded', () => {
  /* Wire up language buttons */
  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });
  /* Apply current language */
  if (currentLang !== 'ca') setLang(currentLang);
});
