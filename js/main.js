
/* =========================================================
   DATOS DE LA EMPRESA
   Complete los datos de SOLUCIONES ALEJO.
   ========================================================= */

const DATOS = {
    whatsapp: '',
    telefono: '',
    correo: '',
    ubicacion: '',
    redes: ''
};

// whatsapp: ejemplo 51999999999


/* =========================================================
   SELECTORES DEL DOM
   ========================================================= */

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);


/* =========================================================
   ACTIVAR CLASE JAVASCRIPT
   ========================================================= */

document.documentElement.classList.add('js');


/* =========================================================
   INSERTAR DATOS DE CONTACTO
   ========================================================= */

$$('[data-c]').forEach(e => {
    e.textContent = DATOS[e.dataset.c] || `[Completar ${e.dataset.c}]`;
});


/* =========================================================
   ACTUALIZAR AÑO DEL COPYRIGHT
   ========================================================= */

$('#anio').textContent = new Date().getFullYear();


/* =========================================================
   FUNCIÓN PARA GENERAR ENLACES DE WHATSAPP
   ========================================================= */

const wa = t =>
    `https://wa.me/${DATOS.whatsapp}?text=${encodeURIComponent(t)}`;


/* =========================================================
   CONFIGURAR BOTONES DE WHATSAPP
   ========================================================= */

if (DATOS.whatsapp) {
    $$('.wa').forEach(a => {
        a.href = wa('Hola, quisiera información.');
    });
}


/* =========================================================
   MENÚ DE NAVEGACIÓN RESPONSIVE
   ========================================================= */

const m = $('.menu');
const nav = $('#nav');

// Abrir o cerrar el menú
const abrir = v => {
    nav.classList.toggle('abierto', v);
    m.setAttribute('aria-expanded', v);
};

// Evento del botón del menú
m.onclick = () => abrir(!nav.classList.contains('abierto'));

// Cerrar el menú al presionar Escape
addEventListener('keydown', e => {
    e.key === 'Escape' && abrir(false);
});


/* =========================================================
   ANIMACIONES AL HACER SCROLL
   ========================================================= */

const io = new IntersectionObserver(l => {
    l.forEach(x => {
        x.isIntersecting && x.target.classList.add('ver');
    });
});

// Observar elementos con clase .r
$$('.r').forEach(e => io.observe(e));


/* =========================================================
   FORMULARIO DE CONTACTO
   ========================================================= */

const f = $('#form');

if (f) {
    f.onsubmit = e => {
        e.preventDefault();

        // Activar estilos de validación
        f.classList.add('was');

        const out = $('#estado');

        // Verificar que los campos sean válidos
        if (!f.checkValidity()) {
            out.textContent = 'Revise los campos marcados en rojo.';

            f.querySelector(':invalid').focus();

            return;
        }

        // Verificar que exista un número de WhatsApp configurado
        if (!DATOS.whatsapp) {
            out.textContent = 'El formulario aún no está conectado. El mensaje no se envió.';

            return;
        }

        // Mostrar mensaje antes de abrir WhatsApp
        out.textContent = 'Se abrirá WhatsApp. Pulse enviar allí para completar el mensaje.';

        // Recopilar los datos del formulario y abrir WhatsApp
        location.href = wa(
            [...new FormData(f)]
                .map(([k, v]) => `${k}: ${v}`)
                .join('\n')
        );
    };
}
