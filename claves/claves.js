/* Las claves de un buen prompt para una app educativa + constructor. Se pinta dentro de #clavesPrompt */
(function () {
  var caja = document.getElementById('clavesPrompt'); if (!caja) return;
  var K = 'formacion-claves-prompt';
  var CLAVES = [
    ['🎯', 'Un objetivo que se pueda ver', 'Di qué sabrán hacer al terminar, no el tema.', 'Una app para trabajar la ortografía', 'Que escriban bien palabras con mb, nv, bl y br', 'objetivo'],
    ['👧', 'Quién la usa y dónde', 'Curso, si van solos o en grupo, cuánto rato y en qué aparato.', 'Para mi clase', 'Parejas de 3.º, en tableta, 10 minutos; varios leen despacio', 'quien'],
    ['🎬', 'Cuenta la partida paso a paso', 'Lo que se ve primero, qué se toca y cómo se acaba.', 'Que sea divertida', 'Sale una palabra con un hueco, eligen b o v, y a las 10 palabras termina', 'como'],
    ['💡', 'Decide qué pasa al fallar', 'Ahí es donde se aprende. Si no lo dices, solo pondrá «Incorrecto».', 'Que avise si está mal', 'Primer fallo, una pista. Segundo, la explicación. Y esa palabra vuelve al final', 'fallo'],
    ['📚', 'Pon tú el contenido', 'La IA se equivoca. Pega tus preguntas con sus respuestas.', 'Pon preguntas del agua', 'Usa solo estas 12 preguntas y estas respuestas: …', 'contenido'],
    ['♿', 'Que todos puedan usarla', 'Pide los apoyos desde el principio: añadirlos después cuesta más.', 'Que sea fácil', 'Botón para escuchar, letra grande y sin tiempo límite', 'apoyos'],
    ['🚧', 'Di también lo que no quieres', 'Sin límites, añade cosas que sobran.', '(no decir nada)', 'Sin pedir nombres, sin registro y sin clasificación entre compañeros', ''],
    ['✅', 'Pide que lo compruebe', 'Dale la lista de lo que tiene que revisar antes de dártela.', 'Que funcione bien', 'Antes de dármela, comprueba que cada respuesta correcta lo es y que se maneja con el dedo', '']
  ];
  var TIPOS = {
    juego: { n: '🎮 Juego', q: 'un juego educativo', aula: 1 },
    practica: { n: '✏️ Práctica con corrección', q: 'una app para practicar que corrige y explica', aula: 1 },
    aula: { n: '⏱️ Herramienta de clase', q: 'una herramienta para manejar la clase' },
    fichas: { n: '🖨️ Generador de fichas', q: 'un generador de fichas para imprimir' },
    papeleo: { n: '📋 Menos papeleo', q: 'una app para rellenar un documento del colegio en pocos minutos' }
  };
  var EJ = {
    juego: { nombre: 'El detective de la b y la v', quien: 'Alumnado de 3.º de Primaria, por parejas, 10 minutos. Varios leen despacio.', donde: ['tableta', 'pizarra digital'], objetivo: 'Que escriban bien palabras con mb, nv, bl y br, y sepan decir la regla.', como: 'Portada con botón «Empezar». Sale una palabra con un hueco y dos letras grandes: b y v. Eligen una. Al acertar, aparece una pista del misterio. A las 10 palabras se resuelve el caso y salen las palabras que hay que repasar.', contenido: 'Usa solo estas palabras: tambor, invierno, blusa, brazo, cambio, envidia, hablar, sombra, convivir, pueblo.\nReglas: antes de b se escribe m; después de n se escribe v; delante de l y r se escribe b.', fallo: 'pista', apoyos: ['escuchar', 'letra', 'tiempo', 'color', 'dibujos'], aspecto: 'Una detective simpática inventada, en una biblioteca antigua. Colores claros.' },
    practica: { nombre: 'La tienda del barrio', quien: 'Alumnado de 2.º de Primaria, de forma individual, 10 minutos.', donde: ['tableta', 'ordenador'], objetivo: 'Que resuelvan problemas de una operación eligiendo si hay que sumar o restar.', como: 'Sale un problema corto con dibujos. Primero eligen «sumar» o «restar» y después escriben el resultado con un teclado grande. Son 8 problemas y al final ven cuáles tienen que repasar.', contenido: 'Tres tipos de problema: me gasto dinero, me dan dinero y cuánto me falta. Precios enteros de 1 a 50 euros, sin céntimos. El resultado nunca es negativo.', fallo: 'pista', apoyos: ['escuchar', 'letra', 'niveles', 'tiempo', 'dibujos'], aspecto: 'Una tienda de barrio con frutas y pan. Colores claros.' },
    aula: { nombre: 'Rincones en marcha', quien: 'La usa la maestra; la ve toda la clase de 1.º desde su sitio.', donde: ['pizarra digital'], objetivo: 'Que los grupos cambien de rincón sin que yo tenga que avisar.', como: 'Primero elijo cuántos grupos hay (de 2 a 6), escribo el nombre de cada rincón y los minutos. Al empezar se ve en grande dónde está cada grupo y cuánto queda. Al acabar el tiempo suena un aviso suave y cada grupo pasa al rincón siguiente.', contenido: 'Rincones de ejemplo: lectura, matemáticas, juego y arte. 12 minutos cada uno. Los grupos se llaman por colores.', fallo: 'no', apoyos: ['letra', 'color', 'dibujos'], aspecto: 'Muy sencillo, con números enormes y un color por grupo.' },
    fichas: { nombre: 'Fichas de multiplicar', quien: 'La usa el maestro para preparar fichas de 4.º de Primaria.', donde: ['ordenador'], objetivo: 'Tener en un minuto una ficha distinta cada día, con su solucionario.', como: 'Elijo cuántas operaciones quiero (de 6 a 20) y el nivel. Pulso «Crear ficha» y se ve cómo queda. Con «Otra» cambian los números. Con «Imprimir» sale la ficha en una hoja y el solucionario en otra.', contenido: 'Multiplicaciones por una cifra. Nivel 1: números de dos cifras sin llevadas. Nivel 2: dos cifras con llevadas. Nivel 3: tres cifras con llevadas. No se repite ninguna operación en la misma ficha.', fallo: 'no', apoyos: ['letra', 'niveles'], aspecto: 'Folio A4 vertical, limpio, con hueco para la fecha y el número de lista.' },
    papeleo: { nombre: 'Tutoría en dos minutos', quien: 'La usa el profesorado después de hablar con una familia.', donde: ['ordenador', 'móvil'], objetivo: 'Dejar hecho el registro de la tutoría en dos minutos, siempre con el mismo formato.', como: 'Relleno la fecha, el curso y el número de lista. Elijo el motivo en una lista y marco lo tratado. Escribo los acuerdos. Pulso «Crear registro» y sale el texto redactado, con un botón para copiarlo y otro para imprimirlo.', contenido: 'Motivos: evolución, conducta, asistencia, deberes y otro.\nApartados del registro: qué va bien, qué nos preocupa, acuerdos del colegio, acuerdos de la familia y próxima cita.', fallo: 'no', apoyos: ['letra'], aspecto: 'Serio y claro, en folio A4 vertical.' }
  };
  var DONDE = ['pizarra digital', 'tableta', 'móvil', 'ordenador'];
  var FALLO = {
    pista: ['Pista, luego explicación, y la pregunta vuelve al final', 'Al primer fallo, da una pista sin decir la solución. Al segundo, muestra la respuesta y explica por qué en una frase. Esa pregunta vuelve a salir al final.'],
    ahora: ['Explicación en el momento', 'Cuando falle, muestra la respuesta correcta y explica por qué en una frase, antes de seguir.'],
    fin: ['Repaso al terminar', 'No interrumpas durante la partida. Al terminar, muestra cada fallo con la respuesta correcta y una explicación breve.'],
    no: ['No corrige nada', '']
  };
  var APOYOS = {
    escuchar: ['🔊 Botón para escuchar', 'Un botón para escuchar en voz alta los enunciados, en español.'],
    letra: ['🔠 Letra grande y frases cortas', 'Letra grande, frases cortas y una sola idea en cada pantalla.'],
    niveles: ['🎚️ Tres niveles', 'Tres niveles de dificultad, que se eligen al empezar.'],
    tiempo: ['⏳ Sin tiempo límite', 'Sin tiempo límite ni cuenta atrás.'],
    color: ['🎨 No solo con color', 'Nunca indiques algo solo con el color: añade un icono o una palabra.'],
    dibujos: ['🖼️ Dibujos de apoyo', 'Dibujos sencillos o emojis que ayuden a entender, sin distraer.']
  };
  var DESPUES = [
    ['Un cambio, sin romper nada', 'Cambia solo esto: [explica un cambio]. No toques nada más de lo que ya funciona. Dame el index.html completo.'],
    ['Algo falla', 'Cuando hago [qué tocas], esperaba [qué debería pasar], pero pasa [qué ocurre]. Dime la causa en una frase, arréglalo y dame el index.html completo.'],
    ['Revisa el contenido', 'Haz una tabla con todas las preguntas, la respuesta que das por buena y por qué lo es. Marca las que tengan dos respuestas posibles, un error o una palabra difícil para [curso]. No cambies nada hasta que te diga.'],
    ['Ponte en su lugar', 'Imagina que eres [un alumno de 2.º que lee despacio]. Recorre la app desde el principio y dime en qué tres momentos te perderías. Propón un arreglo sencillo para cada uno y espera a que elija.'],
    ['Lista para publicar', 'Antes de publicarla: comprueba que no hay nombres ni datos personales en el código, que se maneja con el dedo y con el teclado, que cabe en un móvil y que funciona al abrir el archivo con doble clic. Corrige lo que falle y dame el index.html completo.']
  ];
  var css = document.createElement('style');
  css.textContent = '.cp{border:2px solid #C9B8F7;border-radius:20px;background:#fff;margin:0 0 24px;overflow:hidden}.cp>summary{list-style:none;cursor:pointer;display:flex;gap:14px;align-items:center;padding:16px 20px;background:linear-gradient(110deg,#F3EEFF,#E8F6FF)}.cp>summary::-webkit-details-marker{display:none}.cp>summary .i{font-size:2rem}.cp>summary b{display:block;font-family:var(--display);font-size:1.25rem;line-height:1.2}.cp>summary small{color:var(--tinta-suave);font-size:.98rem}.cp>summary .f{margin-left:auto;font-size:1.4rem;color:#6D3FD9;transition:transform .2s}.cp[open]>summary .f{transform:rotate(180deg)}.cp-c{padding:20px}.cp h4{font-family:var(--display);font-size:1.2rem;margin:26px 0 10px}.cp h4:first-child{margin-top:0}'
    + '.cp-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px}.cp-k{border:1.5px solid var(--linea);border-radius:16px;padding:15px;display:flex;flex-direction:column;gap:7px}.cp-k h5{margin:0;font-size:1.06rem;line-height:1.25;font-weight:800}.cp-k h5 span{color:#6D3FD9}.cp-k p{margin:0;font-size:.95rem;color:var(--tinta-suave);line-height:1.4}.cp-m,.cp-b{font-size:.93rem;line-height:1.38;border-radius:10px;padding:8px 10px}.cp-m{background:#FDECEE;color:#8E1F2C;margin-top:auto}.cp-b{background:#E2F4EA;color:#0D5535}'
    + '.cp-t{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}.cp-t button,.cp-o label{font:inherit;font-weight:700;border:1.5px solid var(--linea);background:#fff;border-radius:99px;padding:9px 15px;min-height:44px;cursor:pointer;color:var(--tinta)}.cp-t button[aria-pressed=true]{background:#6D3FD9;border-color:#6D3FD9;color:#fff}.cp-d{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;align-items:start}.cp-f label.l{display:block;font-weight:800;margin:0 0 4px}.cp-f .h{font-size:.88rem;color:var(--tinta-suave);margin:0 0 6px}.cp-f>div{margin-bottom:16px}.cp-f input[type=text],.cp-f textarea,.cp-f select{width:100%;font:inherit;border:1.5px solid #B9C5D8;border-radius:11px;padding:10px 12px;background:#fff;color:var(--tinta)}.cp-f textarea{min-height:92px;resize:vertical;line-height:1.45}.cp-o{display:flex;flex-wrap:wrap;gap:7px}.cp-o label{font-size:.92rem;padding:7px 13px;display:inline-flex;gap:7px;align-items:center}.cp-o label:has(input:checked){background:#EFE8FF;border-color:#6D3FD9}.cp-o input{width:17px;height:17px;accent-color:#6D3FD9}.cp-f :focus-visible,.cp-t :focus-visible,.cp-n :focus-visible{outline:3px solid #6D3FD9;outline-offset:2px}'
    + '.cp-r{position:sticky;top:96px}.cp-n{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}.cp-n button{font:inherit;font-size:.86rem;font-weight:700;border:0;border-radius:99px;padding:6px 11px;background:#EEF1F6;color:#4A5670;cursor:pointer}.cp-n button.s{background:#D8F2E3;color:#0D5535}.cp-r pre{white-space:pre-wrap;max-height:560px;overflow:auto;font-size:.88rem;line-height:1.5;padding:16px;margin:0;border-radius:14px}.cp-r .fila{margin-top:12px;gap:8px;flex-wrap:wrap}.cp-e{font-weight:800;margin:0 0 8px}'
    + '@media(max-width:900px){.cp-d{grid-template-columns:minmax(0,1fr)}.cp-r{position:static}.cp-c{padding:15px}}';
  document.head.appendChild(css);

  var vacio = { tipo: 'juego', nombre: '', quien: '', donde: [], objetivo: '', como: '', contenido: '', fallo: 'pista', apoyos: ['letra', 'tiempo', 'color'], aspecto: '' }, D;
  try { D = Object.assign({}, vacio, JSON.parse(localStorage.getItem(K) || '{}')); } catch (e) { D = Object.assign({}, vacio); }
  if (!TIPOS[D.tipo]) D.tipo = 'juego';
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var campo = function (id, et, ay, area) { return '<div><label class="l" for="cp-' + id + '">' + et + '</label><p class="h">' + ay + '</p>' + (area ? '<textarea id="cp-' + id + '" data-c="' + id + '"></textarea>' : '<input type="text" id="cp-' + id + '" data-c="' + id + '">') + '</div>'; };
  var casillas = function (g, l) { return '<div class="cp-o">' + l.map(function (x) { return '<label><input type="checkbox" data-g="' + g + '" value="' + x[0] + '">' + x[1] + '</label>'; }).join('') + '</div>'; };

  caja.innerHTML = '<details class="cp" id="cpDet"><summary><span class="i" aria-hidden="true">✨</span><div><b>¿Prefieres hacer la tuya? Las claves de un buen prompt</b><small>Ocho claves con ejemplos y un constructor que te escribe el encargo</small></div><span class="f" aria-hidden="true">⌄</span></summary><div class="cp-c">'
    + '<h4>Las ocho claves</h4><p style="max-width:70ch;margin:-4px 0 14px">La diferencia entre una app que se usa y otra que se olvida casi nunca está en la IA. Está en lo que le cuentas.</p><div class="cp-g">'
    + CLAVES.map(function (c, i) { return '<div class="cp-k"><h5>' + c[0] + ' <span>' + (i + 1) + ' ·</span> ' + c[1] + '</h5><p>' + c[2] + '</p><div class="cp-m">✗ ' + esc(c[3]) + '</div><div class="cp-b">✓ ' + esc(c[4]) + '</div></div>'; }).join('') + '</div>'
    + '<p class="fila" style="margin-top:14px"><a class="btn linea" href="materiales/infografias/claves-prompt-app.pdf" download>⬇ Las ocho claves en una hoja (PDF)</a></p>'
    + '<h4>El constructor: rellena y te escribe el prompt</h4><p style="max-width:70ch;margin:-4px 0 14px">Elige qué quieres hacer. Lo que dejes en blanco, se lo pedirá a la IA que te lo pregunte.</p>'
    + '<div class="cp-t" role="group" aria-label="Qué quieres hacer">' + Object.keys(TIPOS).map(function (t) { return '<button type="button" data-t="' + t + '">' + TIPOS[t].n + '</button>'; }).join('') + '</div>'
    + '<div class="cp-d"><div class="cp-f"><p class="fila" style="margin:0 0 16px;gap:8px;flex-wrap:wrap"><button type="button" class="btn suave" data-a="ejemplo">Ver un ejemplo relleno</button><button type="button" class="btn linea" data-a="vaciar">Empezar en blanco</button></p>'
    + campo('objetivo', '🎯 ¿Qué quieres conseguir?', 'Qué sabrán hacer al terminar o qué problema te quita.', 1)
    + campo('quien', '👧 ¿Quién la usa y cuánto rato?', 'Curso, solos o en grupo, minutos y algo que deba saber la IA. Sin nombres.', 1)
    + '<div><span class="l" style="display:block;font-weight:800;margin-bottom:6px">📱 ¿Dónde?</span>' + casillas('donde', DONDE.map(function (x) { return [x, x[0].toUpperCase() + x.slice(1)]; })) + '</div>'
    + campo('como', '🎬 ¿Cómo funciona, paso a paso?', 'Qué se ve primero, qué se toca y cómo se acaba.', 1)
    + campo('contenido', '📚 ¿Con qué contenido?', 'Pega tus preguntas, palabras, tipos de problema o apartados.', 1)
    + '<div id="cpFallo"><label class="l" for="cp-fallo">💡 ¿Qué pasa cuando se equivocan?</label><select id="cp-fallo" data-c="fallo">' + Object.keys(FALLO).filter(function (f) { return f !== 'no'; }).map(function (f) { return '<option value="' + f + '">' + FALLO[f][0] + '</option>'; }).join('') + '</select></div>'
    + '<div><span class="l" style="display:block;font-weight:800;margin-bottom:6px">♿ Apoyos</span>' + casillas('apoyos', Object.keys(APOYOS).map(function (a) { return [a, APOYOS[a][0]]; })) + '</div>'
    + campo('nombre', '🏷️ Nombre de la app', 'Si no lo tienes, te propondrá tres.')
    + campo('aspecto', '🎨 Aspecto', 'Un lugar, un personaje inventado o un estilo.')
    + '</div><div class="cp-r"><p class="cp-e" id="cpEst" aria-live="polite"></p><div class="cp-n" id="cpN"></div><pre class="codigo" id="cpSalida" tabindex="0" aria-label="Tu prompt"></pre><p class="fila"><button type="button" class="btn azul" data-copiar="cpSalida">Copiar mi prompt</button><a class="btn linea" href="https://gemini.google.com" target="_blank" rel="noopener">Abrir Gemini</a><button type="button" class="btn linea" data-a="txt">Guardar en .txt</button></p><p class="consejo">Pégalo en Gemini con <strong>Canvas</strong> activado. Contesta a sus preguntas y prueba la primera versión antes de pedir cambios.</p></div></div>'
    + '<h4>Después: cinco mensajes para mejorarla</h4><p style="max-width:70ch;margin:-4px 0 14px">Pide los cambios de uno en uno y prueba entre medias. Estos son los que más ahorran.</p><div class="cp-g">'
    + DESPUES.map(function (d, i) { return '<div class="cp-k"><h5>' + d[0] + '</h5><p id="cpD' + i + '" style="color:var(--tinta)">' + esc(d[1]) + '</p><button type="button" class="btn suave" style="margin-top:auto;align-self:flex-start" data-copiar="cpD' + i + '">Copiar</button></div>'; }).join('') + '</div>'
    + '<p class="alerta" style="margin-top:18px">Nunca pongas en el prompt nombres, fotos ni diagnósticos del alumnado. Y prueba tú la app entera antes de llevarla a clase: las respuestas correctas las decides tú.</p></div></details>';

  var q = function (s) { return caja.querySelector(s); }, qa = function (s) { return [].slice.call(caja.querySelectorAll(s)); };
  var lleno = function (t, n) { return String(t || '').trim().length >= n; };
  function estado() {
    var aula = TIPOS[D.tipo].aula;
    return [lleno(D.objetivo, 12), lleno(D.quien, 8) && D.donde.length > 0, lleno(D.como, 30), !aula || D.fallo !== 'no', lleno(D.contenido, 15), D.apoyos.length > 0, true, true];
  }
  function prompt() {
    var T = TIPOS[D.tipo], n = 0, L = [], tx = function (v, preg) { v = String(v || '').trim(); return v || 'No lo he decidido. ' + preg; };
    var sec = function (t, c) { L.push(++n + '. ' + t + '\n' + c); };
    var final = D.tipo === 'fichas' || D.tipo === 'papeleo';
    L.push('Crea en Canvas una aplicación web completa. Actúa como desarrollador web y como docente con experiencia en Infantil y Primaria.\n\nQuiero ' + T.q + (D.nombre.trim() ? ' que se llame «' + D.nombre.trim() + '»' : '. Proponme tres nombres') + '.');
    sec('QUÉ QUIERO CONSEGUIR', tx(D.objetivo, 'Pregúntamelo antes de empezar.'));
    sec('QUIÉN LA USA Y DÓNDE', tx(D.quien, 'Pregúntame el curso, el tiempo y si van solos o en grupo.') + '\n' + (D.donde.length ? 'Tiene que verse y manejarse bien en: ' + D.donde.join(', ') + '.' : 'Tiene que verse bien en pizarra digital, tableta, móvil y ordenador.'));
    sec('CÓMO FUNCIONA', tx(D.como, 'Proponme dos maneras distintas, en tres líneas cada una, y espera a que elija.'));
    sec('CONTENIDO', String(D.contenido).trim() ? D.contenido.trim() + '\nUsa este contenido tal cual. Si ves un error o necesitas más, dímelo: no lo cambies ni lo inventes por tu cuenta.' : 'No lo he preparado. Proponme una lista con las respuestas correctas y espera a que la revise antes de programar.');
    if (T.aula) sec('CUANDO SE EQUIVOCAN', (FALLO[D.fallo] && FALLO[D.fallo][1] || FALLO.pista[1]) + '\nCuando acierten, di qué han hecho bien, no solo «¡Muy bien!».');
    if (final) sec('RESULTADO', 'Un documento limpio en folio A4 vertical, sin los botones de la app al imprimir. Que no se corte nada entre páginas' + (D.tipo === 'papeleo' ? '. Con un botón para copiar el texto y otro para imprimir o guardar en PDF.' : ' y que el solucionario salga en una hoja aparte.'));
    sec('PARA QUE TODOS PUEDAN USARLA', (D.apoyos.length ? D.apoyos.map(function (a) { return '- ' + APOYOS[a][1]; }).join('\n') + '\n' : '') + '- Botones grandes, buen contraste, y que se maneje con el dedo, el ratón y el teclado.');
    sec('ASPECTO', (D.aspecto.trim() ? D.aspecto.trim() + '\n' : '') + 'Diseño claro y luminoso, nunca oscuro. Cuidado y alegre, sin recargar. Personajes inventados, nunca de películas o marcas.');
    sec('LO QUE NO QUIERO', '- Que pida o guarde nombres, fotos u otros datos personales. Si hay que distinguir a alguien, con el número de lista.\n- Que haya que registrarse, ni publicidad, enlaces externos o base de datos. Lo que haya que recordar se guarda en el navegador.' + (T.aula ? '\n- Clasificaciones entre compañeros, vidas que se acaban ni mensajes que ridiculicen.' : '') + '\n- Funciones que no he pedido. Si se te ocurre una buena, propónmela al final.');
    sec('ANTES DE DÁRMELA, COMPRUEBA', (T.aula ? '- Que cada respuesta que das por buena lo es y que no hay dos válidas.\n- Que se puede llegar al final acertando todo y fallando todo.\n' : '- Que funciona con los campos vacíos, con textos largos y repitiendo la acción varias veces.\n') + '- Que todos los botones hacen algo y siempre se puede volver al principio.\n- Que el español está bien escrito, con tildes y signos de apertura.');
    L.push('CÓMO VAMOS A TRABAJAR\nPrimero, hazme como máximo 3 preguntas, todas juntas, y espera mis respuestas. Después, haz una primera versión sencilla que funcione entera. Dámela siempre en un único archivo index.html completo (HTML, CSS y JavaScript juntos), sin recortes ni «el resto sigue igual». Al terminar, dime en tres líneas qué debería probar yo.');
    return L.join('\n\n');
  }
  function pintar(todo) {
    if (todo) {
      qa('[data-c]').forEach(function (e) { e.value = D[e.dataset.c] === 'no' ? 'pista' : D[e.dataset.c]; });
      qa('[data-g]').forEach(function (e) { e.checked = D[e.dataset.g].indexOf(e.value) >= 0; });
      qa('[data-t]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.t === D.tipo); });
      q('#cpFallo').hidden = !TIPOS[D.tipo].aula;
      var ej = EJ[D.tipo]; ['objetivo', 'quien', 'como', 'contenido', 'nombre', 'aspecto'].forEach(function (c) { q('#cp-' + c).placeholder = 'Por ejemplo: ' + ej[c].split('\n')[0]; });
    }
    var s = estado(), n = s.filter(Boolean).length;
    q('#cpEst').textContent = n === 8 ? '🎉 Tu prompt tiene las 8 claves' : 'Tu prompt tiene ' + n + ' de 8 claves';
    q('#cpN').innerHTML = CLAVES.map(function (c, i) { return '<button type="button" class="' + (s[i] ? 's' : '') + '" data-ir-c="' + c[5] + '"' + (c[5] ? '' : ' title="La pone el constructor"') + '>' + (s[i] ? '✓' : '○') + ' ' + (i + 1) + '</button>'; }).join('');
    qa('#cpN button').forEach(function (b, i) { b.setAttribute('aria-label', CLAVES[i][1] + (s[i] ? ': lista' : ': falta')); b.title = CLAVES[i][1]; });
    q('#cpSalida').textContent = prompt();
    try { localStorage.setItem(K, JSON.stringify(D)); } catch (e) {}
  }
  caja.addEventListener('input', function (e) {
    var c = e.target.dataset.c, g = e.target.dataset.g;
    if (c) D[c] = e.target.value; else if (g) D[g] = qa('[data-g=' + g + ']:checked').map(function (x) { return x.value; }); else return;
    pintar();
  });
  caja.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.t) { D.tipo = b.dataset.t; if (TIPOS[D.tipo].aula && D.fallo === 'no') D.fallo = 'pista'; pintar(true); }
    else if (b.dataset.a === 'ejemplo') {
      if ((D.objetivo + D.como + D.contenido).trim() && !Object.keys(EJ).some(function (t) { return EJ[t].como === D.como; }) && !confirm('El ejemplo sustituye lo que has escrito. ¿Seguimos?')) return;
      D = Object.assign({}, vacio, JSON.parse(JSON.stringify(EJ[D.tipo])), { tipo: D.tipo }); pintar(true);
    }
    else if (b.dataset.a === 'vaciar') { if ((D.objetivo + D.como + D.contenido).trim() && !confirm('¿Borrar lo que has escrito?')) return; D = Object.assign({}, vacio, { tipo: D.tipo, donde: [], apoyos: vacio.apoyos.slice() }); pintar(true); }
    else if (b.dataset.a === 'txt') { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([prompt()], { type: 'text/plain;charset=utf-8' })); a.download = 'mi-prompt.txt'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000); }
    else if (b.dataset.irC) { var c = q('#cp-' + b.dataset.irC) || q('[data-g=' + b.dataset.irC + ']'); if (c && c.offsetParent) { c.focus(); c.scrollIntoView({ block: 'center' }); } }
  });
  pintar(true);
})();
