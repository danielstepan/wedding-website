(() => {
  // Public Apps Script web app URL only. Never put the spreadsheet URL here.
  const endpoint = 'https://script.google.com/macros/s/AKfycbwE3MPV-wL2ayUgsGlYh9OwvwCyvrW5sRVsVT3yY8W46s1fknVJOyDG7DR9xVkPOEZq/exec';
  const preview = new URLSearchParams(location.search).get('preview') === 'rsvp';
  if (!preview && !endpoint) return;

  const copy = {
    cs: {
      fullName: 'Jméno a příjmení', email: 'Váš e-mail', attend: 'Oslavíte to s námi?',
      accept: 'Ano, přijdu', decline: 'Bohužel nepřijdu',
      menu: 'Vyberte pro každého jeden hlavní chod', beef: 'Svatební svíčková',
      beefDetails: 'Houskový knedlík, šlehačka a brusinky.',
      chicken: 'Kuřecí prsíčko sous-vide',
      chickenDetails: 'Květákové pyré, glazovaná kořenová zelenina a mačkané brambory.',
      vegan: 'Veganský bulgur',
      veganDetails: 'Zeleninový bulgur s quinoou a falafelem. Bulgur obsahuje lepek.',
      you: 'Vaše volba', guest: 'Doprovod', meal: 'Hlavní chod',
      kidsPortion: 'Dětská porce',
      notes: 'Potravinové alergie a dietní omezení (nepovinné)',
      companions: 'Počet osob v doprovodu', add: '+ Přidat osobu', remove: 'Odebrat osobu',
      hotel: 'Máte zájem o ubytování v okolí?',
      hotelHelp: 'Pokoj v nedalekém hotelu by měl stát o něco méně než 1 000 Kč. Dopravu z hotelu na svatbu i zpět bychom zajistili. Zatím jen zjišťujeme zájem.',
      yes: 'Ano, máme zájem', no: 'Ne, děkujeme',
      privacy: 'Údaje použijeme jen k přípravě svatby. U dalších hostů prosím sdílejte pouze to, s čím souhlasí.',
      send: 'Odeslat odpověď', sending: 'Odesíláme…',
      accepted: 'Děkujeme za odpověď. Těšíme se na vás!',
      declined: 'Děkujeme, že jste nám dali vědět. Budete nám chybět!',
      error: 'Přijetí odpovědi se nepodařilo potvrdit. Zkuste to prosím znovu.',
      preview: 'Náhled formuláře. Nic se neodešle ani neuloží.',
      tryForm: 'Vyzkoušet formulář', checked: 'Formulář je vyplněný. V náhledu se nic neodesílá.'
    },
    es: {
      fullName: 'Nombre y apellidos', email: 'Tu correo electrónico', attend: '¿Nos acompañas en nuestra boda?',
      accept: 'Sí, ahí estaré', decline: 'No podré asistir',
      menu: 'Elige un plato fuerte por persona', beef: 'Svíčková de boda',
      beefDetails: 'Carne de res en salsa cremosa de verduras, con pan checo al vapor, crema batida y arándanos rojos.',
      chicken: 'Pechuga de pollo al vacío',
      chickenDetails: 'Puré de coliflor, verduras de raíz glaseadas y papas machacadas.',
      vegan: 'Bulgur vegano',
      veganDetails: 'Bulgur con verduras, quinoa y falafel. El bulgur contiene gluten.',
      you: 'Tu elección', guest: 'Acompañante', meal: 'Plato fuerte',
      kidsPortion: 'Porción infantil',
      notes: 'Alergias y restricciones alimentarias (opcional)',
      companions: 'Acompañantes', add: '+ Agregar acompañante', remove: 'Quitar acompañante',
      hotel: '¿Les interesaría hospedarse en un hotel cercano?',
      hotelHelp: 'Estimamos que la habitación en un hotel cercano costaría un poco menos de 1,000 CZK. Nos encargaríamos del transporte del hotel a la boda y de regreso. Por ahora solo queremos saber si les interesa.',
      yes: 'Sí, nos interesa', no: 'No, gracias',
      privacy: 'Solo usaremos estos datos para organizar la boda. Comparte los datos de tus acompañantes con su permiso.',
      send: 'Enviar respuesta', sending: 'Enviando…',
      accepted: '¡Gracias por confirmar! Nos dará mucho gusto celebrar contigo.',
      declined: 'Gracias por avisarnos. ¡Te vamos a extrañar!',
      error: 'No pudimos confirmar que recibimos tu respuesta. Por favor, inténtalo de nuevo.',
      preview: 'Vista previa. No se enviará ni se guardará ningún dato.',
      tryForm: 'Probar el formulario', checked: 'El formulario está completo. No se envió ninguna respuesta.'
    },
    en: {
      fullName: 'Full name', email: 'Your email address', attend: 'Will you celebrate with us?',
      accept: 'I’ll be there', decline: 'I can’t make it',
      menu: 'Choose one main course per person', beef: 'Wedding svíčková',
      beefDetails: 'Beef in a creamy root vegetable sauce with Czech bread dumplings, whipped cream and cranberries.',
      chicken: 'Sous vide chicken breast',
      chickenDetails: 'Cauliflower purée, glazed root vegetables and crushed potatoes.',
      vegan: 'Vegan bulgur',
      veganDetails: 'Vegetable bulgur with quinoa and falafel. Bulgur contains gluten.',
      you: 'Your choice', guest: 'Guest', meal: 'Main course',
      kidsPortion: 'Kids’ portion',
      notes: 'Food allergies and dietary restrictions (optional)',
      companions: 'Accompanying guests', add: '+ Add a guest', remove: 'Remove guest',
      hotel: 'Would you be interested in a nearby hotel?',
      hotelHelp: 'We expect a room at a nearby hotel to cost just under CZK 1,000. We’d arrange transport from the hotel to the wedding and back. This is just to gauge interest.',
      yes: 'Yes, interested', no: 'No, thank you',
      privacy: 'We’ll use these details only to plan our wedding. Please share other guests’ information with their permission.',
      send: 'Send reply', sending: 'Sending…',
      accepted: 'Thank you for your reply. We can’t wait to celebrate with you!',
      declined: 'Thank you for letting us know. We’ll miss you!',
      error: 'We couldn’t confirm receipt of your reply. Please try again.',
      preview: 'Preview only. Nothing will be sent or saved.',
      tryForm: 'Try the form', checked: 'The form is complete. No reply was sent in this preview.'
    }
  };

  const section = document.querySelector('#rsvp');
  const form = section.querySelector('form');
  const email = form.elements.email;
  const party = form.querySelector('#party');
  const veganDish = form.querySelector('#vegan-dish');
  const guestTemplate = section.querySelector('#guest-template').content;
  // Reserve space for the portion label within the deployed script's notes limit.
  const kidsPrefix = 'Kids’ portion\n';
  guestTemplate.querySelector('textarea').maxLength -= kidsPrefix.length;
  const guests = form.querySelector('#guests');
  const add = form.querySelector('#add-guest');
  const status = section.querySelector('#reply-status');
  const language = () => document.documentElement.lang;
  const attending = () => form.elements.attending.value === 'yes';
  let responseId;
  let message = '';

  function translate() {
    const text = copy[language()];
    section.querySelectorAll('[data-copy]').forEach(el => {
      el.textContent = text[el.dataset.copy];
    });
    [...guests.children].forEach((guest, index) => {
      guest.querySelector('legend').textContent = index ? text.guest + ' ' + index : text.you;
    });
    section.querySelector('#guest-count').textContent = Math.max(0, guests.children.length - 1);
    status.textContent = text[message] || '';
  }

  function addGuest() {
    const guest = guestTemplate.firstElementChild.cloneNode(true);
    const remove = guest.querySelector('.remove');
    const primary = !guests.children.length;
    if (primary) {
      guest.querySelector('.companion-name').remove();
      remove.remove();
    } else {
      remove.addEventListener('click', () => {
        guest.remove();
        resetAttempt();
        translate();
        add.focus();
      });
    }
    guests.append(guest);
    resetAttempt();
    translate();
    if (!primary) guest.querySelector('input').focus();
  }

  function resetAttempt() {
    responseId = undefined;
    message = '';
    status.textContent = '';
  }

  function updateAttendance() {
    party.hidden = party.disabled = !attending();
  }

  function readReply() {
    const name = form.elements.fullName.value.trim();
    const reply = {
      name, attending: attending(), website: form.elements.website.value,
      language: language(), id: responseId ??= crypto.randomUUID()
    };
    if (!email.disabled) reply.email = email.value.trim();
    if (reply.attending) {
      reply.hotel = form.elements.hotel.value === 'yes';
      reply.guests = [...guests.children].map((guest, index) => ({
        name: index ? guest.querySelector('input').value.trim() : name,
        meal: guest.querySelector('select').value,
        // The deployed Apps Script requires both legacy flags and stores portions in notes.
        dairyFree: false,
        glutenFree: false,
        notes: (guest.querySelector('.kids-portion').checked ? kidsPrefix : '') +
          guest.querySelector('textarea').value.trim()
      }));
    }
    return reply;
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (form.inert || form.hidden) return;
    if (preview) {
      message = 'checked';
    } else {
      form.inert = true;
      message = 'sending';
      translate();
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 30000);
      try {
        const reply = readReply();
        // Send a simple text/plain request so Apps Script need not handle OPTIONS.
        const result = await fetch(endpoint, {
          method: 'POST', body: JSON.stringify(reply), credentials: 'omit',
          referrerPolicy: 'no-referrer', signal: controller.signal
        });
        if (!result.ok) throw new Error('Unconfirmed');
        const response = await result.json();
        // The guest may have submitted before the capabilities check completed.
        if (response.emailRequired && !reply.email) {
          enableEmail();
          resetAttempt();
          form.inert = false;
          email.reportValidity();
          return;
        }
        if (response.ok !== true) throw new Error('Unconfirmed');
        form.hidden = true;
        message = reply.attending ? 'accepted' : 'declined';
        form.reset();
        guests.replaceChildren();
      } catch {
        message = 'error';
      } finally {
        clearTimeout(timeout);
        form.inert = false;
      }
    }
    translate();
    status.focus();
  });

  function enableEmail() {
    form.querySelector('#contact-email').hidden = false;
    email.disabled = false;
  }

  function enableVegan() {
    veganDish.hidden = false;
    for (const root of [guestTemplate, guests]) {
      root.querySelectorAll('option[value="vegan"]').forEach(option => {
        option.hidden = option.disabled = false;
      });
    }
  }

  // Older deployments ignore email or reject an entire party with a third meal.
  async function checkCapabilities() {
    try {
      const response = await fetch(endpoint, {credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store'});
      if (!response.ok) return;
      const {meals, emailRequired} = await response.json();
      if (emailRequired === true) enableEmail();
      if (Array.isArray(meals) && meals.includes('vegan')) enableVegan();
    } catch {
      // Older deployments have no GET handler. Keep their two accepted meals.
    }
  }

  if (preview) {
    enableEmail();
    enableVegan();
    section.querySelector('.preview').hidden = false;
    form.querySelector('[type=submit]').dataset.copy = 'tryForm';
  } else {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      checkCapabilities();
    }, {rootMargin: '400px'});
    observer.observe(section);
  }
  form.addEventListener('input', resetAttempt);
  form.addEventListener('change', updateAttendance);
  add.addEventListener('click', addGuest);
  addGuest();
  updateAttendance();
  new MutationObserver(translate).observe(document.documentElement, {attributeFilter: ['lang']});
  section.hidden = false;
  document.querySelector('#rsvp-link').hidden = false;
})();
