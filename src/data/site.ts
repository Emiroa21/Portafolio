/** Datos de contacto y enlaces, tomados del CV. */
export const site = {
  name: 'Emiro Andrés Avila Piñeiro',
  shortName: 'Emiro Avila',
  email: 'emiroavila21@gmail.com',
  linkedin: 'https://linkedin.com/in/emiro-avila',
  linkedinLabel: 'linkedin.com/in/emiro-avila',
  github: 'https://github.com/Emiroa21',
  githubLabel: 'github.com/Emiroa21',
  // Número del CV (+52 55 6150 1122) en formato internacional para wa.me
  whatsapp: '525561501122',
  // Clave de Web3Forms. Es pública por diseño (viaja en el HTML del formulario).
  // PUBLIC_WEB3FORMS_KEY en el entorno tiene prioridad sobre este valor.
  web3formsKey: '65a8fe77-29ad-4345-8d66-bbab9246ddd3',
  year: new Date().getFullYear(),
};

export const whatsappUrl = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
